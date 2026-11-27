import { Route, Routes } from "react-router";

import MainLayout from "@/components/layout/MainLayout.tsx";

import HomePage from "@/pages/Home/HomePage.tsx";
import BrowserTranscriptionPage from "@/pages/BrowserTranscription/BrowserTranscriptionPage.tsx";
import OpenAIPage from "@/pages/OpenAI/OpenAIPage.tsx";
import ComparisonPage from "@/pages/Comparison/ComparisonPage.tsx";
import AboutPage from "@/pages/About/AboutPage.tsx";

const AppRouter = () => {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<HomePage />} />

        <Route
          path="/browser-transcription"
          element={<BrowserTranscriptionPage />}
        />

        <Route path="/openai" element={<OpenAIPage />} />

        <Route path="/comparison" element={<ComparisonPage />} />

        <Route path="/about" element={<AboutPage />} />
      </Route>
    </Routes>
  );
};

export default AppRouter;
