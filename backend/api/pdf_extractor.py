import fitz  # PyMuPDF
import pytesseract
from PIL import Image
import io
import logging

logger = logging.getLogger(__name__)


def extract_text_from_pdf(pdf_bytes: bytes) -> str:
    """
    Extract text from PDF using PyMuPDF.
    Falls back to OCR (pytesseract) for image-based pages or scanned PDFs.
    """
    try:
        doc = fitz.open(stream=pdf_bytes, filetype="pdf")
    except Exception as e:
        logger.error(f"Failed to open PDF: {e}")
        raise ValueError(f"Could not open PDF file: {e}")

    all_text = []
    total_pages = len(doc)
    logger.info(f"Processing PDF with {total_pages} pages")

    for page_num in range(total_pages):
        page = doc[page_num]
        
        # First attempt: direct text extraction
        text = page.get_text("text").strip()
        
        # If text is sparse (< 50 chars), it's likely a scanned/image page — use OCR
        if len(text) < 50:
            logger.info(f"Page {page_num + 1}: sparse text ({len(text)} chars), using OCR")
            text = _ocr_page(page)
        else:
            logger.info(f"Page {page_num + 1}: extracted {len(text)} chars via text layer")
        
        if text:
            all_text.append(f"--- Page {page_num + 1} ---\n{text}")

    doc.close()

    full_text = "\n\n".join(all_text)
    
    if not full_text.strip():
        raise ValueError("No text could be extracted from the PDF. The file may be corrupted or empty.")
    
    logger.info(f"Total extracted text: {len(full_text)} characters")
    return full_text


def _ocr_page(page) -> str:
    """
    Render a PDF page as an image and run OCR on it.
    Uses a high DPI for better OCR accuracy on screenshots/scans.
    """
    try:
        # Render at 300 DPI for good OCR quality
        mat = fitz.Matrix(300 / 72, 300 / 72)
        pix = page.get_pixmap(matrix=mat, alpha=False)
        
        img_bytes = pix.tobytes("png")
        img = Image.open(io.BytesIO(img_bytes))
        
        # OCR configuration for CV-type documents
        custom_config = r'--oem 3 --psm 6 -l eng'
        text = pytesseract.image_to_string(img, config=custom_config)
        
        return text.strip()
    except Exception as e:
        logger.warning(f"OCR failed for page: {e}")
        return ""
