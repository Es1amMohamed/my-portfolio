from django.contrib import admin
from .models import (
        Profile,AboutSection,
        EngineeringPrinciple,SkillGroup,
        Skill
        )


@admin.register(Profile)
class ProfileAdmin(admin.ModelAdmin):
    list_display = ("name", "role_suffix", "email", "updated_at")

@admin.register(AboutSection)
class AboutSectionAdmin(admin.ModelAdmin):
    list_display = ("heading",)

@admin.register(EngineeringPrinciple)
class EngineeringPrincipleAdmin(admin.ModelAdmin):
    list_display = ("title",)

@admin.register(SkillGroup)
class SkillGroupAdmin(admin.ModelAdmin):
    list_display = ("title",)

@admin.register(Skill)
class SkillAdmin(admin.ModelAdmin):
    list_display = ("name",)
