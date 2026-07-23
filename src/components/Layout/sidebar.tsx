// @/components/Layout/sidebar.tsx

import React, { useState, useRef, useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { NAVIGATION } from "@/config/navigation";
import { User, Settings, LogOut, ChevronRight, Bell } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { motion, AnimatePresence } from "framer-motion";
import { routes } from "@/config/routes";

export const Sidebar: React.FC = () => {
  const navigate = useNavigate();
  const { logout, role } = useAuth();
  const [profileOpen, setProfileOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // Close profile menu on clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <aside className="fixed inset-y-0 left-0 z-30 w-20 flex flex-col h-screen bg-pbl-sand-bg items-center py-4 justify-between overflow-visible">
      {/* Right border only below the header height (64px) to blend sidebar and header */}
      <div 
        className="absolute right-0 bottom-0 w-px bg-pbl-sand-border"
        style={{ 
          top: "64px"
        }}
      />

      {/* Top-left spacer (h-16) to align with Header height */}
      <div className="h-16 flex-shrink-0" />

      {/* Navigation List (Icons only - aligned to top, not centered) */}
      <nav className="flex-1 flex flex-col items-center pt-8 space-y-5 w-full">
        {NAVIGATION.map((item) => {
          const Icon = item.icon;
          
          let targetPath = item.path;
          if (item.label === 'Dashboard') {
            if (role === 'coordinator') targetPath = routes.coordinatorDashboard;
            else if (role === 'moderator') targetPath = routes.moderatorDashboard;
            else targetPath = routes.deanDashboard; // Dean or fallback
          }

          return (
            <div key={item.path} className="relative group flex items-center justify-center w-full">
              <NavLink
                to={targetPath}
                className={({ isActive }) =>
                  `flex items-center justify-center w-12 h-12 rounded-xl transition-all duration-200 ${
                    isActive
                      ? "bg-pbl-green-main text-white shadow-md shadow-pbl-green-main/30 border-l-2 border-pbl-green-medium"
                      : "text-pbl-green-main/70 hover:text-pbl-green-dark hover:bg-pbl-green-light/40"
                  }`
                }
              >
                <Icon className="w-5.5 h-5.5 flex-shrink-0" />
              </NavLink>

              {/* Tooltip */}
              <div className="absolute left-20 bg-pbl-green-dark border border-pbl-green-main/30 text-white text-xs font-bold px-3 py-1.5 rounded-lg shadow-xl opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-250 pointer-events-none whitespace-nowrap z-50">
                {item.label}
              </div>
            </div>
          );
        })}
      </nav>

      {/* User profile at the bottom */}
      <div className="relative" ref={menuRef}>
        <button
          onClick={() => setProfileOpen(!profileOpen)}
          className="w-11 h-11 rounded-full bg-pbl-green-medium hover:bg-pbl-green-main text-white flex items-center justify-center font-bold text-sm border border-pbl-sand-border shadow-md transition-all duration-250 cursor-pointer active:scale-95"
          title="User Options"
        >
          DS
        </button>

        {/* Profile Dropup Menu */}
        <AnimatePresence>
          {profileOpen && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="absolute bottom-14 left-4 w-56 bg-white text-pbl-green-dark border border-pbl-sand-border/40 rounded-2xl shadow-2xl p-2.5 z-50 space-y-1"
            >
              {/* User Identity Details */}
              <div className="px-2.5 py-2 border-b border-pbl-sand-light/50 mb-1.5 text-left">
                <p className="text-sm font-extrabold leading-none text-pbl-green-dark">Dr. Rajesh Sharma</p>
                <p className="text-xs text-pbl-sand-dark font-bold uppercase tracking-wider mt-1">Dean of Academics</p>
              </div>

              {/* Menu items */}
              <button
                onClick={() => {
                  navigate(routes.profile);
                  setProfileOpen(false);
                }}
                className="w-full flex items-center justify-between px-2.5 py-2 text-sm font-bold text-pbl-green-dark/80 hover:bg-pbl-green-light/45 hover:text-pbl-green-dark rounded-xl transition-all cursor-pointer text-left"
              >
                <span className="flex items-center gap-2">
                  <User className="w-4 h-4 text-pbl-green-medium" /> My Profile
                </span>
                <ChevronRight className="w-3.5 h-3.5 opacity-55" />
              </button>

              <button
                onClick={() => {
                  navigate(routes.settings);
                  setProfileOpen(false);
                }}
                className="w-full flex items-center justify-between px-2.5 py-2 text-sm font-bold text-pbl-green-dark/80 hover:bg-pbl-green-light/45 hover:text-pbl-green-dark rounded-xl transition-all cursor-pointer text-left"
              >
                <span className="flex items-center gap-2">
                  <Settings className="w-4 h-4 text-pbl-green-medium" /> Settings
                </span>
                <ChevronRight className="w-3.5 h-3.5 opacity-55" />
              </button>

              <button
                onClick={() => {
                  navigate(routes.notifications);
                  setProfileOpen(false);
                }}
                className="w-full flex items-center justify-between px-2.5 py-2 text-sm font-bold text-pbl-green-dark/80 hover:bg-pbl-green-light/45 hover:text-pbl-green-dark rounded-xl transition-all cursor-pointer text-left"
              >
                <span className="flex items-center gap-2">
                  <Bell className="w-4 h-4 text-pbl-green-medium" /> Notifications
                </span>
                <ChevronRight className="w-3.5 h-3.5 opacity-55" />
              </button>

              <button
                onClick={() => {
                  logout();
                  setProfileOpen(false);
                }}
                className="w-full flex items-center justify-between px-2.5 py-2 text-sm font-bold text-pbl-danger-main hover:bg-pbl-danger-bg rounded-xl transition-all cursor-pointer text-left"
              >
                <span className="flex items-center gap-2">
                  <LogOut className="w-4 h-4" /> Log Out
                </span>
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </aside>
  );
};

export default Sidebar;
