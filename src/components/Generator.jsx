import { useState } from "react";

export default function Generator() {
  const [topic, setTopic] = useState("");
  const [audience, setAudience] = useState("");
  const [tone, setTone] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");

  async function generateContent() {
    if (!topic || !audience || !tone) {
      alert("Fill all fields!");
      return;
    }

    setLoading(true);

    const prompt = `
You are a YouTube content expert.

Generate:
1) Catchy YouTube Title
2) SEO optimized description (2 paragraphs)
3) 12 trending hashtags

Topic: ${topic}
Audience: ${audience}
Tone: ${tone}

Format clearly with headings.
`;

    try {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${
          import.meta.env.VITE_GEMINI_API_KEY
        }`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            contents: [
              {
                parts: [{ text: prompt }],
              },
            ],
          }),
        }
      );

      const data = await response.json();

      const text =
        data?.candidates?.[0]?.content?.parts?.[0]?.text ||
        "No response generated.";

      setResult(text);
    } catch (err) {
      console.error(err);
      setResult("❌ Error generating content.");
    }

    setLoading(false);
  }

  return (
    <div className="container">
      <h1>Youtube</h1>

      <input
        placeholder="Video Topic"
        value={topic}
        onChange={(e) => setTopic(e.target.value)}
      />

      <input
        placeholder="Target Audience"
        value={audience}
        onChange={(e) => setAudience(e.target.value)}
      />

      <input
        placeholder="Tone (funny / professional / techy)"
        value={tone}
        onChange={(e) => setTone(e.target.value)}
      />

      <button onClick={generateContent}>
        {loading ? "Generating..." : "Generate"}
      </button>

      {result && <pre className="result-box">{result}</pre>}
    </div>
  );
}
