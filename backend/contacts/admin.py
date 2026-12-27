from django.contrib import admin
from .models import ContactMessage, Recommendation


@admin.register(ContactMessage)
class ContactMessageAdmin(admin.ModelAdmin):
    list_display = ("subject", "sender_name", "sender_email", "status", "retry_count", "created_at")
    list_filter = ("status", "created_at")
    search_fields = ("sender_name", "sender_email", "subject", "message")
    readonly_fields = ("id", "created_at", "sent_at", "retry_count", "error_log", "ip_address")

@admin.register(Recommendation)
class RecommendationAdmin(admin.ModelAdmin):
    list_display = ("uid","name", "role", "status", "created_at")
    list_filter = ("status",)
    search_fields = ("name", "role", "quote")
    list_editable = ("status",)
    ordering = ("-created_at",)
    actions = ["approve_recommendations", "reject_recommendations"]

    @admin.action(description="Approve selected recommendations")
    def approve_recommendations(self, request, queryset):
        queryset.update(status=Recommendation.Status.APPROVED)

    @admin.action(description="Reject selected recommendations")
    def reject_recommendations(self, request, queryset):
        queryset.update(status=Recommendation.Status.REJECTED)