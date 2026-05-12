import { HiOutlineDotsVertical } from "react-icons/hi";

function RecentCalls({ calls }) {
  return (
    <div className="space-y-4">
      {calls.map((call) => (
        <div
          key={call._id}
          className="bg-white border rounded-xl p-4 flex items-center justify-between gap-3"
        >
          <div className="flex items-center gap-3 min-w-0">
            
            <div className="bg-purple-600 text-white w-10 h-10 rounded-lg flex items-center justify-center shrink-0">
              K
            </div>

            <div className="min-w-0">
              <h3 className="font-medium text-sm sm:text-base truncate">
                {call.description}
              </h3>

              <p className="text-xs sm:text-sm text-gray-500 truncate">
                {call.client}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <p className="text-xs sm:text-sm whitespace-nowrap">
              {new Date(call.started_at).toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </p>

            <HiOutlineDotsVertical />
          </div>
        </div>
      ))}
    </div>
  );
}

export default RecentCalls;