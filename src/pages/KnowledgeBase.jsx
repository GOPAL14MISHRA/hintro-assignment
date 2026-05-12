import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

function KnowledgeBase() {
  return (
    <div className="flex min-h-screen">
      <Sidebar open={true} setOpen={() => {}} />

      <div className="flex-1">
        <Navbar />

        <div className="p-10">
          <h1 className="text-3xl font-bold">
            Knowledge Base
          </h1>
        </div>
      </div>
    </div>
  );
}

export default KnowledgeBase;