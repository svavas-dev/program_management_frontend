// @/pages/Notifications/notificationsPage.tsx

import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Bell, Trash, CheckSquare } from "lucide-react";
import PageTransition from "@/components/Layout/pageTransition";

interface NotificationItem {
  id: string;
  title: string;
  desc: string;
  date: string;
  type: "URGENT" | "INFO" | "SUCCESS";
  read: boolean;
}

export const NotificationsPage: React.FC = () => {
  const [notifications, setNotifications] = useState<NotificationItem[]>([
    { id: "not-01", title: "New Project Onboard Request", desc: "CSE department requested audit review on 'Autonomous campus delivery bot' project.", date: "09-Jul-2026 11:30", type: "URGENT", read: false },
    { id: "not-02", title: "Faculty Mentoring Hours Update", desc: "Dr. Amit Sharma logged 12 additional mentoring hours this week.", date: "08-Jul-2026 16:45", type: "SUCCESS", read: false },
    { id: "not-03", title: "Term Document Lock Warning", desc: "Only 4 days left to lock Term 1 documents for review cell submissions.", date: "07-Jul-2026 09:00", type: "URGENT", read: true },
    { id: "not-04", title: "Upcoming Pedagogy workshop scheduled", desc: "Advanced Rubric Formulation workshop scheduled for July 15th.", date: "05-Jul-2026 14:00", type: "INFO", read: true },
  ]);

  const markAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const clearAll = () => {
    setNotifications([]);
  };

  const getTypeBadge = (type: string) => {
    switch (type) {
      case "URGENT": return "text-[#C66B3D] bg-[#C66B3D]/10 border border-[#C66B3D]/20";
      case "SUCCESS": return "text-pbl-success-main bg-pbl-success-bg border border-pbl-success-main/20";
      default: return "text-pbl-sand-dark bg-pbl-sand-bg border border-pbl-sand-border/30";
    }
  };

  return (
    <PageTransition>
      <div className="space-y-6 max-w-4xl mx-auto">
        
        {/* Controls block with back button and Action buttons (NO page title row) */}
        <div className="bg-white border border-pbl-sand-border/40 p-4 rounded-2xl shadow-sm flex flex-col sm:flex-row gap-4 justify-between items-center">
          <div className="flex items-center space-x-3 w-full sm:w-auto">
            <Link to="/" className="p-2 bg-pbl-sand-bg/30 border border-pbl-sand-border/50 text-pbl-green-main hover:bg-pbl-green-light rounded-xl transition-colors cursor-pointer flex-shrink-0">
              <ArrowLeft className="w-4 h-4" />
            </Link>
            <span className="text-xs font-bold text-pbl-green-dark flex items-center"><Bell className="w-4 h-4 mr-1.5 text-pbl-green-medium" />Notifications & Alerts</span>
          </div>
          <div className="flex items-center gap-2.5 w-full sm:w-auto justify-end">
            <button onClick={markAllRead} className="text-xs font-bold text-pbl-green-main hover:text-pbl-green-dark flex items-center transition-colors px-3 py-1.5 border border-pbl-sand-border/40 rounded-xl hover:bg-pbl-sand-bg/25">
              <CheckSquare className="w-3.5 h-3.5 mr-1" /> Mark All Read
            </button>
            <button onClick={clearAll} className="text-xs font-bold text-[#C66B3D] hover:text-[#8B5A2B] flex items-center transition-colors px-3 py-1.5 border border-pbl-sand-border/40 rounded-xl hover:bg-pbl-sand-bg/25">
              <Trash className="w-3.5 h-3.5 mr-1" /> Clear All
            </button>
          </div>
        </div>

        {/* Notifications list */}
        <div className="bg-white border border-pbl-sand-border/40 rounded-2xl p-6 shadow-sm space-y-4">
          {notifications.length > 0 ? (
            <div className="space-y-3">
              {notifications.map((item) => (
                <div
                  key={item.id}
                  className={`p-4 border rounded-xl transition-all space-y-2 flex flex-col md:flex-row md:items-center justify-between gap-4 ${
                    item.read ? "bg-white border-pbl-sand-light/50" : "bg-pbl-sand-bg/15 border-pbl-green-main/20 shadow-sm"
                  }`}
                >
                  <div className="space-y-1.5 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className={`text-[8px] font-extrabold px-1.5 py-0.5 rounded ${getTypeBadge(item.type)}`}>
                        {item.type}
                      </span>
                      <h4 className="text-xs font-extrabold text-pbl-green-dark leading-tight">{item.title}</h4>
                    </div>
                    <p className="text-[10px] text-pbl-sand-dark font-medium leading-relaxed">{item.desc}</p>
                  </div>
                  
                  <div className="flex items-center justify-between md:justify-end gap-3 flex-shrink-0 text-[10px] text-pbl-sand-dark font-semibold">
                    <span>{item.date}</span>
                    {!item.read && (
                      <div className="w-2.5 h-2.5 rounded-full bg-[#C66B3D]" title="Unread alert" />
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-10 text-xs font-semibold text-pbl-sand-dark">
              No new alerts in notifications center.
            </div>
          )}
        </div>
      </div>
    </PageTransition>
  );
};

export default NotificationsPage;
