function LogoutModal({
  setLogout,
  setLoggedIn,
}) {
  const handleLogout = () => {
    localStorage.removeItem("user");

    setLoggedIn(false);

    setLogout(false);

    alert("Logged out successfully");
  };

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl p-8 w-[90%] max-w-md">
        <h2 className="text-3xl font-semibold">
          Leaving already?
        </h2>

        <p className="text-gray-500 mt-4">
          You can log back in anytime to continue your
          meetings with Hintro.
        </p>

        <div className="flex justify-end gap-4 mt-8">
          <button
            onClick={() => setLogout(false)}
            className="border px-5 py-2 rounded-lg"
          >
            Cancel
          </button>

          <button
            onClick={handleLogout}
            className="bg-black text-white px-5 py-2 rounded-lg"
          >
            Log out
          </button>
        </div>
      </div>
    </div>
  );
}

export default LogoutModal;