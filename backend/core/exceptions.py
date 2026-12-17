import logging
from django.core.exceptions import ObjectDoesNotExist, PermissionDenied, ValidationError as DjangoValidationError
from django.db import IntegrityError
from django.http import Http404
from rest_framework import exceptions, status
from rest_framework.response import Response
from rest_framework.views import exception_handler

logger = logging.getLogger(__name__)


class ApplicationError(Exception):

    def __init__(
        self,
        message: str,
        code: str = "BUSINESS_RULE_VIOLATION",
        status_code: int = status.HTTP_400_BAD_REQUEST,
        details=None,
    ):
        self.message = message
        self.code = code
        self.status_code = status_code
        self.details = details
        super().__init__(message)


def custom_exception_handler(exc, context):

    if isinstance(exc, ApplicationError):
        return _build_error_response(
            code=exc.code,
            message=exc.message,
            details=exc.details,
            status_code=exc.status_code,
        )

    if isinstance(exc, ObjectDoesNotExist):
        return _build_error_response(
            code="RESOURCE_NOT_FOUND",
            message="The requested resource does not exist.",
            status_code=status.HTTP_404_NOT_FOUND,
        )

    if isinstance(exc, IntegrityError):
        logger.warning(f"Database IntegrityError: {exc}")
        return _build_error_response(
            code="DATA_CONFLICT",
            message="This operation conflicts with existing data (e.g., duplicate entry).",
            status_code=status.HTTP_409_CONFLICT,
        )

    if isinstance(exc, DjangoValidationError):
        return _build_error_response(
            code="VALIDATION_ERROR",
            message="Invalid data provided.",
            details=exc.message_dict if hasattr(exc, "message_dict") else exc.messages,
            status_code=status.HTTP_400_BAD_REQUEST,
        )

    response = exception_handler(exc, context)
    if response is not None:
        return _handle_drf_exception(exc, response)

    view = context.get("view")
    logger.exception(
        f"Unhandled exception in {view.__class__.__name__ if view else 'UnknownView'}: {exc}"
    )
    return _build_error_response(
        code="INTERNAL_SERVER_ERROR",
        message="An unexpected error occurred. Please try again later.",
        status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
    )


def _handle_drf_exception(exc, response):
    error_code = _map_drf_code(exc)
    details = None

    if isinstance(exc, exceptions.ValidationError):
        message = "Validation failed. Please check the input fields."
        details = response.data
    elif isinstance(exc, exceptions.Throttled):
        wait = int(exc.wait) if exc.wait else None
        message = f"Too many requests. Try again in {wait} seconds." if wait else "Too many requests."
        details = {"retry_after_seconds": wait}
    elif isinstance(response.data, dict) and "detail" in response.data:
        message = str(response.data["detail"])
    else:
        message = "Request could not be processed."

    return _build_error_response(
        code=error_code,
        message=message,
        details=details,
        status_code=response.status_code,
    )


def _map_drf_code(exc):
    mapping = {
        exceptions.ValidationError: "VALIDATION_ERROR",
        exceptions.Throttled: "RATE_LIMIT_EXCEEDED",
        exceptions.NotAuthenticated: "AUTHENTICATION_REQUIRED",
        exceptions.AuthenticationFailed: "INVALID_CREDENTIALS",
        exceptions.PermissionDenied: "PERMISSION_DENIED",
        PermissionDenied: "PERMISSION_DENIED",
        exceptions.NotFound: "NOT_FOUND",
        Http404: "NOT_FOUND",
        exceptions.MethodNotAllowed: "METHOD_NOT_ALLOWED",
    }
    for exc_class, code in mapping.items():
        if isinstance(exc, exc_class):
            return code
    return "API_ERROR"


def _build_error_response(code, message, status_code, details=None):
    return Response(
        {
            "success": False,
            "error": {
                "code": code,
                "message": message,
                "details": details,
            },
        },
        status=status_code,
    )