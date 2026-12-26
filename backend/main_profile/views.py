from rest_framework import status
from rest_framework.response import Response
from rest_framework.views import APIView
from .serializers import ProfileSerializer, AboutSectionSerializer
from .services import ProfileService


class ProfileView(APIView):
    service = ProfileService()

    def get(self, request):
        data = self.service.profile_service()
        serializer = ProfileSerializer(data)
        return Response(
            {
                "success": True,
                "data": serializer.data,
            },
            status=status.HTTP_200_OK,
        )

class AboutView(APIView):
    service = ProfileService()

    def get(self, request):
        data = self.service.about_service()
        serializer = AboutSectionSerializer(data)
        return Response(
            {
                "success": True,
                "data": serializer.data,
            },
            status=status.HTTP_200_OK,
        )