import { Routes, Route } from "react-router-dom";

import { useContext } from "react";

import Dashboard from "./pages/Dashboard";
import CallInsights from "./pages/CallInsights";
import KnowledgeBase from "./pages/KnowledgeBase";
import Prompts from "./pages/Prompts";
import BoxyControls from "./pages/BoxyControls";
import FeedbackHistory from "./pages/FeedbackHistory";

import FeedbackModal from "./components/FeedbackModal";

import { FeedbackContext } from "./context/FeedbackContext";

function App() {
  const { feedbackOpen, setFeedbackOpen } =
    useContext(FeedbackContext);

  return (
    <>
      <Routes>
        <Route path="/" element={<Dashboard />} />

        <Route
          path="/call-insights"
          element={<CallInsights />}
        />

        <Route
          path="/knowledge-base"
          element={<KnowledgeBase />}
        />

        <Route
          path="/prompts"
          element={<Prompts />}
        />

        <Route
          path="/boxy-controls"
          element={<BoxyControls />}
        />

        <Route
          path="/feedback-history"
          element={<FeedbackHistory />}
        />
      </Routes>

      {feedbackOpen && (
        <FeedbackModal
          setFeedbackOpen={setFeedbackOpen}
        />
      )}
    </>
  );
}

export default App;