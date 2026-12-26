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



class AboutSection(models.Model):
    heading = models.CharField(
        max_length=200,
        default="About & Engineering Approach",
    )
    summary_primary = models.TextField()
    summary_secondary = models.TextField(blank=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = "About Section"
        verbose_name_plural = "About Section"

    def __str__(self) -> str:
        return self.heading


class EngineeringPrinciple(models.Model):
    about = models.ForeignKey(
        AboutSection,
        on_delete=models.CASCADE,
        related_name="principles",
    )
    icon = models.CharField(max_length=64)
    title = models.CharField(max_length=120)
    description = models.TextField()
    order = models.PositiveSmallIntegerField(default=0)

    class Meta:
        ordering = ["order", "id"]

    def __str__(self) -> str:
        return self.title


class SkillGroup(models.Model):
    about = models.ForeignKey(
        AboutSection,
        on_delete=models.CASCADE,
        related_name="skill_groups",
    )
    slug = models.SlugField(max_length=64, unique=True)  
    icon = models.CharField(max_length=64)  
    title = models.CharField(max_length=120)
    order = models.PositiveSmallIntegerField(default=0)

    class Meta:
        ordering = ["order", "id"]

    def __str__(self) -> str:
        return self.title


class Skill(models.Model):
    group = models.ForeignKey(
        SkillGroup,
        on_delete=models.CASCADE,
        related_name="skills",
    )
    name = models.CharField(max_length=80)
    order = models.PositiveSmallIntegerField(default=0)

    class Meta:
        ordering = ["order", "id"]
        unique_together = ("group", "name")

    def __str__(self) -> str:
        return f"{self.group.slug}: {self.name}"