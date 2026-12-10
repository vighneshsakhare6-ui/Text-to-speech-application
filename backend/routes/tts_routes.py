from flask import Blueprint, request, jsonify, send_from_directory
from pathlib import Path
import asyncio
import uuid
import edge_tts

from services.tts_service import generate_speech

tts_bp = Blueprint("tts", __name__)

AUDIO_DIR = Path(__file__).resolve().parent.parent / "generated_audio"
AUDIO_DIR.mkdir(exist_ok=True)


# API to generate speech
@tts_bp.route("/api/tts", methods=["POST"])
def create_speech():
    data = request.get_json(silent=True)

    if not isinstance(data, dict):
        return jsonify({"error": "Invalid JSON request"}), 400

    text = data.get("text", "").strip()
    voice = data.get("voice", "").strip()
    language = data.get("language", "").strip()

    if not text:
        return jsonify({"error": "Text cannot be empty"}), 400

    if len(text) > 5000:
        return jsonify({"error": "Text exceeds 5000 characters"}), 400

    if not voice or not language:
        return jsonify({"error": "Language and voice are required"}), 400

    try:
        voices = asyncio.run(edge_tts.list_voices())

        valid_voice = any(
            item["ShortName"] == voice and item["Locale"] == language
            for item in voices
        )

        if not valid_voice:
            return jsonify({"error": "Invalid voice or language"}), 400

        filename = f"{uuid.uuid4().hex}.mp3"
        output_path = AUDIO_DIR / filename

        asyncio.run(
            generate_speech(text, voice, str(output_path))
        )

        return jsonify({
            "success": True,
            "audio_url": f"/audio/{filename}"
        })

    except Exception:
        return jsonify({"error": "Speech generation failed. Check your internet connection."}), 503


# API to get available voices
@tts_bp.route("/api/voices", methods=["GET"])
def get_voices():
    try:
        language = request.args.get("language")

        voices = asyncio.run(edge_tts.list_voices())

        if language:
            voices = [
                voice for voice in voices
                if voice["Locale"] == language
            ]

        result = [
            {
                "name": voice["ShortName"],
                "language": voice["Locale"],
                "gender": voice["Gender"]
            }
            for voice in voices
        ]

        return jsonify(result)

    except Exception:
        return jsonify({"error": "Unable to fetch voices"}), 503


# API to play generated audio
@tts_bp.route("/audio/<filename>", methods=["GET"])
def play_audio(filename):
    return send_from_directory(
        AUDIO_DIR,
        filename,
        mimetype="audio/mpeg"
    )