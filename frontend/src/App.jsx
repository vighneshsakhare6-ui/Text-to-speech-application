import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [text, setText] = useState("");
  const [language, setLanguage] = useState("en-US");
  const [voices, setVoices] = useState([]);
  const [voice, setVoice] = useState("");
  const [audioUrl, setAudioUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("https://text-to-speech-application-soa1.onrender.com/api/voices")
      .then((response) => {
        if (!response.ok) throw new Error("Could not load voices");
        return response.json();
      })
      .then((data) => {
        setVoices(data);
        const firstVoice = data.find(
          (item) => item.language === "en-US"
        );
        if (firstVoice) setVoice(firstVoice.name);
      })
      .catch(() => {
        setError("Could not load voices. Please check the backend.");
      });
  }, []);

  const handleGenerate = async () => {
    if (!text.trim()) {
      setError("Please enter some text first.");
      return;
    }

    if (!voice) {
      setError("Please select a voice.");
      return;
    }

    setLoading(true);
    setError("");
    setAudioUrl("");

    try {
      const response = await fetch("https://text-to-speech-application-soa1.onrender.com/api/tts", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          text,
          language,
          voice,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Speech generation failed.");
      }

      setAudioUrl(`https://text-to-speech-application-soa1.onrender.com${data.audio_url}`);
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };
  const languages = [
    { code: "en-US", name: "English" },
    { code: "hi-IN", name: "Hindi" },
    { code: "gu-IN", name: "Gujarati" },
    { code: "mr-IN", name: "Marathi" },
    { code: "es-ES", name: "Spanish" },
    { code: "fr-FR", name: "French" },
    { code: "de-DE", name: "German" },
  ];

  const filteredVoices = voices.filter(
    (item) => item.language === language
  );

  return (
    <div className="app">
      <header className="header">
        <h1>Text to Speech</h1>
        <p>Turn your words into natural-sounding speech</p>
      </header>

      <main className="container">
        <section className="speech-card">
          <h2>Create Your Speech</h2>

          <label htmlFor="text">Enter your text</label>
          <textarea
            id="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Type or paste your text here..."
            maxLength={5000}
          />

          <p className="counter">{text.length}/5000 characters</p>

          <div className="settings">
            <div>
              <label htmlFor="language">Select Language</label>
              <select
                id="language"
                value={language}
                onChange={(e) => {
                  setLanguage(e.target.value);
                  setVoice("");
                }}
              >
                {languages.map((lang) => (
                  <option key ={lang.code}
                value={lang.code}>
                    {lang.name}
                  </option>
                ))}
  


              </select>
            </div>

            <div>
              <label htmlFor="voice">Select Voice</label>
              <select
                id="voice"
                value={voice}
                onChange={(e) => setVoice(e.target.value)}
              >
                <option value="">Choose a voice</option>
                {filteredVoices.map((item) => (
                  <option key={item.name} value={item.name}>
                    {item.name} ({item.gender})
                  </option>
                ))}
              </select>
            </div>
          </div>

          <button
            className="generate-button"
            onClick={handleGenerate}
            disabled={loading}
          >
            {loading ? "Generating..." : "Generate Speech"}
          </button>

          {error && <p className="error">{error}</p>}

          {audioUrl && (
            <div className="audio-section">
              <h3>Your speech is ready!</h3>
              <audio controls src={audioUrl} />
              <a href={audioUrl} download="speech.mp3">
                Download Audio
              </a>
            </div>
          )}
        </section>
      </main>

      <footer>
        <p>Text to Speech Application | Internship Project</p>
      </footer>
    </div>
  );
}

export default App;