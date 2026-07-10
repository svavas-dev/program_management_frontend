// @/pages/Settings/settingsPage.tsx

import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Save, Shield, Bell, Key } from "lucide-react";
import PageTransition from "@/components/Layout/pageTransition";

export const SettingsPage: React.FC = () => {
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [termLockWarning, setTermLockWarning] = useState(true);

  return (
    <PageTransition>
      <div className="space-y-6 max-w-4xl mx-auto">
        
        {/* Controls block with back button and Save configuration button */}
        <div className="bg-white border border-pbl-sand-border/40 p-4 rounded-2xl shadow-sm flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Link to="/" className="p-2 bg-pbl-sand-bg/30 border border-pbl-sand-border/50 text-pbl-green-main hover:bg-pbl-green-light rounded-xl transition-colors cursor-pointer">
              <ArrowLeft className="w-4 h-4" />
            </Link>
            <span className="text-xs font-bold text-pbl-green-dark">Program Configurations</span>
          </div>
          <button onClick={() => alert("Settings saved successfully!")} className="bg-pbl-green-main hover:bg-pbl-green-dark text-white text-xs font-bold px-4 py-2 rounded-xl flex items-center transition-colors shadow cursor-pointer">
            <Save className="w-4 h-4 mr-1.5" /> Save Configuration
          </button>
        </div>

        <div className="bg-white border border-pbl-sand-border/40 rounded-2xl p-6 shadow-sm space-y-6">
          
          {/* Notifications config */}
          <div className="space-y-4">
            <h3 className="text-xs font-extrabold text-pbl-green-dark uppercase tracking-wider flex items-center">
              <Bell className="w-4 h-4 mr-2 text-pbl-green-medium" /> Digest Notifications
            </h3>
            
            <div className="space-y-3.5 pl-6">
              <label className="flex items-center space-x-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={emailAlerts}
                  onChange={(e) => setEmailAlerts(e.target.checked)}
                  className="rounded border-pbl-sand-border text-pbl-green-main focus:ring-pbl-green-main"
                />
                <span className="text-xs text-pbl-green-dark font-semibold">Enable daily email summary alerts of student score submissions</span>
              </label>

              <label className="flex items-center space-x-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={termLockWarning}
                  onChange={(e) => setTermLockWarning(e.target.checked)}
                  className="rounded border-pbl-sand-border text-pbl-green-main focus:ring-pbl-green-main"
                />
                <span className="text-xs text-pbl-green-dark font-semibold">Notify faculty when term audit deadline approaches (48 hours warning)</span>
              </label>
            </div>
          </div>

          <hr className="border-pbl-sand-light/50" />

          {/* Access Locker & Rights */}
          <div className="space-y-4">
            <h3 className="text-xs font-extrabold text-pbl-green-dark uppercase tracking-wider flex items-center">
              <Shield className="w-4 h-4 mr-2 text-pbl-green-medium" /> Audit Safety Locker
            </h3>
            
            <div className="pl-6 space-y-3.5">
              <div className="flex justify-between items-center text-xs">
                <div>
                  <p className="font-bold text-pbl-green-dark">Lock Term Score Entries</p>
                  <p className="text-[10px] text-pbl-sand-dark font-semibold mt-0.5">Prevent further changes to term marks after grade publication.</p>
                </div>
                <button className="bg-[#E07A5F] hover:bg-[#D96A4F] text-white text-[10px] font-bold px-3 py-1.5 rounded-lg transition-colors shadow">
                  Lock Term Scores
                </button>
              </div>

              <div className="flex justify-between items-center text-xs">
                <div>
                  <p className="font-bold text-pbl-green-dark">Review Board Access Rights</p>
                  <p className="text-[10px] text-pbl-sand-dark font-semibold mt-0.5">Authorise secondary program co-ordinators to audit outcome records.</p>
                </div>
                <button className="bg-white border border-pbl-sand-border text-pbl-green-dark hover:bg-pbl-sand-bg/50 text-[10px] font-bold px-3 py-1.5 rounded-lg transition-colors">
                  Configure Access
                </button>
              </div>
            </div>
          </div>

          <hr className="border-pbl-sand-light/50" />

          {/* Key Management */}
          <div className="space-y-4">
            <h3 className="text-xs font-extrabold text-pbl-green-dark uppercase tracking-wider flex items-center">
              <Key className="w-4 h-4 mr-2 text-pbl-green-medium" /> Integration Secret Keys
            </h3>
            
            <div className="pl-6 space-y-3">
              <p className="text-[10px] text-pbl-sand-dark font-semibold">Generate verification tokens to integrate scores with the main university registrar systems.</p>
              <button className="bg-white border border-pbl-sand-border text-pbl-green-dark hover:bg-pbl-sand-bg/50 text-[10px] font-bold px-3.5 py-2 rounded-xl flex items-center transition-colors">
                Generate Token
              </button>
            </div>
          </div>

        </div>
      </div>
    </PageTransition>
  );
};

export default SettingsPage;
