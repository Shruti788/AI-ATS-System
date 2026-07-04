import { useState } from "react";
import { FaFileUpload } from "react-icons/fa";
import API from "../../api/api";

function ResumeUpload() {
  const [file, setFile] = useState(null);
  const [jobDesc, setJobDesc] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  async function handleUpload() {
    if (!file) {
      alert("Please select a resume.");
      return;
    }

    try {
      setLoading(true);

      const formData = new FormData();
      formData.append("resume", file);
      formData.append("jobDesc", jobDesc);

      const response = await API.post("/resume/upload", formData);

      setResult(response.data.data);
    } catch (error) {
      console.error(error);
      alert("Upload failed. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-xl mx-auto bg-white shadow-lg rounded-2xl p-8 mt-10 text-center">

      <FaFileUpload className="text-5xl text-blue-600 mx-auto mb-4" />

      <h2 className="text-2xl font-bold mb-4">
        Upload Resume
      </h2>

      <input
        type="file"
        onChange={(e) => setFile(e.target.files[0])}
        className="border p-3 rounded-lg w-full"
      />

      {/* Selected File */}
      {file && (
        <p className="text-sm text-green-600 mt-2 font-medium">
          📄 Selected: {file.name}
        </p>
      )}

      <textarea
        placeholder="Paste Job Description here..."
        value={jobDesc}
        onChange={(e) => setJobDesc(e.target.value)}
        className="border p-3 rounded-lg w-full mt-4 h-40"
      />

      <button
        onClick={handleUpload}
        disabled={loading}
        className={`mt-6 w-full py-3 rounded-xl text-white font-semibold transition-all duration-300
          ${
            loading
              ? "bg-green-400 cursor-not-allowed"
              : "bg-green-600 hover:bg-green-700"
          }`}
      >
        {loading
          ? "⏳ Analyzing Resume... Please wait"
          : "Analyze Resume"}
      </button>

      {/* RESULT */}
      {result && (
        <div className="mt-8 p-6 bg-gray-100 rounded-xl text-left">

          {/* ATS SCORE */}
          <div className="mb-6">

            <h2 className="text-2xl font-bold mb-2">
              ATS Score
            </h2>

            <p className="text-4xl font-bold text-green-600 mb-3">
              {result.atsScore}%
            </p>

            <div className="w-full bg-gray-300 rounded-full h-4 overflow-hidden">

              <div
                className="bg-green-600 h-4 rounded-full transition-all duration-700 ease-out"
                style={{ width: `${result.atsScore}%` }}
              ></div>

            </div>

          </div>

          {/* Strengths */}
          <h3 className="mt-4 font-bold text-lg">
            Strengths
          </h3>

          <ul className="mt-2 space-y-1">
            {result.strengths?.map((item, i) => (
              <li key={i}>✅ {item}</li>
            ))}
          </ul>

          {/* Missing Skills */}
          <h3 className="mt-5 font-bold text-lg">
            Missing Skills
          </h3>

          <ul className="mt-2 space-y-1">
            {result.missingSkills?.map((item, i) => (
              <li key={i}>❌ {item}</li>
            ))}
          </ul>

          {/* Suggestions */}
          <h3 className="mt-5 font-bold text-lg">
            Suggestions
          </h3>

          <ul className="mt-2 space-y-1">
            {result.suggestions?.map((item, i) => (
              <li key={i}>💡 {item}</li>
            ))}
          </ul>

        </div>
      )}

    </div>
  );
}

export default ResumeUpload;