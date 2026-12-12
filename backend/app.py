import os
from flask import Flask, jsonify
from routes.tts_routes import tts_bp
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

# Register Text-to-Speech routes
app.register_blueprint(tts_bp)


@app.route("/")
def home():
    return "Welcome to Text-to-Speech Application!"


@app.route("/api/health")
def health():
    return jsonify({
        "status": "ok",
        "message": "Backend is running successfully!"
    })


if __name__ == "__main__":
    port = int(os.environ.get("PORT", 5000))
    app.run(host="0.0.0.0", port=port, debug=False)