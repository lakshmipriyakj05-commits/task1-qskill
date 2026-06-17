import React, { useState } from "react";
import axios from "axios";

function Translator() {
  const [text, setText] = useState("");
  const [language, setLanguage] = useState("ml");
  const [translatedText, setTranslatedText] = useState("");
  const [loading, setLoading] = useState(false);

  const translateText = async () => {
    if (!text.trim()) return;

    setLoading(true);

    const options = {
      method: "POST",
      url: "https://google-translator9.p.rapidapi.com/v2",
      headers: {
        "content-type": "application/json",
        "X-RapidAPI-Key": "801c029edbmsh7f3d4a3c064d54ep1ad557jsn6bc7b5cb6e1c",
        "X-RapidAPI-Host": "google-translator9.p.rapidapi.com",
      },
      data: {
        q: text,
        source: "en",
        target: language,
        format: "text",
      },
    };

    try {
      const response = await axios.request(options);
      setTranslatedText(
        response.data.data.translations[0].translatedText
      );
    } catch (error) {
      console.error(error);
      setTranslatedText("Translation failed!");
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100 p-4">
      <div className="bg-white shadow-lg rounded-lg p-6 w-full max-w-md">
        <h1 className="text-3xl font-bold text-center mb-5">
          Text Translator
        </h1>

        <textarea
          className="w-full border p-3 rounded-md mb-4"
          rows="4"
          placeholder="Enter English text..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        <select
          className="w-full border p-3 rounded-md mb-4"
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
        >
          <option value="ml">Malayalam</option>
          <option value="hi">Hindi</option>
          <option value="ta">Tamil</option>
          <option value="te">Telugu</option>
          <option value="fr">French</option>
          <option value="es">Spanish</option>
        </select>

        <button
          onClick={translateText}
          className="w-full bg-blue-600 text-white py-3 rounded-md hover:bg-blue-700"
        >
          {loading ? "Translating..." : "Translate"}
        </button>

        {translatedText && (
          <div className="mt-5 p-4 bg-gray-50 rounded-md border">
            <h2 className="font-semibold mb-2">Translated Text:</h2>
            <p>{translatedText}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Translator;