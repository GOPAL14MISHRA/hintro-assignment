import { HiOutlineCalendar } from "react-icons/hi";

function EmptyState() {
  return (
    <div className="bg-white border rounded-2xl p-6 sm:p-10 text-center">
      
      <div className="flex justify-center">
        <div className="bg-indigo-100 p-4 rounded-full">
          <HiOutlineCalendar
            size={24}
            className="text-indigo-600"
          />
        </div>
      </div>

      <h2 className="mt-5 text-lg sm:text-xl font-semibold">
        No Recent Calls
      </h2>

      <p className="text-sm sm:text-base text-gray-400 mt-2">
        Connect your Google Calendar to see meetings
      </p>

      <button className="bg-black text-white px-3 sm:px-5 py-2 rounded-lg text-xs sm:text-sm">
        Start a Call
      </button>
    </div>
  );
}

export default EmptyState;