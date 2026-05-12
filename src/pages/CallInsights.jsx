import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

function CallInsights() {
  return (
    <div className="flex min-h-screen">
      <Sidebar open={true} setOpen={() => {}} />

      <div className="flex-1">
        <Navbar />

        <div className="p-10">
          <h1 className="text-3xl font-bold">
            Call Insights
          </h1>

          <p className="mt-4 text-gray-500">
            Insights page coming soon...
          </p>
        </div>
      </div>
    </div>
  );
}

export default CallInsights;