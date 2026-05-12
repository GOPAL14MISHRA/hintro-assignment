import { useEffect, useState } from "react";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

function FeedbackHistory() {
  const [feedbacks, setFeedbacks] = useState([]);

  const [sidebarOpen, setSidebarOpen] =
    useState(false);

  useEffect(() => {
    const storedFeedbacks =
      JSON.parse(localStorage.getItem("feedbacks")) || [];

    setFeedbacks(storedFeedbacks);
  }, []);

  return (
    <div className="flex min-h-screen bg-[#fafafa]">
      
      <Sidebar
        open={sidebarOpen}
        setOpen={setSidebarOpen}
      />

      <div className="flex-1">
        
        <Navbar setOpen={setSidebarOpen} />

        <div className="p-4 sm:p-6">
          
          <h1 className="text-2xl sm:text-3xl font-bold">
            Feedback History
          </h1>

          {feedbacks.length === 0 ? (
            <div className="bg-white border rounded-2xl p-10 mt-8 text-center">
              
              <h2 className="text-xl font-semibold">
                No Feedback Yet
              </h2>

              <p className="text-gray-500 mt-2">
                Submitted feedbacks will appear here.
              </p>
            </div>
          ) : (
            <div className="space-y-4 mt-8">
              
              {feedbacks.map((feedback) => (
                <div
                  key={feedback.id}
                  className="bg-white border rounded-2xl p-5 shadow-sm"
                >
                  
                  <p className="text-gray-700 text-sm sm:text-base">
                    {feedback.message}
                  </p>

                  <p className="text-xs text-gray-400 mt-3">
                    {feedback.date}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default FeedbackHistory;