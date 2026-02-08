import { useState } from "react";
import axios from "axios";

function App() {

  // These are like variables in Java
  const [symptoms, setSymptoms] = useState("");
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // This function talks to Spring Boot
  const callBackend = async () => {

    if (!symptoms.trim()) {
      setError("Please enter some symptoms first.");
      return;
    }

    setLoading(true);
    setError("");
    setAnalysis(null);

    try {
      const response = await axios.post(
        
       "https://symptom-checker-backend-6.onrender.com/api/symptoms",
        { symptoms }
      );

      // Store backend result in React
      setAnalysis(response.data.analysis);

    } catch (err) {
      setError("Backend error: " + err.message);
    }

    setLoading(false);
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>

      <h2>🩺 Medical Symptom Checker</h2>

      <textarea
        rows="5"
        cols="60"
        placeholder="Enter symptoms here..."
        value={symptoms}
        onChange={(e) => setSymptoms(e.target.value)}
      />

      <br /><br />

      <button onClick={callBackend}>
        Analyze Symptoms
      </button>

      <br /><br />

      {loading && <p>⏳ Analyzing symptoms... Please wait.</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {analysis && (
        <div style={{ background: "black", padding: "10px" }}>

          <h3>AI Analysis</h3>

          <p>
            <strong>Possible Conditions:</strong><br />
            {analysis.possibleConditions}
          </p>

          <p>
            <strong>Risk Level:</strong><br />
            {analysis.riskLevel}
          </p>

          <p>
            <strong>Advice:</strong><br />
            {analysis.advice}
          </p>

        </div>
      )}

    </div>
  );
}

export default App;

