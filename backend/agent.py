import re
from typing import TypedDict

from langchain_core.messages import HumanMessage, SystemMessage
from langchain_groq import ChatGroq
from langdetect import DetectorFactory, detect
from langgraph.graph import END, StateGraph

from config import GROQ_MODEL, LANGDETECT_TO_NAME, get_groq_api_key

DetectorFactory.seed = 0


class TranslationState(TypedDict):
    input_text: str
    source_language: str
    target_language: str
    detected_language: str
    translated_text: str
    confidence: int
    error: str


def _get_llm() -> ChatGroq:
    return ChatGroq(
        model=GROQ_MODEL,
        api_key=get_groq_api_key(),
        temperature=0.2,
        max_tokens=2048,
    )


def _map_detected_code(code: str) -> str:
    normalized = code.lower().replace("_", "-")
    if normalized in LANGDETECT_TO_NAME:
        return LANGDETECT_TO_NAME[normalized]
    prefix = normalized.split("-")[0]
    return LANGDETECT_TO_NAME.get(prefix, "English")


def detect_language(state: TranslationState) -> TranslationState:
    source = state["source_language"]
    detected = source

    if source == "Auto Detect":
        try:
            code = detect(state["input_text"])
            detected = _map_detected_code(code)
        except Exception:
            detected = "English"

    return {
        **state,
        "detected_language": detected,
        "source_language": detected if source == "Auto Detect" else source,
    }


def translate(state: TranslationState) -> TranslationState:
    if state.get("error"):
        return state

    source = state["source_language"]
    target = state["target_language"]
    text = state["input_text"]

    system_prompt = f"""You are an expert linguist and professional translator with deep knowledge
of cultural nuances, idioms, and formal/informal registers.
Translate the following text from {source} to {target}.
Strict rules:

Preserve original tone, style, punctuation, and formatting exactly
Translate idioms by meaning, not word-for-word
Keep proper nouns, brand names, and technical terms accurate
Return ONLY the translated text. No notes. No explanations. Nothing else."""

    try:
        llm = _get_llm()
        response = llm.invoke(
            [
                SystemMessage(content=system_prompt),
                HumanMessage(content=text),
            ]
        )
        translated = (response.content or "").strip()
        return {**state, "translated_text": translated}
    except Exception as exc:
        return {**state, "error": str(exc), "translated_text": ""}


def quality_check(state: TranslationState) -> TranslationState:
    if state.get("error") or not state.get("translated_text"):
        return {**state, "confidence": 5}

    source = state["source_language"]
    target = state["target_language"]
    prompt = f"""Rate this translation from {source} to {target}
on a scale of 1 to 10 for accuracy, fluency, and naturalness.
Return ONLY a single integer between 1 and 10. Nothing else.
Original: {state['input_text']}
Translation: {state['translated_text']}"""

    try:
        llm = _get_llm()
        response = llm.invoke([HumanMessage(content=prompt)])
        raw = (response.content or "7").strip()
        match = re.search(r"\d+", raw)
        score = int(match.group()) if match else 7
        score = max(1, min(10, score))
        return {**state, "confidence": score}
    except Exception:
        return {**state, "confidence": 7}


def format_output(state: TranslationState) -> TranslationState:
    translated = state.get("translated_text", "").strip()
    translated = "\n".join(line.rstrip() for line in translated.splitlines())
    translated = re.sub(r"\n{3,}", "\n\n", translated)

    confidence = state.get("confidence", 7)
    if not isinstance(confidence, int):
        try:
            confidence = int(confidence)
        except (TypeError, ValueError):
            confidence = 7
    confidence = max(1, min(10, confidence))

    return {
        **state,
        "translated_text": translated,
        "confidence": confidence,
    }


def build_translation_graph():
    graph = StateGraph(TranslationState)
    graph.add_node("detect_language", detect_language)
    graph.add_node("translate", translate)
    graph.add_node("quality_check", quality_check)
    graph.add_node("format_output", format_output)

    graph.set_entry_point("detect_language")
    graph.add_edge("detect_language", "translate")
    graph.add_edge("translate", "quality_check")
    graph.add_edge("quality_check", "format_output")
    graph.add_edge("format_output", END)

    return graph.compile()


translation_agent = build_translation_graph()


async def run_translation_agent(
    text: str,
    source_language: str,
    target_language: str,
) -> TranslationState:
    initial: TranslationState = {
        "input_text": text,
        "source_language": source_language,
        "target_language": target_language,
        "detected_language": source_language,
        "translated_text": "",
        "confidence": 7,
        "error": "",
    }
    result = await translation_agent.ainvoke(initial)
    return result
