import logging
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework.parsers import MultiPartParser, FormParser, JSONParser

from .pdf_extractor import extract_text_from_pdf
from .ai_service import analyze_cv, fetch_job_from_url

logger = logging.getLogger(__name__)


class AnalyzeCVView(APIView):
    parser_classes = [MultiPartParser, FormParser]

    def post(self, request):
        # Validate CV file
        cv_file = request.FILES.get('cv_file')
        if not cv_file:
            return Response(
                {"error": "No CV file provided. Please upload a PDF file."},
                status=status.HTTP_400_BAD_REQUEST
            )

        if not cv_file.name.lower().endswith('.pdf'):
            return Response(
                {"error": "Only PDF files are supported."},
                status=status.HTTP_400_BAD_REQUEST
            )

        # Get job description (either from URL or text field)
        job_url = request.data.get('job_url', '').strip()
        job_description = request.data.get('job_description', '').strip()

        if not job_url and not job_description:
            return Response(
                {"error": "Please provide either a job URL or a job description."},
                status=status.HTTP_400_BAD_REQUEST
            )

        try:
            # Step 1: Extract text from PDF
            logger.info(f"Extracting text from PDF: {cv_file.name} ({cv_file.size} bytes)")
            pdf_bytes = cv_file.read()
            cv_text = extract_text_from_pdf(pdf_bytes)
            logger.info(f"Extracted {len(cv_text)} characters from PDF")

            # Step 2: Get job description (from URL if provided)
            if job_url:
                logger.info(f"Fetching job description from URL: {job_url}")
                try:
                    job_description = fetch_job_from_url(job_url)
                    logger.info(f"Fetched {len(job_description)} characters from job URL")
                except ValueError as e:
                    return Response(
                        {"error": str(e)},
                        status=status.HTTP_400_BAD_REQUEST
                    )

            # Step 3: AI analysis
            logger.info("Starting AI analysis...")
            result = analyze_cv(cv_text, job_description)
            
            return Response({
                "success": True,
                "cv_text_length": len(cv_text),
                "job_source": "url" if job_url else "manual",
                **result
            })

        except ValueError as e:
            logger.error(f"Validation error: {e}")
            return Response(
                {"error": str(e)},
                status=status.HTTP_400_BAD_REQUEST
            )
        except Exception as e:
            logger.error(f"Analysis error: {e}", exc_info=True)
            return Response(
                {"error": f"Analysis failed: {str(e)}"},
                status=status.HTTP_500_INTERNAL_SERVER_ERROR
            )


class FetchJobURLView(APIView):
    parser_classes = [JSONParser]

    def post(self, request):
        url = request.data.get('url', '').strip()
        if not url:
            return Response(
                {"error": "No URL provided."},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        try:
            job_description = fetch_job_from_url(url)
            return Response({
                "success": True,
                "job_description": job_description,
                "length": len(job_description)
            })
        except ValueError as e:
            return Response(
                {"error": str(e)},
                status=status.HTTP_400_BAD_REQUEST
            )
        except Exception as e:
            return Response(
                {"error": f"Failed to fetch URL: {str(e)}"},
                status=status.HTTP_500_INTERNAL_SERVER_ERROR
            )


class HealthCheckView(APIView):
    def get(self, request):
        return Response({"status": "ok", "service": "CV Analyzer API"})
