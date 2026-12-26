from rest_framework import serializers
from .models import (
        Profile,AboutSection,
        EngineeringPrinciple,SkillGroup,
        Skill
        )


class ProfileSerializer(serializers.ModelSerializer):
    class Meta:
        model = Profile
        exclude = ["id", "updated_at"]


class EngineeringPrincipleSerializer(serializers.ModelSerializer):
    class Meta:
        model = EngineeringPrinciple
        fields = ["icon", "title", "description"]


class SkillGroupSerializer(serializers.ModelSerializer):
  
    id = serializers.CharField(source="slug")
    skills = serializers.SlugRelatedField(
        many=True,
        read_only=True,
        slug_field="name",
    )

    class Meta:
        model = SkillGroup
        fields = ["id", "icon", "title", "skills"]

class AboutSectionSerializer(serializers.ModelSerializer):
    principles = EngineeringPrincipleSerializer(many=True, read_only=True)
    skill_groups = SkillGroupSerializer(many=True, read_only=True)

    class Meta:
        model = AboutSection
        fields = [
            "heading",
            "summary_primary",
            "summary_secondary",
            "principles",
            "skill_groups",
        ]