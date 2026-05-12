function StatCard({ icon, title, value, bg }) {
  return (
    <div className="bg-white border rounded-xl p-4 flex items-center gap-3 min-w-0">
      
      <div
        className={`${bg} p-3 rounded-xl text-lg sm:text-xl shrink-0`}
      >
        {icon}
      </div>

      <div className="min-w-0">
        <p className="text-xs sm:text-sm text-gray-500 truncate">
          {title}
        </p>

        <h2 className="text-lg sm:text-2xl font-bold break-words">
          {value}
        </h2>
      </div>
    </div>
  );
}

export default StatCard;