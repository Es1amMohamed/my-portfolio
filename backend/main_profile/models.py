from django.core.exceptions import ValidationError
from django.db import models


class Profile(models.Model):
    name = models.CharField(max_length=100, default="Eslam Mohamed")
    role_suffix = models.CharField(max_length=100, default="/ Backend Engineer")
    email = models.EmailField()
    github_url = models.URLField(blank=True)
    linkedin_url = models.URLField(blank=True)
    availability_desktop = models.CharField(max_length=150)
    availability_mobile = models.CharField(max_length=100)
    hero_title = models.CharField(max_length=255)
    hero_subtitle = models.TextField()
    core_focus = models.TextField()
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = "Profile"
        verbose_name_plural = "Profile"

    def __str__(self):
        return f"{self.name} ({self.role_suffix})"