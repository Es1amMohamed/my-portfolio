from .repositories import ProfileRepository


class ProfileService:
    def __init__(self):
        self.repo = ProfileRepository()

    def profile_service(self):
        profile = self.repo.profile_repo()
        return profile

    def about_service(self):
        about = self.repo.about_repo()
        return about