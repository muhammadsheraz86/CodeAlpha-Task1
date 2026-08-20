from pydantic import BaseModel, Field, field_validator

from config import SUPPORTED_LANGUAGES


class TranslationRequest(BaseModel):
    text: str = Field(..., min_length=1, max_length=1000)
    source_language: str
    target_language: str

    @field_validator("source_language", "target_language")
    @classmethod
    def validate_language(cls, v: str) -> str:
        if v not in SUPPORTED_LANGUAGES:
            raise ValueError(f"Unsupported language: {v}")
        return v

    @field_validator("target_language")
    @classmethod
    def validate_target_not_auto(cls, v: str) -> str:
        if v == "Auto Detect":
            raise ValueError("Target language cannot be Auto Detect")
        return v


class TranslationResponse(BaseModel):
    translated_text: str
    detected_language: str
    confidence: int = Field(..., ge=1, le=10)
    word_count: int
    char_count: int
    translation_time_ms: int


class LanguagesResponse(BaseModel):
    languages: list[str]


class HealthResponse(BaseModel):
    status: str
    service: str
    model: str
