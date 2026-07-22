// @/components/Layout/layout.tsx

import React from "react";
import { useLocation } from "react-router-dom";
import Sidebar from "@/components/Layout/sidebar";
import Header from "@/components/Layout/header";

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const location = useLocation();
  const isSuperAdminRoute = location.pathname.startsWith("/super-admin");
  const isLoginRoute = location.pathname === "/login";

  if (isSuperAdminRoute || isLoginRoute) {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen bg-[#FAF7F5] text-pbl-green-dark">
      <div className="flex min-h-screen relative overflow-x-hidden">
        {/* Desktop Sidebar (Fixed left, width 80px / w-20) */}
        <div className="hidden xl:block fixed h-screen z-30 w-20">
          <Sidebar />
        </div>

        {/* Top Header (Fixed top, shifted left by 80px / ml-20) */}
        <div className="fixed top-0 left-0 right-0 z-40 h-16 ml-0 xl:ml-20">
          <Header />
        </div>

        {/* Main Content Area (Shifted left by 80px, padded top by h-16 / 64px) */}
        {/* Removed z-20 to prevent stacking context constraints on child modals/drawers */}
        <div className="flex-grow min-w-0 min-h-screen w-full pt-16 ml-0 xl:ml-20">
          <main className="p-6">
            <div className="max-w-[2500px] mx-auto">
              {children}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};

export default Layout;
