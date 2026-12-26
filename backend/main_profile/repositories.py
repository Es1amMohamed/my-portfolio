
from .models import (
        Profile,AboutSection
        )


class ProfileRepository:

    def profile_repo(self) -> Profile:

        profile = Profile.objects.first()
        if not profile:
            raise Profile.DoesNotExist()
        return profile

    def about_repo(Self) -> AboutSection:
        about = (AboutSection.objects.prefetch_related(
                "principles",
                "skill_groups__skills",
            )
            .order_by("id")
            .first()
        )

        if not about:
            raise Profile.DoesNotExist()
        return about