
from .models import Profile


class ProfileRepository:

    def get_profile(self) -> Profile:

        profile = Profile.objects.first()
        if not profile:
            raise Profile.DoesNotExist()
        return profile
