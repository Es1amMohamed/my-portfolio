from django.urls import path
from .views import ProfileView, AboutView


app_name = "profile"

urlpatterns = [
    path("profile", ProfileView.as_view(), name="profile"),
    path("about", AboutView.as_view(), name="about")
]