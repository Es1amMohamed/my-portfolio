import logging
from django.db import transaction
from kombu.exceptions import OperationalError as BrokerOperationalError
from core.exceptions import ApplicationError
from .repositories import ContactMessageRepository, RecommendationRepository
from .tasks import process_contact_email_task

logger = logging.getLogger(__name__)


class ContactService:
    def __init__(self, repo=None):
        self.repo = repo or ContactMessageRepository()

    def submit_contact_inquiry(
        self,
        sender_name: str,
        sender_email: str,
        subject: str,
        message: str,
        ip_address: str | None = None,
    ):
        with transaction.atomic():
            contact_msg = self.repo.create_message(
                sender_name=sender_name,
                sender_email=sender_email,
                subject=subject,
                message=message,
                ip_address=ip_address,
            )
            transaction.on_commit(
                lambda: self._enqueue_email_task(str(contact_msg.id))
            )

        return contact_msg

    @staticmethod
    def _enqueue_email_task(message_id: str) -> None:
        try:
            process_contact_email_task.delay(message_id)
        except BrokerOperationalError as exc:
            logger.critical(f"RabbitMQ broker unreachable for message {message_id}: {exc}")
            raise ApplicationError(
                message="Your message was saved, but email notification is delayed. We will still review it.",
                code="QUEUE_UNAVAILABLE",
                status_code=503,
            )


class RecommendationService:

    def __init__(self, repo=None):
        self.repo = repo or RecommendationRepository()

    def recommendation(self):
        return self.repo.recommendation()