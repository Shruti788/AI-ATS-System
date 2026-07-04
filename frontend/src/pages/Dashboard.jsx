import { useEffect, useState } from "react";
import API from "../api/api";

function Dashboard({ darkMode }) {
  const [resumes, setResumes] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  async function fetchData() {
    try {
      const res = await API.get("/resume/all");
      setResumes(res.data.data);
    } catch (error) {
      console.log(error);
    }
  }

  const total = resumes.length;
  const selected = resumes.filter(
    (r) => r.atsScore >= 70
  ).length;
  const rejected = total - selected;

  return (
    <div
      className={`min-h-screen p-10 transition-all duration-300 ${
        darkMode
          ? "bg-gray-900 text-white"
          : "bg-gray-100 text-black"
      }`}
    >
      <h1 className="text-4xl font-bold mb-6">
        ATS Dashboard
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        {/* Total */}
        <div
          className={`shadow-md p-6 rounded-xl transition-all ${
            darkMode
              ? "bg-gray-800"
              : "bg-white"
          }`}
        >
          <h2 className="text-xl font-bold">
            Total Resumes
          </h2>

          <p className="text-3xl mt-4">
            {total}
          </p>
        </div>

        {/* Selected */}
        <div
          className={`shadow-md p-6 rounded-xl transition-all ${
            darkMode
              ? "bg-green-900"
              : "bg-green-50"
          }`}
        >
          <h2 className="text-xl font-bold text-green-500">
            Selected Candidates
          </h2>

          <p className="text-3xl mt-4 text-green-500">
            {selected}
          </p>
        </div>

        {/* Rejected */}
        <div
          className={`shadow-md p-6 rounded-xl transition-all ${
            darkMode
              ? "bg-red-900"
              : "bg-red-50"
          }`}
        >
          <h2 className="text-xl font-bold text-red-400">
            Rejected
          </h2>

          <p className="text-3xl mt-4 text-red-400">
            {rejected}
          </p>
        </div>

      </div>

      {/* Recent Applications */}

      <div className="mt-10">

        <h2 className="text-2xl font-bold mb-4">
          Recent Applications
        </h2>

        <div className="grid gap-4">

          {resumes.map((item, index) => (

            <div
              key={index}
              className={`p-5 rounded-xl shadow transition-all ${
                darkMode
                  ? "bg-gray-800"
                  : "bg-white"
              }`}
            >

              <div className="flex justify-between">

                <h3 className="font-bold">
                  ATS Score: {item.atsScore}/100
                </h3>

                <span
                  className={
                    item.atsScore >= 70
                      ? "text-green-500 font-bold"
                      : "text-red-500 font-bold"
                  }
                >
                  {item.atsScore >= 70
                    ? "Selected"
                    : "Rejected"}
                </span>

              </div>

              <p
                className={`mt-2 ${
                  darkMode
                    ? "text-gray-300"
                    : "text-gray-600"
                }`}
              >
                {item.jobDescription?.slice(0, 120)}...
              </p>

            </div>

          ))}

        </div>

      </div>
    </div>
  );
}

export default Dashboard;