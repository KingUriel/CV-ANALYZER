import logging
import traceback
from rest_framework.views import exception_handler
from rest_framework.response import Response
from rest_framework import status

logger = logging.getLogger(__name__)

def custom_exception_handler(exc, context):
    # Call DRF's default handler first
    response = exception_handler(exc, context)

    if response is None:
        # Unhandled exception - log full traceback and return JSON
        logger.error(f"Unhandled exception in {context['view'].__class__.__name__}: {exc}")
        logger.error(traceback.format_exc())
        response = Response(
            {"error": f"Internal server error: {str(exc)}"},
            status=status.HTTP_500_INTERNAL_SERVER_ERROR,
        )

    return response
