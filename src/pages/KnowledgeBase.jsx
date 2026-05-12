import { useState } from "react";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

function KnowledgeBase() {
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
            Knowledge Base
          </h1>

          <div className="bg-white border rounded-2xl p-8 mt-6">
            
            <p className="text-gray-500">
              Uploaded documents and notes will appear here.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default KnowledgeBase;