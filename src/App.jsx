import React from "react";
import { Routes, Route } from "react-router-dom";
import LandingPage from "./pages/LandingPage.jsx";
import AboutPage from "./pages/AboutPage.jsx";
import ReadingPage from "./pages/ReadingPage.jsx";
import ReportPage from "./pages/ReportPage.jsx";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      {/* <Route path="/about" element={<AboutPage />} /> */}
      <Route path="/reading" element={<ReadingPage />} />
      <Route path="/report" element={<ReportPage />} />
    </Routes>
  );
}
