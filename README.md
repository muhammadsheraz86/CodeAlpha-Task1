# ✦ LinguaAI

![AI Powered](https://img.shields.io/badge/AI-Powered-06b6d4?style=flat-square)
![Free](https://img.shields.io/badge/Cost-Free-22c55e?style=flat-square)
![LangGraph](https://img.shields.io/badge/Agent-LangGraph-8b5cf6?style=flat-square)

**LinguaAI** is a production-grade AI language translation tool powered by **LangGraph**, **Groq (Llama 3.3 70B)**, and a cinematic React frontend. Translate across **40 languages** with automatic detection, quality scoring, voice input, text-to-speech, and copy — all at zero cost.

---

## Screenshot

> _Add a screenshot of the app here after running `npm run dev`_

---

## Features

- 🌐 **40 languages** including Auto Detect via `langdetect`
- 🧠 **LangGraph pipeline**: detect → translate → quality check → format
- ⚡ **Groq LLM** — fast, free-tier inference with Llama 3.3 70B
- 🎨 **Premium UI** — Void & Light design, particles, glassmorphism, Framer Motion
- 🎤 **Voice input** — Web Speech API speech recognition
- 🔊 **Text-to-speech** — listen to translations in the target language
- 📋 **One-click copy** with toast notifications
- ⭐ **AI confidence score** (1–10) for each translation
- 📊 **Stats bar** — word count, character count, latency in ms
- 📱 **Fully responsive** — mobile-first stacked layout

---

## Tech Stack

| Layer    | Technology                                      |
| -------- | ----------------------------------------------- |
| Backend  | FastAPI, LangChain, LangGraph, Groq, langdetect |
| Frontend | React 18, Vite 6, Tailwind CSS 3, Framer Motion |
| API      | Axios, Pydantic v2                              |
| Icons    | Lucide React                                    |
| Toasts   | React Hot Toast                                 |

---

## Project Structure

```
lingua-ai/
├── backend/
│   ├── main.py
│   ├── agent.py
│   ├── models.py
│   ├── config.py
│   ├── requirements.txt
│   └── .env.example
├── frontend/
│   └── src/
│       ├── App.jsx
│       ├── hooks/
│       └── components/
└── README.md
```

---

## Setup Guide

### 1. Get a free Groq API key

1. Visit [https://console.groq.com](https://console.groq.com)
2. Sign up (free)
3. Create an API key

### 2. Backend setup

```bash
cd lingua-ai/backend
python -m venv venv

# Windows
venv\Scripts\activate

# macOS / Linux
source venv/bin/activate

pip install -r requirements.txt
copy .env.example .env   # Windows
# cp .env.example .env   # macOS / Linux
```

Edit `.env` and set your key:

```
GROQ_API_KEY=gsk_your_actual_key_here
```

Start the API:

```bash
uvicorn main:app --reload
```

API runs at **http://127.0.0.1:8000**  
Docs: **http://127.0.0.1:8000/docs**

### 3. Frontend setup

```bash
cd lingua-ai/frontend
npm install
npm run dev
```

App runs at **http://localhost:5173**

Optional: create `frontend/.env` to override API URL:

```
VITE_API_URL=http://127.0.0.1:8000
```

---

## Architecture

```
┌─────────────┐     POST /translate      ┌──────────────┐
│   React     │ ───────────────────────► │   FastAPI    │
│  Frontend   │ ◄─────────────────────── │   main.py    │
└─────────────┘   TranslationResponse    └──────┬───────┘
                                                 │
                                                 ▼
                                        ┌─────────────────┐
                                        │  LangGraph Agent │
                                        └────────┬────────┘
                                                 │
                    ┌────────────────────────────┼────────────────────────────┐
                    ▼                            ▼                            ▼
           detect_language              translate                   quality_check
           (langdetect)                  (ChatGroq LLM)              (LLM score 1-10)
                    │                            │                            │
                    └────────────────────────────┴────────────────────────────┘
                                                 │
                                                 ▼
                                          format_output
                                                 │
                                                 ▼
                                          Groq Llama 3.3 70B
```

---

## API Endpoints

| Method | Path         | Description                    |
| ------ | ------------ | ------------------------------ |
| GET    | `/health`    | Service health check           |
| GET    | `/languages` | List of 40 supported languages |
| POST   | `/translate` | Run translation agent          |

---

## Troubleshooting

| Issue | Solution |
| ----- | -------- |
| `GROQ_API_KEY is not set` | Copy `.env.example` to `.env` and add your Groq key |
| CORS errors | Ensure backend runs on port 8000 and frontend on 5173 |
| Translation fails | Check Groq rate limits; verify API key at console.groq.com |
| Voice input not working | Use Chrome/Edge; requires HTTPS or localhost |
| TTS wrong language | Target language BCP-47 map is in `utils/languages.js` |
| `ModuleNotFoundError` | Activate venv and run `pip install -r requirements.txt` |

---

## License

MIT — free for personal and educational use.

Built with ✦ for CodeAlpha Task 1 — Language Translation Tool.
