import { useState } from "react";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

function CallInsights() {
  const [sidebarOpen, setSidebarOpen] =
    useState(false);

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
            Call Insights
          </h1>

          <div className="bg-white border rounded-2xl p-8 mt-6">
            
            <p className="text-gray-500">
              Insights and analytics will appear here.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CallInsights;