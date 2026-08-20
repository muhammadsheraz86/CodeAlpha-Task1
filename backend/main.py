import time
from contextlib import asynccontextmanager

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

from agent import run_translation_agent
from config import GROQ_MODEL, SUPPORTED_LANGUAGES, get_groq_api_key
from models import (
    HealthResponse,
    LanguagesResponse,
    TranslationRequest,
    TranslationResponse,
)


@asynccontextmanager
async def lifespan(app: FastAPI):
    try:
        get_groq_api_key()
    except ValueError:
        pass
    yield


app = FastAPI(
    title="LinguaAI Translation API",
    description="AI-powered translation with LangGraph and Groq",
    version="1.0.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health", response_model=HealthResponse)
async def health_check() -> HealthResponse:
    return HealthResponse(
        status="healthy",
        service="lingua-ai",
        model=GROQ_MODEL,
    )


@app.get("/languages", response_model=LanguagesResponse)
async def get_languages() -> LanguagesResponse:
    return LanguagesResponse(languages=SUPPORTED_LANGUAGES)


@app.post("/translate", response_model=TranslationResponse)
async def translate_text(request: TranslationRequest) -> TranslationResponse:
    start = time.perf_counter()

    try:
        get_groq_api_key()
    except ValueError as exc:
        raise HTTPException(status_code=500, detail=str(exc)) from exc

    if request.source_language == request.target_language:
        raise HTTPException(
            status_code=400,
            detail="Source and target languages must be different.",
        )

    try:
        result = await run_translation_agent(
            text=request.text.strip(),
            source_language=request.source_language,
            target_language=request.target_language,
        )
    except Exception as exc:
        raise HTTPException(
            status_code=500,
            detail=f"Translation failed: {exc}",
        ) from exc

    if result.get("error"):
        raise HTTPException(status_code=500, detail=result["error"])

    elapsed_ms = int((time.perf_counter() - start) * 1000)
    translated = result.get("translated_text", "")
    detected = result.get("detected_language", request.source_language)

    if request.source_language != "Auto Detect":
        detected = request.source_language

    word_count = len(translated.split()) if translated else 0
    char_count = len(translated)

    return TranslationResponse(
        translated_text=translated,
        detected_language=detected,
        confidence=result.get("confidence", 7),
        word_count=word_count,
        char_count=char_count,
        translation_time_ms=elapsed_ms,
    )
