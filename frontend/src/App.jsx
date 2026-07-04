import { Routes, Route } from "react-router-dom";
import { useState } from "react";

import Navbar from "./components/layout/Navbar";

import ResumeUpload from "./components/upload/ResumeUpload";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import Signup from "./pages/Signup";

function App() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div
      className={`min-h-screen transition-all duration-300 ${
        darkMode
          ? "bg-gray-900 text-white"
          : "bg-gray-100 text-black"
      }`}
    >
      <Navbar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />

      <Routes>
        <Route
          path="/"
          element={<ResumeUpload darkMode={darkMode} />}
        />

        <Route
          path="/dashboard"
          element={<Dashboard darkMode={darkMode} />}
        />

        <Route
          path="/login"
          element={<Login darkMode={darkMode} />}
        />

        <Route
          path="/signup"
          element={<Signup darkMode={darkMode} />}
        />
      </Routes>
    </div>
  );
}

export default App;