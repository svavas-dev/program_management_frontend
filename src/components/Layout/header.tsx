import React from "react";
import { Bell } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { routes } from "@/config/routes";
import logoImg from "@/assets/Sthitih_Logo.png";

export const Header: React.FC = () => {
  const navigate = useNavigate();
  return (
    <header className="h-16 bg-pbl-sand-bg border-b border-pbl-sand-border/70 px-6 flex items-center justify-between sticky top-0 z-40">
      {/* Left section - Directly show the program name */}
      <div className="flex flex-col justify-center">
        <h1 className="text-xl font-black tracking-tight leading-tight text-pbl-green-dark">
          PBL Program
        </h1>
        <span className="text-[10px] font-semibold uppercase tracking-wider text-pbl-sand-dark">
          Program Management Panel
        </span>
      </div>

      {/* Right section - Actions and Logo */}
      <div className="flex items-center space-x-4">
        {/* Notifications */}
        <button
          onClick={() => navigate(routes.notifications)}
          className="p-2 text-pbl-green-main hover:bg-pbl-green-light rounded-lg transition-colors relative"
        >
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-pbl-danger-main rounded-full animate-pulse" />
        </button>

        {/* Divider */}
        <div className="h-6 w-px bg-pbl-sand-border/40" />

        {/* Sthitih Logo on the right */}
        <div className="flex items-center px-2 select-none">
          <img
            src={logoImg}
            alt="Sthitih Logo"
            className="h-11 w-auto object-contain rounded-md shadow-sm border border-black/5"
          />
        </div>
      </div>
    </header>
  );
};

export default Header;
