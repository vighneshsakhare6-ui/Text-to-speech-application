Text-to-Speech Application

1. Project Introduction

The Text-to-Speech Application is a web-based application that converts written text into natural-sounding speech.

Users can enter or paste text, select a language and voice, generate speech, listen to the generated audio, and download the audio file.

2. Technologies Used

Frontend

- HTML5
- CSS3
- JavaScript
- React.js
- Vite

Backend

- Python
- Flask
- Flask-CORS

Text-to-Speech Service

- Edge TTS

Development Tools

- Visual Studio Code
- Postman
- Node.js
- Python
- Git

3. Main Features

- Enter or paste text.
- Display character count and word count.
- Select from seven languages.
- Select an available voice.
- Generate natural-sounding speech.
- Play and pause generated audio.
- Download generated audio in MP3 format.
- Edit or clear text.
- Handle invalid input and errors.
- Responsive user interface.

4. Supported Languages

The application supports:

1. English
2. Hindi
3. Gujarati
4. Marathi
5. Spanish
6. French
7. German

5. Project Structure

Internship Vighnesh/
│
├── backend/
│   ├── app.py
│   ├── routes/
│   │   └── tts_routes.py
│   ├── services/
│   │   └── tts_service.py
│   ├── utils/
│   ├── generated_audio/
│   └── venv/
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   ├── public/
│   └── package.json
│
├── requirements.txt
├── .gitignore
└── README.md

6. Backend API Endpoints

Method| Endpoint| Purpose
GET| "/api/health"| Check backend status
GET| "/api/voices"| Get available voices
POST| "/api/tts"| Generate speech

7. Installation and Setup

Backend Setup

Open a terminal and navigate to the backend folder:

cd backend

Install the required Python packages:

pip install -r ../requirements.txt

Start the Flask server:

python app.py

The backend runs at:

"http://127.0.0.1:5000"

Frontend Setup

Open another terminal:

cd frontend

Install frontend dependencies:

npm install

Start the React development server:

npm run dev

Open the application in your browser using the local URL shown in the terminal.

8. Testing

The application has been tested for:

- Successful speech generation.
- Audio playback.
- MP3 downloading.
- Language and voice selection.
- Empty text validation.
- Invalid voice selection.
- Invalid language and voice combinations.
- Missing voice selection.
- Backend health status.
- Available voices API.

API testing was performed using Postman.

9. How the Application Works

1. The user enters text in the React frontend.
2. The user selects a language and voice.
3. The frontend sends a request to the Flask backend.
4. The backend validates the input.
5. The backend communicates with the Text-to-Speech service.
6. The generated audio is saved as an MP3 file.
7. The frontend receives the audio URL.
8. The user can play or download the generated audio.

10. Conclusion

The Text-to-Speech Application demonstrates frontend and backend communication, REST API development, Python Flask integration, React development, voice selection, speech generation, audio playback, and error handling.

The project provides a simple interface for converting written text into speech in multiple languages.