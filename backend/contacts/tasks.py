# contacts/tasks.py
import logging
from celery import shared_task
from django.conf import settings
from django.core.mail import send_mail
from .repositories import ContactMessageRepository

logger = logging.getLogger(__name__)


@shared_task(
    bind=True,
    max_retries=3,
    default_retry_delay=10,
)
def process_contact_email_task(self, message_id: str) -> str:
    repo = ContactMessageRepository()

    try:
        
        contact_msg = repo.get_by_id(message_id)
        if contact_msg.status == contact_msg.Status.SENT:
            logger.info(f"Message {message_id} already sent. Skipping.")
            return "ALREADY_SENT"

        owner_body = (
            f"New Portfolio Inquiry\n"
            f"{'=' * 30}\n"
            f"From: {contact_msg.sender_name} <{contact_msg.sender_email}>\n"
            f"Subject: {contact_msg.subject}\n"
            f"IP: {contact_msg.ip_address or 'Unknown'}\n\n"
            f"Message:\n{contact_msg.message}"
        )
        send_mail(
            subject=f"[Portfolio Contact] {contact_msg.subject}",
            message=owner_body,
            from_email=settings.DEFAULT_FROM_EMAIL,
            recipient_list=[settings.PORTFOLIO_OWNER_EMAIL],
            fail_silently=False,
        )

        visitor_body = (
            f"Hi {contact_msg.sender_name},\n\n"
            f"Thanks for reaching out! I've received your message regarding "
            f"\"{contact_msg.subject}\" and will get back to you soon.\n\n"
            f"Best regards,\nEslam Mohamed"
        )
        send_mail(
            subject=f"Re: {contact_msg.subject} - Message Received",
            message=visitor_body,
            from_email=settings.DEFAULT_FROM_EMAIL,
            recipient_list=[contact_msg.sender_email],
            fail_silently=False,
        )

        repo.mark_as_sent(message_id)
        logger.info(f"Contact email {message_id} dispatched successfully.")
        return "SENT"

    except Exception as exc:
        current_retry = self.request.retries + 1
        logger.warning(
            f"Failed to send contact email {message_id} (Attempt {current_retry}/{self.max_retries}): {exc}"
        )
        repo.record_failure(
            message_id,
            error_message=str(exc),
            retry_count=current_retry,
        )
        raise self.retry(exc=exc, countdown=10 * (2 ** self.request.retries))