from django.urls import path
from .views import AnalyzeCVView, FetchJobURLView, HealthCheckView

urlpatterns = [
    path('analyze/', AnalyzeCVView.as_view(), name='analyze-cv'),
    path('fetch-job/', FetchJobURLView.as_view(), name='fetch-job'),
    path('health/', HealthCheckView.as_view(), name='health'),
]
