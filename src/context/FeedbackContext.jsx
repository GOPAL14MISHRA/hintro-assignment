import { createContext, useState } from "react";

export const FeedbackContext = createContext();

function FeedbackProvider({ children }) {
  const [feedbackOpen, setFeedbackOpen] =
    useState(false);

  return (
    <FeedbackContext.Provider
      value={{
        feedbackOpen,
        setFeedbackOpen,
      }}
    >
      {children}
    </FeedbackContext.Provider>
  );
}

export default FeedbackProvider;