import os
from functools import lru_cache

from dotenv import load_dotenv
from pydantic_settings import BaseSettings

load_dotenv()

SUPPORTED_LANGUAGES: list[str] = [
    "Auto Detect",
    "English",
    "Spanish",
    "French",
    "German",
    "Italian",
    "Portuguese",
    "Dutch",
    "Russian",
    "Chinese (Simplified)",
    "Chinese (Traditional)",
    "Japanese",
    "Korean",
    "Arabic",
    "Hindi",
    "Urdu",
    "Bengali",
    "Turkish",
    "Polish",
    "Swedish",
    "Norwegian",
    "Danish",
    "Finnish",
    "Greek",
    "Hebrew",
    "Thai",
    "Vietnamese",
    "Indonesian",
    "Malay",
    "Ukrainian",
    "Persian",
    "Romanian",
    "Hungarian",
    "Czech",
    "Slovak",
    "Bulgarian",
    "Croatian",
    "Serbian",
    "Catalan",
    "Tagalog",
]

LANGDETECT_TO_NAME: dict[str, str] = {
    "af": "English",
    "ar": "Arabic",
    "bg": "Bulgarian",
    "bn": "Bengali",
    "ca": "Catalan",
    "cs": "Czech",
    "cy": "English",
    "da": "Danish",
    "de": "German",
    "el": "Greek",
    "en": "English",
    "es": "Spanish",
    "et": "English",
    "fa": "Persian",
    "fi": "Finnish",
    "fr": "French",
    "gu": "Hindi",
    "he": "Hebrew",
    "hi": "Hindi",
    "hr": "Croatian",
    "hu": "Hungarian",
    "id": "Indonesian",
    "it": "Italian",
    "ja": "Japanese",
    "ko": "Korean",
    "lt": "English",
    "lv": "English",
    "mk": "Serbian",
    "ml": "Malay",
    "mr": "Hindi",
    "ms": "Malay",
    "nb": "Norwegian",
    "nl": "Dutch",
    "no": "Norwegian",
    "pl": "Polish",
    "pt": "Portuguese",
    "ro": "Romanian",
    "ru": "Russian",
    "sk": "Slovak",
    "sl": "English",
    "sq": "English",
    "sr": "Serbian",
    "sv": "Swedish",
    "sw": "English",
    "ta": "English",
    "te": "English",
    "th": "Thai",
    "tl": "Tagalog",
    "tr": "Turkish",
    "uk": "Ukrainian",
    "ur": "Urdu",
    "vi": "Vietnamese",
    "zh-cn": "Chinese (Simplified)",
    "zh-tw": "Chinese (Traditional)",
    "zh": "Chinese (Simplified)",
}

GROQ_MODEL = "llama-3.3-70b-versatile"


class Settings(BaseSettings):
    groq_api_key: str = ""
    cors_origins: list[str] = ["http://localhost:5173", "http://127.0.0.1:5173"]

    class Config:
        env_file = ".env"
        extra = "ignore"


@lru_cache
def get_settings() -> Settings:
    return Settings()


def get_groq_api_key() -> str:
    key = os.getenv("GROQ_API_KEY") or get_settings().groq_api_key
    if not key:
        raise ValueError(
            "GROQ_API_KEY is not set. Copy .env.example to .env and add your Groq API key."
        )
    return key
