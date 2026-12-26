# contacts/services.py
from core.exceptions import ApplicationError
from .repositories import ProfileRepository


class ProfileService:
    def __init__(self):
        self.repo = ProfileRepository()

    def get_profile_info(self):
        profile = self.repo.get_profile()
        return profile