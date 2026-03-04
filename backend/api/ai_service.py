import json
import logging
import re
import requests
from groq import Groq
from django.conf import settings

logger = logging.getLogger(__name__)


def get_groq_client():
    api_key = settings.GROQ_API_KEY
    if not api_key:
        raise ValueError(
            "GROQ_API_KEY is not configured. "
            "Please add it to your .env file. "
            "Get a free key at https://console.groq.com"
        )
    return Groq(api_key=api_key)


def _chat(client, prompt: str, max_tokens: int = 2000) -> str:
    """Single chat completion call."""
    response = client.chat.completions.create(
        model="llama-3.1-8b-instant",
        messages=[{"role": "user", "content": prompt}],
        temperature=0.1,
        max_tokens=max_tokens,
    )
    return response.choices[0].message.content.strip()


def analyze_cv(cv_text: str, job_description: str) -> dict:
    """Main CV analysis. Returns structured analysis dict."""
    client = get_groq_client()
    logger.info("Starting CV analysis with Groq llama-3.1-8b-instant")

    cv_data = extract_cv_data(client, cv_text)
    logger.info(f"CV data extracted: name={cv_data.get('name')}, skills={len(cv_data.get('skills', {}).get('technical', []))}")

    match_result = score_job_match(client, cv_text, job_description, cv_data)
    logger.info(f"Match scored: {match_result.get('overall_score')}/100")

    improvements = generate_improvements(client, cv_text, job_description, match_result)
    logger.info("Improvements generated")

    return {
        "cv_data": cv_data,
        "match_result": match_result,
        "improvements": improvements,
    }


def extract_cv_data(client, cv_text: str) -> dict:
    prompt = f"""You are a professional CV parser. Analyze the following CV text and extract structured information.

CV TEXT:
{cv_text[:6000]}

Extract and return ONLY a valid JSON object with NO markdown, NO code fences, NO explanation. Start your response with {{ and end with }}.

Use this exact structure:
{{
  "name": "Full name or Unknown",
  "email": "email or null",
  "phone": "phone or null",
  "location": "city/country or null",
  "summary": "brief professional summary (2-3 sentences)",
  "total_experience_years": 0,
  "skills": {{
    "technical": ["skill1", "skill2"],
    "soft": ["skill1", "skill2"],
    "languages": ["lang1"],
    "tools": ["tool1", "tool2"]
  }},
  "experience": [
    {{
      "title": "job title",
      "company": "company name",
      "duration": "2020-2022",
      "years": 2,
      "highlights": ["achievement 1", "achievement 2"]
    }}
  ],
  "education": [
    {{
      "degree": "BSc Computer Science",
      "institution": "University Name",
      "year": "2020",
      "field": "Computer Science"
    }}
  ],
  "certifications": ["cert1"],
  "languages_spoken": ["English", "French"]
}}"""

    raw = _chat(client, prompt, max_tokens=2000)
    return _parse_json_safely(raw, _default_cv_data())


def score_job_match(client, cv_text: str, job_description: str, cv_data: dict) -> dict:
    skills_summary = json.dumps(cv_data.get("skills", {}))
    experience_summary = json.dumps(cv_data.get("experience", [])[:4])

    prompt = f"""You are an expert recruiter. Score the match between this CV and job description.

JOB DESCRIPTION:
{job_description[:3000]}

CANDIDATE SKILLS:
{skills_summary[:1000]}

CANDIDATE EXPERIENCE:
{experience_summary[:1000]}

Return ONLY a valid JSON object with NO markdown, NO code fences. Start with {{ end with }}:
{{
  "overall_score": 72,
  "grade": "B",
  "verdict": "Strong candidate with relevant experience but missing some key skills",
  "category_scores": {{
    "technical_skills": 80,
    "experience": 70,
    "education": 65,
    "soft_skills": 75,
    "cultural_fit": 70
  }},
  "matched_skills": ["Python", "Django", "REST APIs"],
  "missing_skills": ["Kubernetes", "GraphQL"],
  "strengths": ["5 years backend experience", "Strong Python skills"],
  "weaknesses": ["No cloud infrastructure experience"],
  "required_skills_coverage": 68,
  "experience_match": "perfect",
  "hire_recommendation": "yes",
  "summary": "The candidate demonstrates solid backend development skills..."
}}"""

    raw = _chat(client, prompt, max_tokens=1500)
    return _parse_json_safely(raw, _default_match_result())


