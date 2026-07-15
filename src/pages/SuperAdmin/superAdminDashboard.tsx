// @/pages/SuperAdmin/superAdminDashboard.tsx

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Shield,
  Mail,
  Lock,
  UserPlus,
  LogOut,
  Send,
  RefreshCw,
  UserX,
  Search,
  CheckCircle,
  Clock,
  AlertTriangle,
  ArrowRight,
} from "lucide-react";
import logoImg from "@/assets/Sthitih_Logo.png";

// Types for invitations
interface Invite {
  id: string;
  name: string;
  email: string;
  department: string;
  sentDate: string;
  status: "PENDING" | "ACCEPTED" | "REVOKED";
}

// Types for toast notifications
interface Toast {
  id: string;
  message: string;
  type: "success" | "error" | "info";
}

export const SuperAdminDashboard: React.FC = () => {
  // Authentication state (persisted in localStorage for convenience)
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(() => {
    return localStorage.getItem("superAdmin_authenticated") === "true";
  });

  // Login credentials state
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loginLoading, setLoginLoading] = useState(false);

  // Invite form state
  const [inviteName, setInviteName] = useState("");
  const [inviteEmail, setInviteEmail] = useState("");
  const [inviteDept, setInviteDept] = useState("Computer Science & Engineering");
  const [formError, setFormError] = useState("");
  const [sendingInvite, setSendingInvite] = useState(false);

  // Filter and Search states
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"ALL" | "PENDING" | "ACCEPTED" | "REVOKED">("ALL");

  // Toasts state
  const [toasts, setToasts] = useState<Toast[]>([]);

  // Pre-seeded invitation database state
  const [invites, setInvites] = useState<Invite[]>(() => {
    const saved = localStorage.getItem("superAdmin_invites");
    if (saved) return JSON.parse(saved);
    return [
      {
        id: "inv-001",
        name: "Dr. Rajesh Sharma",
        email: "r.sharma@sthiti.edu",
        department: "Computer Science & Engineering",
        sentDate: "2026-07-10",
        status: "ACCEPTED",
      },
      {
        id: "inv-002",
        name: "Dr. Priya Patel",
        email: "p.patel@sthiti.edu",
        department: "Information Technology",
        sentDate: "2026-07-14",
        status: "PENDING",
      },
      {
        id: "inv-003",
        name: "Dr. Sandeep Verma",
        email: "s.verma@sthiti.edu",
        department: "Mechanical Engineering",
        sentDate: "2026-07-08",
        status: "ACCEPTED",
      },
      {
        id: "inv-004",
        name: "Dr. Amit Sharma",
        email: "a.sharma@sthiti.edu",
        department: "Electronics & Communication Engineering",
        sentDate: "2026-07-15",
        status: "PENDING",
      },
      {
        id: "inv-005",
        name: "Dr. Rajesh Gupta",
        email: "r.gupta@sthiti.edu",
        department: "Electrical Engineering",
        sentDate: "2026-07-01",
        status: "REVOKED",
      },
    ];
  });

  // Action loading states (to show spinner on specific rows)
  const [actionLoading, setActionLoading] = useState<Record<string, "resend" | "revoke" | null>>({});

  // Sync invites with localStorage
  useEffect(() => {
    localStorage.setItem("superAdmin_invites", JSON.stringify(invites));
  }, [invites]);

  // Toast helper function
  const showToast = (message: string, type: "success" | "error" | "info" = "success") => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  };

  // Handle Super Admin Login
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");

    if (!loginEmail || !loginPassword) {
      setLoginError("Please enter both email and password.");
      return;
    }

    setLoginLoading(true);

    // Mock network lag
    setTimeout(() => {
      if (loginEmail === "admin@sthiti.edu" && loginPassword === "admin123") {
        setIsLoggedIn(true);
        localStorage.setItem("superAdmin_authenticated", "true");
        showToast("Authenticated successfully as Super Admin!", "success");
      } else {
        setLoginError("Invalid email or password. Use: admin@sthiti.edu / admin123");
        showToast("Authentication failed.", "error");
      }
      setLoginLoading(false);
    }, 1000);
  };

  // Handle Logout
  const handleLogout = () => {
    setIsLoggedIn(false);
    localStorage.removeItem("superAdmin_authenticated");
    showToast("Logged out of Super Admin Portal.", "info");
  };

  // Handle Sending New Invite
  const handleSendInvite = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");

    if (!inviteName.trim() || !inviteEmail.trim()) {
      setFormError("All fields are required.");
      return;
    }

    // Simple Email Regex validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(inviteEmail)) {
      setFormError("Please enter a valid email address.");
      return;
    }

    // Check if email already invited
    if (invites.some((inv) => inv.email.toLowerCase() === inviteEmail.toLowerCase() && inv.status !== "REVOKED")) {
      setFormError("A Dean with this email is already invited / active.");
      return;
    }

    setSendingInvite(true);

    setTimeout(() => {
      const newInvite: Invite = {
        id: `inv-${Date.now()}`,
        name: inviteName.trim(),
        email: inviteEmail.trim().toLowerCase(),
        department: inviteDept,
        sentDate: new Date().toISOString().split("T")[0],
        status: "PENDING",
      };

      setInvites((prev) => [newInvite, ...prev]);
      showToast(`Invitation sent to ${inviteName}!`, "success");

      // Reset form
      setInviteName("");
      setInviteEmail("");
      setSendingInvite(false);
    }, 1200);
  };

  // Handle Resending Invite
  const handleResend = (inviteId: string, email: string) => {
    setActionLoading((prev) => ({ ...prev, [inviteId]: "resend" }));

    setTimeout(() => {
      // Update date sent
      setInvites((prev) =>
        prev.map((inv) =>
          inv.id === inviteId
            ? { ...inv, sentDate: new Date().toISOString().split("T")[0], status: "PENDING" }
            : inv
        )
      );
      showToast(`Invitation email re-sent to ${email}.`, "success");
      setActionLoading((prev) => ({ ...prev, [inviteId]: null }));
    }, 1000);
  };

  // Handle Revoking Invite
  const handleRevoke = (inviteId: string, name: string) => {
    setActionLoading((prev) => ({ ...prev, [inviteId]: "revoke" }));

    setTimeout(() => {
      setInvites((prev) =>
        prev.map((inv) => (inv.id === inviteId ? { ...inv, status: "REVOKED" } : inv))
      );
      showToast(`Invitation for ${name} revoked.`, "info");
      setActionLoading((prev) => ({ ...prev, [inviteId]: null }));
    }, 1000);
  };

  // Filter and search logic
  const filteredInvites = invites.filter((inv) => {
    const matchesSearch =
      inv.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      inv.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      inv.department.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus = statusFilter === "ALL" ? true : inv.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  // Calculate counters
  const totalInvites = invites.length;
  const pendingCount = invites.filter((i) => i.status === "PENDING").length;
  const acceptedCount = invites.filter((i) => i.status === "ACCEPTED").length;

  return (
    <div className="min-h-screen bg-[#FAF7F5] font-sans antialiased text-pbl-green-dark">
      {/* Toast System */}
      <div className="fixed top-6 right-6 z-50 flex flex-col gap-3 max-w-sm pointer-events-none">
        <AnimatePresence>
          {toasts.map((toast) => (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: -20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.15 } }}
              className={`p-4 rounded-xl shadow-lg border text-sm font-bold flex items-center gap-3 backdrop-blur-md pointer-events-auto ${
                toast.type === "success"
                  ? "bg-pbl-green-light border-pbl-green-main/30 text-pbl-green-dark"
                  : toast.type === "error"
                  ? "bg-pbl-danger-bg border-pbl-danger-main/30 text-pbl-danger-main"
                  : "bg-pbl-sand-light border-pbl-sand-border text-pbl-green-medium"
              }`}
            >
              {toast.type === "success" && <CheckCircle className="w-5 h-5 text-pbl-green-medium flex-shrink-0" />}
              {toast.type === "error" && <AlertTriangle className="w-5 h-5 text-pbl-danger-main flex-shrink-0" />}
              {toast.type === "info" && <Clock className="w-5 h-5 text-pbl-green-medium flex-shrink-0" />}
              <span>{toast.message}</span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* LOGIN VIEW */}
      {!isLoggedIn ? (
        <div className="min-h-screen flex flex-col justify-center items-center p-6 relative overflow-hidden bg-gradient-to-br from-[#FAF7F5] via-[#FAF3E5] to-[#EEDDCC]">
          {/* Ambient Design Spheres */}
          <div className="absolute top-[-10%] left-[-10%] w-[40vw] h-[40vw] rounded-full bg-pbl-green-light/60 blur-[120px]" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[35vw] h-[35vw] rounded-full bg-pbl-sand-main/40 blur-[100px]" />

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="w-full max-w-md"
          >
            {/* Header & Logo */}
            <div className="flex flex-col items-center mb-8 text-center">
              <div className="bg-white border border-pbl-sand-border p-2.5 rounded-2xl shadow-sm mb-4">
                <img src={logoImg} alt="Sthitih Logo" className="h-14 w-auto object-contain" />
              </div>
              <h2 className="text-3xl font-extrabold text-pbl-green-dark">Sthitih PBL Portal</h2>
              <p className="text-sm font-semibold text-pbl-sand-dark tracking-wide uppercase mt-1">
                Super Admin Gateway
              </p>
            </div>

            {/* Login Card */}
            <div className="bg-white/80 backdrop-blur-xl border border-white/60 p-8 rounded-3xl shadow-xl shadow-pbl-green-dark/5 space-y-6">
              <div className="text-center">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-pbl-green-light rounded-full border border-pbl-green-main/10 text-xs font-bold text-pbl-green-main">
                  <Shield className="w-3.5 h-3.5" /> Authorization Required
                </div>
              </div>

              <form onSubmit={handleLogin} className="space-y-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-pbl-sand-dark uppercase tracking-wider block">
                    Super Admin Email
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-pbl-sand-dark">
                      <Mail className="w-4 h-4" />
                    </span>
                    <input
                      type="email"
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                      placeholder="admin@sthiti.edu"
                      className="w-full pl-10 pr-4 py-3 bg-pbl-sand-bg/40 border border-pbl-sand-border rounded-xl text-sm font-semibold text-pbl-green-dark placeholder-pbl-sand-dark/50 focus:outline-none focus:ring-1 focus:ring-pbl-green-main focus:bg-white transition-all"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-pbl-sand-dark uppercase tracking-wider block">
                    Password
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-pbl-sand-dark">
                      <Lock className="w-4 h-4" />
                    </span>
                    <input
                      type="password"
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full pl-10 pr-4 py-3 bg-pbl-sand-bg/40 border border-pbl-sand-border rounded-xl text-sm font-semibold text-pbl-green-dark placeholder-pbl-sand-dark/50 focus:outline-none focus:ring-1 focus:ring-pbl-green-main focus:bg-white transition-all"
                    />
                  </div>
                </div>

                {loginError && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    className="p-3 bg-pbl-danger-bg border border-pbl-danger-main/20 rounded-xl text-xs font-bold text-pbl-danger-main flex items-center gap-2"
                  >
                    <AlertTriangle className="w-4 h-4 flex-shrink-0" />
                    <span>{loginError}</span>
                  </motion.div>
                )}

                <motion.button
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  disabled={loginLoading}
                  type="submit"
                  className="w-full py-3 px-4 bg-pbl-green-main hover:bg-pbl-green-dark text-white rounded-xl font-bold text-sm transition-all duration-200 cursor-pointer shadow-md shadow-pbl-green-main/15 flex justify-center items-center gap-2"
                >
                  {loginLoading ? (
                    <RefreshCw className="w-4 h-4 animate-spin" />
                  ) : (
                    <>
                      Verify and Enter <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </motion.button>
              </form>
            </div>

            {/* Quick credentials helper for testability */}
            <div className="text-center mt-6">
              <span className="text-xs text-pbl-sand-dark/70 font-semibold">
                Test Credentials: <code className="bg-pbl-sand-main/30 px-1.5 py-0.5 rounded text-pbl-green-dark">admin@sthiti.edu</code> / <code className="bg-pbl-sand-main/30 px-1.5 py-0.5 rounded text-pbl-green-dark">admin123</code>
              </span>
            </div>
          </motion.div>
        </div>
      ) : (
        /* DASHBOARD VIEW */
        <div className="flex min-h-screen relative overflow-x-hidden">
          {/* Custom Super Admin Sidebar (Fixed left, width 80px / w-20) */}
          <aside className="fixed inset-y-0 left-0 z-30 w-20 flex flex-col h-screen bg-pbl-sand-bg items-center py-4 justify-between border-r border-pbl-sand-border">
            {/* Logo Spacer */}
            <div className="h-16 flex items-center justify-center">
              <div className="w-10 h-10 rounded-xl bg-pbl-green-main flex items-center justify-center shadow-md">
                <Shield className="w-5.5 h-5.5 text-white" />
              </div>
            </div>

            {/* Nav */}
            <nav className="flex-1 flex flex-col items-center pt-8 space-y-5 w-full">
              <div className="relative group flex items-center justify-center w-full">
                <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-pbl-green-main text-white shadow-md shadow-pbl-green-main/30 border-l-2 border-pbl-green-medium">
                  <UserPlus className="w-5.5 h-5.5" />
                </div>
                <div className="absolute left-20 bg-pbl-green-dark border border-pbl-green-main/30 text-white text-xs font-bold px-3 py-1.5 rounded-lg shadow-xl opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-250 pointer-events-none whitespace-nowrap z-50">
                  Deans & Invites
                </div>
              </div>
            </nav>

            {/* Logout Action at the Bottom */}
            <div className="pb-4">
              <button
                onClick={handleLogout}
                className="w-11 h-11 rounded-full bg-pbl-danger-bg hover:bg-pbl-danger-main/15 text-pbl-danger-main flex items-center justify-center border border-pbl-sand-border shadow-sm transition-all duration-250 cursor-pointer active:scale-95 animate-none"
                title="Log Out from Portal"
              >
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          </aside>

          {/* Custom Super Admin Header (Fixed top, h-16, shifted left by ml-20) */}
          <header className="fixed top-0 left-0 right-0 z-40 h-16 ml-20 bg-pbl-sand-bg border-b border-pbl-sand-border/70 px-6 flex items-center justify-between">
            <div className="flex flex-col justify-center">
              <h1 className="text-lg font-black tracking-tight leading-tight text-pbl-green-dark">
                Super Admin Dashboard
              </h1>
              <span className="text-xs font-semibold uppercase tracking-wider text-pbl-sand-dark">
                Dean Invitation & Access Center
              </span>
            </div>

            <div className="flex items-center space-x-4">
              {/* Active session label */}
              <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 bg-white border border-pbl-sand-border text-[11px] font-extrabold uppercase tracking-wider rounded-xl text-pbl-green-main">
                <span className="w-1.5 h-1.5 bg-pbl-green-medium rounded-full animate-ping" /> System Live
              </span>

              {/* Divider */}
              <div className="h-6 w-px bg-pbl-sand-border/40" />

              {/* Identity Panel */}
              <div className="flex items-center gap-2">
                <div className="w-9 h-9 rounded-full bg-pbl-green-dark border border-pbl-green-main/30 flex items-center justify-center font-bold text-xs text-white">
                  SA
                </div>
                <div className="hidden md:block text-left">
                  <p className="text-xs font-black text-pbl-green-dark leading-tight">Super Administrator</p>
                  <p className="text-[9px] font-bold text-pbl-sand-dark">admin@sthiti.edu</p>
                </div>
              </div>
            </div>
          </header>

          {/* Main Dashboard Area */}
          <div className="flex-grow min-w-0 min-h-screen w-full pt-16 ml-20 bg-[#FAF7F5]">
            <main className="p-6 max-w-[1600px] mx-auto space-y-6">
              
              {/* Overview Analytics Counters */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  { label: "Total Invitations", count: totalInvites, desc: "Invites issued to potential Deans", color: "border-pbl-sand-border/45" },
                  { label: "Pending Activation", count: pendingCount, desc: "Dean logins awaiting registration", color: "border-pbl-green-medium/20 text-pbl-green-medium" },
                  { label: "Accepted Profiles", count: acceptedCount, desc: "Deans active in the program panel", color: "border-pbl-green-main/20 text-pbl-green-main" },
                ].map((stat, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="bg-white border p-5 rounded-2xl shadow-sm flex flex-col justify-between"
                  >
                    <div>
                      <span className="text-xs font-bold text-pbl-sand-dark uppercase tracking-wider block">
                        {stat.label}
                      </span>
                      <span className="text-3xl font-extrabold mt-1 block">{stat.count}</span>
                    </div>
                    <p className="text-xs text-pbl-sand-dark font-medium mt-3 border-t border-pbl-sand-border/20 pt-2">
                      {stat.desc}
                    </p>
                  </motion.div>
                ))}
              </div>

              {/* Action and Table Layout Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                
                {/* Send Invite Form - Left Side */}
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 }}
                  className="bg-white border border-pbl-sand-border/40 rounded-2xl p-6 shadow-sm lg:col-span-4 space-y-5"
                >
                  <div>
                    <h3 className="text-sm font-bold text-pbl-green-dark uppercase tracking-wider">
                      Invite Dean
                    </h3>
                    <p className="text-xs text-pbl-sand-dark font-semibold mt-0.5">
                      Issue secure panel invitation to a department/school Dean
                    </p>
                  </div>

                  <form onSubmit={handleSendInvite} className="space-y-4">
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-pbl-sand-dark uppercase tracking-wider block">
                        Full Name
                      </label>
                      <input
                        type="text"
                        value={inviteName}
                        onChange={(e) => setInviteName(e.target.value)}
                        placeholder="Dr. Samantha Jones"
                        className="w-full px-3.5 py-2.5 bg-pbl-sand-bg/40 border border-pbl-sand-border rounded-xl text-sm font-semibold text-pbl-green-dark placeholder-pbl-sand-dark/40 focus:outline-none focus:ring-1 focus:ring-pbl-green-main focus:bg-white transition-all"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-bold text-pbl-sand-dark uppercase tracking-wider block">
                        Email Address
                      </label>
                      <input
                        type="text"
                        value={inviteEmail}
                        onChange={(e) => setInviteEmail(e.target.value)}
                        placeholder="s.jones@sthiti.edu"
                        className="w-full px-3.5 py-2.5 bg-pbl-sand-bg/40 border border-pbl-sand-border rounded-xl text-sm font-semibold text-pbl-green-dark placeholder-pbl-sand-dark/40 focus:outline-none focus:ring-1 focus:ring-pbl-green-main focus:bg-white transition-all"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-bold text-pbl-sand-dark uppercase tracking-wider block">
                        Academic Department
                      </label>
                      <select
                        value={inviteDept}
                        onChange={(e) => setInviteDept(e.target.value)}
                        className="w-full px-3.5 py-2.5 bg-pbl-sand-bg/40 border border-pbl-sand-border rounded-xl text-sm font-semibold text-pbl-green-dark focus:outline-none focus:ring-1 focus:ring-pbl-green-main focus:bg-white transition-all cursor-pointer"
                      >
                        <option value="Computer Science & Engineering">Computer Science & Engineering</option>
                        <option value="Information Technology">Information Technology</option>
                        <option value="Electronics & Communication Engineering">Electronics & Communication</option>
                        <option value="Mechanical Engineering">Mechanical Engineering</option>
                        <option value="Electrical Engineering">Electrical Engineering</option>
                        <option value="Civil Engineering">Civil Engineering</option>
                      </select>
                    </div>

                    {formError && (
                      <div className="p-3 bg-pbl-danger-bg border border-pbl-danger-main/20 rounded-xl text-xs font-bold text-pbl-danger-main flex items-center gap-2">
                        <AlertTriangle className="w-4 h-4 flex-shrink-0" />
                        <span>{formError}</span>
                      </div>
                    )}

                    <motion.button
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.99 }}
                      type="submit"
                      disabled={sendingInvite}
                      className="w-full py-2.5 px-4 bg-pbl-green-main hover:bg-pbl-green-dark text-white rounded-xl font-bold text-sm transition-all duration-200 cursor-pointer shadow-sm flex items-center justify-center gap-2"
                    >
                      {sendingInvite ? (
                        <RefreshCw className="w-4 h-4 animate-spin" />
                      ) : (
                        <>
                          <Send className="w-4 h-4" /> Send Invitation
                        </>
                      )}
                    </motion.button>
                  </form>
                </motion.div>

                {/* Invitations Ledger - Right Side */}
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="bg-white border border-pbl-sand-border/40 rounded-2xl p-6 shadow-sm lg:col-span-8 space-y-5"
                >
                  {/* Ledger Header & Search */}
                  <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3 pb-3 border-b border-pbl-sand-border/30">
                    <div>
                      <h3 className="text-sm font-bold text-pbl-green-dark uppercase tracking-wider">
                        Invitation Registry
                      </h3>
                      <p className="text-xs text-pbl-sand-dark font-semibold mt-0.5">
                        Track, resend, or revoke active Dean permissions
                      </p>
                    </div>

                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-pbl-sand-dark/60">
                        <Search className="w-4 h-4" />
                      </span>
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search invites..."
                        className="pl-9 pr-4 py-2 w-full sm:w-56 bg-pbl-sand-bg/40 border border-pbl-sand-border rounded-xl text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-pbl-green-main transition-all"
                      />
                    </div>
                  </div>

                  {/* Filter Tabs */}
                  <div className="flex gap-1.5 flex-wrap">
                    {(["ALL", "PENDING", "ACCEPTED", "REVOKED"] as const).map((tab) => (
                      <button
                        key={tab}
                        onClick={() => setStatusFilter(tab)}
                        className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                          statusFilter === tab
                            ? "bg-pbl-green-main text-white shadow-sm"
                            : "bg-pbl-sand-bg/40 border border-pbl-sand-border/50 text-pbl-sand-dark hover:bg-pbl-green-light"
                        }`}
                      >
                        {tab}
                      </button>
                    ))}
                  </div>

                  {/* Registry Table */}
                  <div className="overflow-x-auto min-h-[250px]">
                    <table className="w-full text-left text-sm font-semibold text-pbl-green-dark border-collapse">
                      <thead>
                        <tr className="border-b border-pbl-sand-border/30 text-xs text-pbl-sand-dark uppercase tracking-wider font-bold">
                          <th className="py-3 font-bold">Dean Candidate</th>
                          <th className="py-3 font-bold">Department</th>
                          <th className="py-3 font-bold text-center">Invited Date</th>
                          <th className="py-3 font-bold text-center">Status</th>
                          <th className="py-3 font-bold text-right pr-2">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-pbl-sand-border/10">
                        <AnimatePresence initial={false}>
                          {filteredInvites.length > 0 ? (
                            filteredInvites.map((inv) => (
                              <motion.tr
                                key={inv.id}
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: "auto" }}
                                exit={{ opacity: 0, height: 0 }}
                                className="hover:bg-pbl-green-light/20 transition-colors"
                              >
                                <td className="py-3">
                                  <div className="flex items-center space-x-2.5">
                                    <div className="w-8 h-8 rounded-full bg-pbl-green-light border border-pbl-sand-border/30 flex items-center justify-center font-black text-xs text-pbl-green-dark">
                                      {inv.name.split(" ").map(n => n[0]).join("")}
                                    </div>
                                    <div>
                                      <div className="font-extrabold text-sm">{inv.name}</div>
                                      <div className="text-[10px] text-pbl-sand-dark">{inv.email}</div>
                                    </div>
                                  </div>
                                </td>
                                <td className="py-3 text-xs font-bold text-pbl-sand-dark max-w-[150px] truncate">
                                  {inv.department}
                                </td>
                                <td className="py-3 text-center text-xs text-pbl-sand-dark font-bold">
                                  {inv.sentDate}
                                </td>
                                <td className="py-3 text-center">
                                  <span
                                    className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-extrabold border ${
                                      inv.status === "ACCEPTED"
                                        ? "bg-pbl-green-light text-pbl-green-dark border-pbl-green-medium/25"
                                        : inv.status === "PENDING"
                                        ? "bg-[#FDF6E9] text-pbl-green-medium border-pbl-green-medium/25"
                                        : "bg-pbl-danger-bg text-pbl-danger-main border-pbl-danger-main/20"
                                    }`}
                                  >
                                    {inv.status}
                                  </span>
                                </td>
                                <td className="py-3 text-right pr-2">
                                  <div className="flex justify-end gap-2">
                                    {inv.status !== "ACCEPTED" && (
                                      <button
                                        onClick={() => handleResend(inv.id, inv.email)}
                                        disabled={actionLoading[inv.id] !== null}
                                        className="p-1.5 bg-pbl-sand-bg border border-pbl-sand-border rounded-lg text-pbl-green-medium hover:bg-pbl-green-light transition-all cursor-pointer hover:shadow-sm"
                                        title="Resend Invite Email"
                                      >
                                        {actionLoading[inv.id] === "resend" ? (
                                          <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                                        ) : (
                                          <RefreshCw className="w-3.5 h-3.5" />
                                        )}
                                      </button>
                                    )}
                                    {inv.status !== "REVOKED" && (
                                      <button
                                        onClick={() => handleRevoke(inv.id, inv.name)}
                                        disabled={actionLoading[inv.id] !== null}
                                        className="p-1.5 bg-pbl-danger-bg border border-pbl-danger-main/10 rounded-lg text-pbl-danger-main hover:bg-pbl-danger-main/10 hover:border-pbl-danger-main/20 transition-all cursor-pointer hover:shadow-sm"
                                        title="Revoke Permission"
                                      >
                                        {actionLoading[inv.id] === "revoke" ? (
                                          <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                                        ) : (
                                          <UserX className="w-3.5 h-3.5" />
                                        )}
                                      </button>
                                    )}
                                  </div>
                                </td>
                              </motion.tr>
                            ))
                          ) : (
                            <tr>
                              <td colSpan={5} className="py-8 text-center text-xs text-pbl-sand-dark font-bold">
                                No invitations found matching the query.
                              </td>
                            </tr>
                          )}
                        </AnimatePresence>
                      </tbody>
                    </table>
                  </div>
                </motion.div>

              </div>
            </main>
          </div>
        </div>
      )}
    </div>
  );
};

export default SuperAdminDashboard;
