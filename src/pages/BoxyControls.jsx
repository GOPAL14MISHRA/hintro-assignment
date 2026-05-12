import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

function BoxyControls() {
  return (
    <div className="flex min-h-screen">
      <Sidebar open={true} setOpen={() => {}} />

      <div className="flex-1">
        <Navbar />

        <div className="p-10">
          <h1 className="text-3xl font-bold">
            Boxy Controls
          </h1>
        </div>
      </div>
    </div>
  );
}

export default BoxyControls;