import {
  HiOutlineMenu,
  HiOutlineChevronDown,
} from "react-icons/hi";
import { BsFillPlayFill } from "react-icons/bs";
function Navbar({
  setOpen,
  setLogout,
  onTutorial,
  onNewCall,
}) {
  return (
    <div className="bg-white border-b px-5 py-4 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <button
          className="lg:hidden"
          onClick={() => setOpen(true)}
        >
          <HiOutlineMenu size={24} />
        </button>

        <h1 className="text-lg sm:text-2xl font-semibold">
          Dashboard
        </h1>
      </div>

      <div className="flex items-center gap-5 sm:gap-3">

        <button
          onClick={onTutorial}
          className="border px-3 sm:px-4 py-2 rounded-lg hover:bg-gray-100 transition text-xs sm:text-sm hidden sm:block"
        >
          <BsFillPlayFill className="inline-block mr-1 h-7 w-7"/>
          Watch Tutorial
        </button>

        <div
          className="flex items-center gap-2 cursor-pointer"
          onClick={() => setLogout(true)}
        >
          <img
            src="https://i.pravatar.cc/40"
            className="w-10 h-10 rounded-full"
          />

          <HiOutlineChevronDown />
        </div>
      </div>
    </div>
  );
}

export default Navbar;