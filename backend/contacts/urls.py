from django.urls import path
from .views import ContactMessageCreateView, RecommendationView

app_name = "contacts"

urlpatterns = [
    path("send", ContactMessageCreateView.as_view(), name="contact-send"),
    path("recommendations/", RecommendationView.as_view(), name="recommendation-list"),
]