from rest_framework import serializers
from .models import Recommendation

class ContactMessageInputSerializer(serializers.Serializer):
    
    sender_name = serializers.CharField(min_length=2, max_length=120, trim_whitespace=True)
    sender_email = serializers.EmailField()
    subject = serializers.CharField(min_length=3, max_length=200, trim_whitespace=True)
    message = serializers.CharField(min_length=10, max_length=5000, trim_whitespace=True)
    website = serializers.CharField(required=False, allow_blank=True, write_only=True)

    def validate_website(self, value):
        if value:
            raise serializers.ValidationError("Spam detected.")
        return value


class RecommendationSerializer(serializers.ModelSerializer):

    class Meta:
        model = Recommendation
        fields = ["uid", "name", "role", "quote"]
