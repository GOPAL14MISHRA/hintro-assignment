import {
  HiOutlineHome,
  HiOutlinePhone,
  HiOutlineBookOpen,
  HiOutlineChatAlt2,
  HiOutlineGlobe,
  HiOutlineX,
  HiOutlineChatAlt,
} from "react-icons/hi";
import FeedbackModal from "../components/FeedbackModal";
import { NavLink } from "react-router-dom";
import {useState} from "react";
import { useContext } from "react";

import { FeedbackContext } from "../context/FeedbackContext";
function Sidebar({ open, setOpen }) {
  const { setFeedbackOpen } = useContext(FeedbackContext);
  return (
    <>
      <div
        className={`fixed lg:static top-0 left-0 h-screen w-[220px] sm:w-[250px] bg-white border-r z-50 transition-all duration-300 ${
          open ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div className="p-5 flex items-center justify-between">
          <h1 className="text-xl sm:text-2xl font-bold">Hintro</h1>

          <button className="lg:hidden" onClick={() => setOpen(false)}>
            <HiOutlineX size={24} />
          </button>
        </div>

        <div className="px-4 space-y-2">
          <NavItem to="/" icon={<HiOutlineHome />} text="Dashboard" />

          <NavItem
            to="/call-insights"
            icon={<HiOutlinePhone />}
            text="Call Insights"
          />

          <NavItem
            to="/knowledge-base"
            icon={<HiOutlineBookOpen />}
            text="Knowledge Base"
          />

          <NavItem to="/prompts" icon={<HiOutlineChatAlt2 />} text="Prompts" />

          <NavItem
            to="/boxy-controls"
            icon={<HiOutlineGlobe />}
            text="Boxy Controls"
          />
         
        </div>

        <div className="absolute bottom-0 left-0 w-full border-t bg-white p-4">
          <div className="space-y-2">
            <NavItem
              to="/feedback-history"
              icon={<HiOutlineChatAlt />}
              text="Feedback History"
            />

           <button
  onClick={() => setFeedbackOpen(true)}
  className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-gray-100 transition text-left"
>
  <HiOutlineChatAlt2 />

  <span>Feedback</span>
</button>

            <button className="w-full bg-gray-400 text-white py-3 rounded-lg mt-3">
              Upgrade
            </button>
          </div>
        </div>
      </div>
      {open && (
        <div
          className="fixed inset-0 bg-black/40 lg:hidden"
          onClick={() => setOpen(false)}
        />
      )}
    </>
  );
}

function NavItem({ to, icon, text }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `flex items-center gap-3 p-2.5 sm:p-3 text-sm sm:text-base rounded-lg transition-all ${
          isActive ? "bg-indigo-100 text-indigo-600" : "hover:bg-gray-100"
        }`
      }
    >
      {icon}
      <span>{text}</span>
    </NavLink>
  );
}

export default Sidebar;
