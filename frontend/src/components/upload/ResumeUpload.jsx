import { useState } from "react";
import { FaFileUpload } from "react-icons/fa";
import API from "../../api/api";

function ResumeUpload({ darkMode }) {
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
    <div
      className={`max-w-xl mx-auto rounded-2xl shadow-lg p-8 mt-10 transition-all duration-300 ${
        darkMode
          ? "bg-gray-800 text-white"
          : "bg-white text-black"
      }`}
    >
      <h2 className="text-2xl font-bold text-center mb-6">
        Upload Resume
      </h2>

      {/* Upload Box */}
      <label
        htmlFor="resumeUpload"
        className={`flex flex-col items-center justify-center w-full p-8 border-2 border-dashed rounded-xl cursor-pointer transition-all duration-300 ${
          darkMode
            ? "border-gray-600 bg-gray-700 hover:bg-gray-600"
            : "border-gray-300 bg-gray-50 hover:bg-gray-100"
        }`}
      >
        <FaFileUpload className="text-5xl text-blue-600 mb-4" />

        <h3
          className={`text-lg font-semibold ${
            darkMode ? "text-white" : "text-gray-800"
          }`}
        >
          Click to Upload Resume
        </h3>

        <p
          className={`text-sm mt-2 ${
            darkMode ? "text-gray-300" : "text-gray-500"
          }`}
        >
          PDF, DOC or DOCX
        </p>
      </label>

      <input
        id="resumeUpload"
        type="file"
        accept=".pdf,.doc,.docx"
        onChange={(e) => setFile(e.target.files[0])}
        className="hidden"
      />

      {/* Selected File */}
      {file && (
        <div
          className={`mt-4 p-3 rounded-lg text-center ${
            darkMode
              ? "bg-green-900 text-green-300"
              : "bg-green-100 text-green-700"
          }`}
        >
          ✅ <span className="font-semibold">{file.name}</span>
        </div>
      )}

      {/* Job Description */}
      <textarea
        placeholder="Paste Job Description here..."
        value={jobDesc}
        onChange={(e) => setJobDesc(e.target.value)}
        className={`border p-3 rounded-lg w-full mt-6 h-40 transition-all ${
          darkMode
            ? "bg-gray-700 border-gray-600 text-white placeholder-gray-400"
            : "bg-white border-gray-300 text-black placeholder-gray-500"
        }`}
      />

      {/* Analyze Button */}
      <button
        onClick={handleUpload}
        disabled={loading}
        className={`mt-6 w-full py-3 rounded-xl text-white font-semibold transition-all duration-300 ${
          loading
            ? "bg-green-400 cursor-not-allowed"
            : "bg-green-600 hover:bg-green-700"
        }`}
      >
        {loading
          ? "⏳ Analyzing Resume... Please wait"
          : "Analyze Resume"}
      </button>

      {/* Result */}
      {result && (
        <div
          className={`mt-8 p-6 rounded-xl transition-all ${
            darkMode
              ? "bg-gray-700 text-white"
              : "bg-gray-100 text-black"
          }`}
        >
          {/* ATS Score */}
          <div className="mb-6">
            <h2 className="text-2xl font-bold mb-2">
              ATS Score
            </h2>

            <p className="text-4xl font-bold text-green-600 mb-3">
              {result.atsScore}%
            </p>

            <div
              className={`w-full h-4 rounded-full overflow-hidden ${
                darkMode
                  ? "bg-gray-600"
                  : "bg-gray-300"
              }`}
            >
              <div
                className="bg-green-600 h-4 rounded-full transition-all duration-700"
                style={{
                  width: `${result.atsScore}%`,
                }}
              />
            </div>
          </div>

          {/* Strengths */}
          <h3 className="font-bold text-lg mb-2">
            Strengths
          </h3>

          <ul className="space-y-2">
            {result.strengths?.map((item, i) => (
              <li key={i}>✅ {item}</li>
            ))}
          </ul>

          {/* Missing Skills */}
          <h3 className="font-bold text-lg mt-6 mb-2">
            Missing Skills
          </h3>

          <ul className="space-y-2">
            {result.missingSkills?.map((item, i) => (
              <li key={i}>❌ {item}</li>
            ))}
          </ul>

          {/* Suggestions */}
          <h3 className="font-bold text-lg mt-6 mb-2">
            Suggestions
          </h3>

          <ul className="space-y-2">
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