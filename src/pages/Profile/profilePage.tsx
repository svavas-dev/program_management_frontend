// @/pages/Profile/profilePage.tsx

import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, User, Mail, Award, BookOpen, Clock } from "lucide-react";
import PageTransition from "@/components/Layout/pageTransition";

export const ProfilePage: React.FC = () => {
  return (
    <PageTransition>
      <div className="space-y-6 max-w-4xl mx-auto">
        
        {/* Controls block with back button */}
        <div className="bg-white border border-pbl-sand-border/40 p-4 rounded-2xl shadow-sm flex items-center space-x-3">
          <Link to="/" className="p-2 bg-pbl-sand-bg/30 border border-pbl-sand-border/50 text-pbl-green-main hover:bg-pbl-green-light rounded-xl transition-colors cursor-pointer">
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <span className="text-xs font-bold text-pbl-green-dark">Dean Profile Details</span>
        </div>

        <div className="bg-white border border-pbl-sand-border/40 rounded-2xl p-6 shadow-sm flex flex-col md:flex-row items-center md:items-start gap-6">
          <div className="w-24 h-24 rounded-full bg-pbl-green-main text-white flex items-center justify-center font-bold text-2xl border-4 border-pbl-sand-light shadow-md flex-shrink-0">
            DS
          </div>
          <div className="flex-grow space-y-4 text-center md:text-left">
            <div>
              <h3 className="text-lg font-extrabold text-pbl-green-dark">Dr. Rajesh Sharma</h3>
              <p className="text-xs text-pbl-sand-dark font-bold uppercase tracking-wider mt-0.5">Dean of Academics</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-pbl-sand-light/50">
              <div className="space-y-1">
                <span className="text-[9px] text-pbl-sand-dark font-bold uppercase tracking-wider block">Email Address</span>
                <span className="text-xs font-bold text-pbl-green-dark flex items-center justify-center md:justify-start">
                  <Mail className="w-4 h-4 mr-1.5 text-pbl-green-medium" /> rsharma@inst.edu
                </span>
              </div>
              <div className="space-y-1">
                <span className="text-[9px] text-pbl-sand-dark font-bold uppercase tracking-wider block">Office Location</span>
                <span className="text-xs font-bold text-pbl-green-dark flex items-center justify-center md:justify-start">
                  <User className="w-4 h-4 mr-1.5 text-pbl-green-medium" /> Block A, Dean's Office Suite
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { label: "Total Active Projects", val: "8 Projects", sub: "Under review in current term", icon: <BookOpen className="w-5 h-5" /> },
            { label: "Registered Mentors", val: "4 Faculty", sub: "Mentoring CSE/IT branches", icon: <Award className="w-5 h-5" /> },
            { label: "Program Term", val: "AY 2026-2027", sub: "Currently active cohort year", icon: <Clock className="w-5 h-5" /> },
          ].map((item, idx) => (
            <div key={idx} className="bg-white border border-pbl-sand-border/40 rounded-2xl p-5 shadow-sm space-y-2">
              <div className="p-2 bg-pbl-green-light rounded-xl text-pbl-green-main w-fit">{item.icon}</div>
              <h4 className="text-xs font-bold text-pbl-sand-dark uppercase tracking-wider pt-1">{item.label}</h4>
              <p className="text-xl font-extrabold text-pbl-green-dark">{item.val}</p>
              <p className="text-[10px] text-pbl-green-dark/65 font-medium">{item.sub}</p>
            </div>
          ))}
        </div>
      </div>
    </PageTransition>
  );
};

export default ProfilePage;
