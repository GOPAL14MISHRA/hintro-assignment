import { useEffect, useState } from "react";

import api from "../api/axios";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import StatCard from "../components/StatCard";
import RecentCalls from "../components/RecentCalls";
import EmptyState from "../components/EmptyState";
import LogoutModal from "../components/LogoutModal";
import TutorialModal from "../components/TutorialModal";

import {
  HiOutlineClock,
  HiOutlineSparkles,
  HiOutlineCalendar,
} from "react-icons/hi";

import { IoPieChartOutline } from "react-icons/io5";

import {
  formatDuration,
  getLastSession,
} from "../utils/formatTime";

function Dashboard() {
  const [profile, setProfile] = useState(null);

  const [stats, setStats] = useState(null);

  const [calls, setCalls] = useState([]);

  const [loading, setLoading] = useState(true);

  const [sidebarOpen, setSidebarOpen] =
    useState(false);

  const [logout, setLogout] = useState(false);

  const [tutorial, setTutorial] =
    useState(false);

  const [selectedUser, setSelectedUser] =
    useState("u2");

  const fetchData = async () => {
    try {
      setLoading(true);

      const headers = {
        "x-user-id": selectedUser,
      };

      const [profileRes, statsRes, callsRes] =
        await Promise.all([
          api.get("/api/auth/profile", {
            headers,
          }),

          api.get("/api/call-sessions/stats", {
            headers,
          }),

          api.get(
            "/api/call-sessions?limit=10",
            {
              headers,
            }
          ),
        ]);

      setProfile(profileRes.data);

      setStats(statsRes.data);

      setCalls(callsRes.data.callSessions);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [selectedUser]);

  const handleNewCall = () => {
    alert("Starting a new AI call...");
  };

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center text-lg font-semibold">
        Loading...
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-[#fafafa]">
      
      <Sidebar
        open={sidebarOpen}
        setOpen={setSidebarOpen}
      />

      <div className="flex-1">
        
        <Navbar
          setOpen={setSidebarOpen}
          setLogout={setLogout}
          onTutorial={() =>
            setTutorial(true)
          }
          onNewCall={handleNewCall}
        />

        <div className="p-3 sm:p-5">
          
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            
            <div>
              
              <h1 className="text-2xl sm:text-3xl font-bold leading-tight">
                Hi, {profile?.firstName} 👋 Welcome to
                Hintro
              </h1>

              <p className="text-sm sm:text-base text-gray-500 mt-2">
                Ready to make your next call smarter ?
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
              
              <select
                value={selectedUser}
                onChange={(e) =>
                  setSelectedUser(
                    e.target.value
                  )
                }
                className="border px-4 py-2 rounded-lg text-sm w-full sm:w-auto bg-white"
              >
                <option value="u1">
                  Empty User
                </option>

                <option value="u2">
                  Active User
                </option>
              </select>

              <button
                onClick={handleNewCall}
                className="bg-black text-white px-5 py-3 rounded-lg text-sm w-full sm:w-auto"
              >
                Start New Call
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mt-8">
            
            <StatCard
              icon={<IoPieChartOutline />}
              title="Total Sessions"
              value={stats?.totalSessions}
              bg="bg-red-100 text-red-500"
            />

            <StatCard
              icon={<HiOutlineClock />}
              title="Average Duration"
              value={formatDuration(
                stats?.averageDuration
              )}
              bg="bg-cyan-100 text-cyan-600"
            />

            <StatCard
              icon={<HiOutlineSparkles />}
              title="AI Used"
              value={`${stats?.totalAIInteractions} times`}
              bg="bg-green-100 text-green-600"
            />

            <StatCard
              icon={<HiOutlineCalendar />}
              title="Last Session"
              value={getLastSession(
                stats?.lastSession
              )}
              bg="bg-purple-100 text-purple-600"
            />
          </div>

          <div className="mt-12">
            
            <h2 className="text-xl sm:text-2xl font-semibold mb-6 text-center">
              Recent Calls
            </h2>

            {calls.length === 0 ? (
              <EmptyState />
            ) : (
              <RecentCalls calls={calls} />
            )}
          </div>
        </div>
      </div>

      {logout && (
        <LogoutModal
          setLogout={setLogout}
        />
      )}

      {tutorial && (
        <TutorialModal
          setTutorial={setTutorial}
        />
      )}
    </div>
  );
}

export default Dashboard;