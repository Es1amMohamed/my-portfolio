from django.utils import timezone
from .models import ContactMessage, Recommendation


class ContactMessageRepository:
    @staticmethod
    def create_message(
        sender_name: str,
        sender_email: str,
        subject: str,
        message: str,
        ip_address: str | None = None,
    ) -> ContactMessage:
        return ContactMessage.objects.create(
            sender_name=sender_name,
            sender_email=sender_email,
            subject=subject,
            message=message,
            ip_address=ip_address,
        )

    @staticmethod
    def get_by_id(message_id) -> ContactMessage:
        return ContactMessage.objects.get(id=message_id)

    @staticmethod
    def mark_as_sent(message_id) -> None:
        ContactMessage.objects.filter(id=message_id).update(
            status=ContactMessage.Status.SENT,
            sent_at=timezone.now(),
            error_log="",
        )

    @staticmethod
    def record_failure(message_id, *, error_message: str, retry_count: int) -> None:
        ContactMessage.objects.filter(id=message_id).update(
            status=ContactMessage.Status.FAILED,
            retry_count=retry_count,
            error_log=error_message[:1000],
        )

class RecommendationRepository:
    @staticmethod
    def recommendation():
        return Recommendation.objects.filter(
            status=Recommendation.Status.APPROVED
        ).order_by("-created_at")