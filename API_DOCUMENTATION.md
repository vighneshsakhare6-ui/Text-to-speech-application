API Documentation – Text-to-Speech Application

Base URL

http://127.0.0.1:5000

1. Health Check API

Endpoint: "/api/health"

Method: GET

Purpose: Checks whether the Flask backend server is running.

Example Response:

{
  "status": "ok",
  "message": "Backend is running successfully!"
}

Success Status Code: 200 OK

---

2. Get Available Voices API

Endpoint: "/api/voices"

Method: GET

Purpose: Returns the available voices supported by the Text-to-Speech service.

Optional Query Parameter:

- "language": Filters voices by language code.

Example Request:

GET /api/voices?language=en-US

Example Response Structure:

[
  {
    "name": "en-US-AriaNeural",
    "language": "en-US"
  }
]

Success Status Code: 200 OK

---

3. Generate Speech API

Endpoint: "/api/tts"

Method: POST

Purpose: Converts the provided text into speech and generates an MP3 audio file.

Request Header:

Content-Type: application/json

Request Body:

{
  "text": "Welcome to our application.",
  "language": "en-US",
  "voice": "en-US-AriaNeural"
}

Example Success Response:

{
  "success": true,
  "audio_url": "/audio/generated-file.mp3"
}

Success Status Code: 200 OK

---

4. Error Responses

The API handles invalid requests and input errors.

Status Code| Description
400| Invalid request or input
500| Internal server error

Example – Empty Text:

{
  "error": "Text cannot be empty"
}

Example – Invalid Voice:

{
  "error": "Invalid voice or language"
}

---

5. Audio Access

Generated audio can be accessed using the returned "audio_url".

Example:

http://127.0.0.1:5000/audio/generated-file.mp3

The generated audio is available in MP3 format.