def generate_improvements(client, cv_text: str, job_description: str, match_result: dict) -> dict:
    missing = ', '.join(match_result.get("missing_skills", [])[:8])
    score = match_result.get("overall_score", 50)

    prompt = f"""You are a career coach. Provide actionable CV improvement suggestions.

JOB DESCRIPTION (excerpt):
{job_description[:2000]}

MATCH SCORE: {score}/100
MISSING SKILLS: {missing}

Return ONLY a valid JSON object with NO markdown, NO code fences. Start with {{ end with }}:
{{
  "priority_actions": [
    {{
      "action": "Add a quantified achievement to your work experience section",
      "impact": "high",
      "timeframe": "immediate",
      "category": "presentation"
    }}
  ],
  "cv_formatting_tips": ["Use bullet points for achievements", "Add a skills section at the top"],
  "skills_to_learn": [
    {{
      "skill": "Kubernetes",
      "reason": "Required for container orchestration in this role",
      "resources": ["Kubernetes official docs", "KodeKloud course", "CKAD certification"]
    }}
  ],
  "content_improvements": ["Quantify your achievements with metrics", "Add a professional summary"],
  "keywords_to_add": ["microservices", "CI/CD", "agile"],
  "overall_advice": "Focus on closing the skills gap by obtaining cloud certifications."
}}"""

    raw = _chat(client, prompt, max_tokens=1500)
    return _parse_json_safely(raw, _default_improvements())


def fetch_job_from_url(url: str) -> str:
    """Fetch and extract job description from a URL."""
    from bs4 import BeautifulSoup

    headers = {
        'User-Agent': (
            'Mozilla/5.0 (Windows NT 10.0; Win64; x64) '
            'AppleWebKit/537.36 (KHTML, like Gecko) '
            'Chrome/120.0.0.0 Safari/537.36'
        )
    }

    try:
        resp = requests.get(url, headers=headers, timeout=15)
        resp.raise_for_status()
    except requests.exceptions.Timeout:
        raise ValueError("The job posting URL timed out. Please paste the job description manually.")
    except requests.exceptions.HTTPError as e:
        raise ValueError(f"Could not access the URL (HTTP {e.response.status_code}). Please paste the job description manually.")
    except requests.exceptions.RequestException as e:
        raise ValueError(f"Could not fetch the URL: {e}. Please paste the job description manually.")

    soup = BeautifulSoup(resp.text, 'lxml')

    for tag in soup(["script", "style", "nav", "header", "footer", "aside", "noscript"]):
        tag.decompose()

    # Try common job posting containers
    selectors = [
        '[class*="job-description"]', '[class*="jobDescription"]',
        '[class*="job_description"]', '[id*="job-description"]',
        '[class*="description"]', '[class*="posting-description"]',
        'article', 'main', '[role="main"]',
    ]

    job_content = None
    for selector in selectors:
        els = soup.select(selector)
        if els:
            text = els[0].get_text(separator='\n', strip=True)
            if len(text) > 200:
                job_content = text
                break

    if not job_content:
        job_content = soup.get_text(separator='\n', strip=True)

    lines = [l.strip() for l in job_content.split('\n') if l.strip()]
    cleaned = '\n'.join(lines)
    return cleaned[:5000]


def _parse_json_safely(text: str, default: dict) -> dict:
    """Parse JSON from LLM response, stripping any markdown."""
    # Strip markdown code fences
    text = re.sub(r'```(?:json)?\s*', '', text)
    text = re.sub(r'```\s*', '', text)
    text = text.strip()

    # Extract JSON object boundaries
    start = text.find('{')
    end = text.rfind('}')
    if start != -1 and end != -1 and end > start:
        text = text[start:end + 1]
    else:
        logger.error(f"No JSON object found in response: {text[:300]}")
        return default

    try:
        result = json.loads(text)
        logger.debug("JSON parsed successfully")
        return result
    except json.JSONDecodeError as e:
        logger.error(f"JSON decode error: {e} | Text snippet: {text[:300]}")
        return default


def _default_cv_data():
    return {
        "name": "Unknown",
        "email": None,
        "phone": None,
        "location": None,
        "summary": "Could not parse CV data. The PDF may be image-based — try a text-based PDF.",
        "total_experience_years": None,
        "skills": {"technical": [], "soft": [], "languages": [], "tools": []},
        "experience": [],
        "education": [],
        "certifications": [],
        "languages_spoken": [],
    }


def _default_match_result():
    return {
        "overall_score": 0,
        "grade": "N/A",
        "verdict": "Analysis could not be completed.",
        "category_scores": {
            "technical_skills": 0, "experience": 0,
            "education": 0, "soft_skills": 0, "cultural_fit": 0,
        },
        "matched_skills": [],
        "missing_skills": [],
        "strengths": [],
        "weaknesses": [],
        "required_skills_coverage": 0,
        "experience_match": "unknown",
        "hire_recommendation": "unknown",
        "summary": "Analysis could not be completed. Please check your GROQ_API_KEY.",
    }


def _default_improvements():
    return {
        "priority_actions": [],
        "cv_formatting_tips": [],
        "skills_to_learn": [],
        "content_improvements": [],
        "keywords_to_add": [],
        "overall_advice": "Please ensure your GROQ_API_KEY is valid and try again.",
    }
