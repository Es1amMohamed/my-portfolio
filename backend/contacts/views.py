from rest_framework import status
from rest_framework.response import Response
from rest_framework.views import APIView
from core.throttles import ContactEmailThrottle
from .serializers import ContactMessageInputSerializer, RecommendationSerializer
from .services import ContactService, RecommendationService


class ContactMessageCreateView(APIView):

    throttle_classes = [ContactEmailThrottle]

    def post(self, request):
        serializer = ContactMessageInputSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        data = serializer.validated_data
        service = ContactService()

        contact_msg = service.submit_contact_inquiry(
            sender_name=data["sender_name"],
            sender_email=data["sender_email"],
            subject=data["subject"],
            message=data["message"],
            ip_address=self._get_client_ip(request),
        )

        return Response(
            {
                "success": True,
                "message": "Your message has been received and is being processed.",
                "data": {
                    "id": str(contact_msg.id),
                    "status": contact_msg.status,
                },
            },
            status=status.HTTP_202_ACCEPTED,
        )

    @staticmethod
    def _get_client_ip(request) -> str | None:
        x_forwarded_for = request.META.get("HTTP_X_FORWARDED_FOR")
        if x_forwarded_for:
            return x_forwarded_for.split(",")[0].strip()
        return request.META.get("REMOTE_ADDR")

class RecommendationView(APIView):

    service = RecommendationService()

    def get(self, request):
        queryset = self.service.recommendation()
        serializer = RecommendationSerializer(queryset, many=True)
        return Response(
            {
                "success": True,
                "data": serializer.data,
            },
            status=status.HTTP_200_OK,
        )