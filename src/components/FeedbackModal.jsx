import { useState } from "react";

function FeedbackModal({ setFeedbackOpen }) {
  const [message, setMessage] = useState("");

  const handleSubmit = () => {
    if (!message.trim()) {
      alert("Please enter feedback");
      return;
    }

    const oldFeedbacks =
      JSON.parse(localStorage.getItem("feedbacks")) || [];

    const newFeedback = {
      id: Date.now(),
      message,
      date: new Date().toLocaleString(),
    };

    localStorage.setItem(
      "feedbacks",
      JSON.stringify([newFeedback, ...oldFeedbacks])
    );

    alert("Feedback submitted!");

    setMessage("");

    setFeedbackOpen(false);
  };

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex justify-center items-center z-50 px-4">
      
      <div className="bg-white rounded-2xl p-6 w-full max-w-lg">
        
        <h2 className="text-2xl font-bold">
          Submit Feedback
        </h2>

        <p className="text-gray-500 mt-2">
          Share your thoughts about Hintro
        </p>

        <textarea
          rows="5"
          placeholder="Write your feedback..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full border rounded-xl p-4 mt-5 outline-none resize-none"
        />

        <div className="flex justify-end gap-3 mt-5">
          
          <button
            onClick={() => setFeedbackOpen(false)}
            className="border px-5 py-2 rounded-lg"
          >
            Cancel
          </button>

          <button
            onClick={handleSubmit}
            className="bg-black text-white px-5 py-2 rounded-lg"
          >
            Submit
          </button>
        </div>
      </div>
    </div>
  );
}

export default FeedbackModal;