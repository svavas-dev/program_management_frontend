// @/pages/Dashboard/overviewDashboard.tsx

import React, { useState, useMemo } from "react";
import { motion } from "framer-motion";
import {
  Award,
  Users,
  Briefcase,
  Lightbulb,
  Building,
  ChevronRight,
  RefreshCw,
  FileText,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { routes } from "@/config/routes";
import PageTransition from "@/components/Layout/pageTransition";

// Dummy datasets with Specialization and Technology tags
const PROJECTS_DB = [
  { id: "proj-101", name: "Solar Powered Grid Optimizer", spec: "AI/ML", tech: "IoT", term: "2026-2027", students: 4, completion: 95, status: "COMPLETED", sponsor: "Tata Power", year: "4th Year" },
  { id: "proj-102", name: "Autonomous Campus Delivery Bot", spec: "Software Eng", tech: "Python", term: "2026-2027", students: 5, completion: 75, status: "ACTIVE", sponsor: "Agritech Ltd.", year: "3rd Year" },
  { id: "proj-103", name: "E-Commerce Blockchain Ledger", spec: "Blockchain", tech: "Blockchain", term: "2026-2027", students: 4, completion: 30, status: "ACTIVE", sponsor: "Self-Sponsored", year: "2nd Year" },
  { id: "proj-104", name: "Student Resource Allocator", spec: "Data Science", tech: "Web App", term: "2025-2026", students: 3, completion: 100, status: "COMPLETED", sponsor: "Municipal Corp.", year: "4th Year" },
  { id: "proj-105", name: "Deep Learning Medical Imaging Bot", spec: "AI/ML", tech: "Deep Learning", term: "2026-2027", students: 4, completion: 85, status: "ACTIVE", sponsor: "MedTech India", year: "3rd Year" },
  { id: "proj-106", name: "Secure Multi-Auth Gateway", spec: "Software Eng", tech: "Python", term: "2026-2027", students: 4, completion: 60, status: "ACTIVE", sponsor: "Self-Sponsored", year: "3rd Year" },
  { id: "proj-107", name: "IoT Smart Home Grid", spec: "Software Eng", tech: "IoT", term: "2026-2027", students: 3, completion: 45, status: "ACTIVE", sponsor: "Eco-Labs", year: "2nd Year" },
  { id: "proj-108", name: "Smart Traffic Flow Controller", spec: "Data Science", tech: "Python", term: "2025-2026", students: 4, completion: 100, status: "COMPLETED", sponsor: "SmartCity Init", year: "4th Year" },
];

const MENTORS_DB = [
  { id: "fac-201", name: "Dr. Amit Sharma", spec: "AI/ML", expertise: "Cloud Computing", hours: 42, certified: true, rating: 4.8 },
  { id: "fac-204", name: "Dr. Rajesh Gupta", spec: "Software Eng", expertise: "Embedded Systems", hours: 15, certified: false, rating: 4.1 },
  { id: "fac-205", name: "Dr. Priya Patel", spec: "Blockchain", expertise: "Cybersecurity", hours: 28, certified: true, rating: 4.3 },
  { id: "fac-206", name: "Prof. Sandeep Verma", spec: "Data Science", expertise: "Pedagogy", hours: 34, certified: true, rating: 4.7 },
];

const PATENTS_DB = [
  { id: "pat-01", title: "Decentralized Microgrid Balancing Algorithm", spec: "Blockchain", date: "Oct 2026", status: "Published", team: "Solar Grid Optimizer" },
  { id: "pat-02", title: "Automated Mechanical Weed Recognition System", spec: "AI/ML", date: "Dec 2026", status: "Filed", team: "Smart Farm Harvester" },
  { id: "pat-03", title: "Low-Cost Multi-Stage Watershed Filtration Layout", spec: "Data Science", date: "Aug 2025", status: "Granted", team: "Watershed Filtration" },
];

const PAPERS_DB = [
  { id: "pap-01", title: "Blockchain Solutions for Smart Microgrids", journal: "IEEE Transactions on Smart Grid", spec: "Blockchain", year: "2026" },
  { id: "pap-02", title: "ML models in weed control automation", journal: "Agritech Journal", spec: "AI/ML", year: "2026" },
  { id: "pap-03", title: "Algal biomass conversion into biodegradable polymers", journal: "IT Review", spec: "Data Science", year: "2026" },
  { id: "pap-04", title: "Deep Neural Networks for Pulmonary Lesion Screening", journal: "Journal of Medical Imaging", spec: "AI/ML", year: "2026" },
];

export const OverviewDashboard: React.FC = () => {
  const navigate = useNavigate();
  const [selectedTerm, setSelectedTerm] = useState("2026-2027");
  const [refreshing, setRefreshing] = useState(false);

  const handleRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1200);
  };

  const filteredProjects = useMemo(() => {
    return PROJECTS_DB.filter((p) => p.term === selectedTerm);
  }, [selectedTerm]);

  const stats = useMemo(() => {
    return {
      projects: filteredProjects.length,
      students: filteredProjects.reduce((sum, p) => sum + p.students, 0),
      mentors: MENTORS_DB.length,
      patents: PATENTS_DB.length,
      papers: PAPERS_DB.length,
      sponsors: filteredProjects.filter((p) => p.sponsor !== "Self-Sponsored").length,
    };
  }, [filteredProjects]);

  const handleCounterClick = (key: string) => {
    switch (key) {
      case "projects":
        navigate(routes.projects);
        break;
      case "students":
        navigate(routes.students);
        break;
      case "mentors":
        navigate(routes.faculty);
        break;
      case "patents":
        navigate(`${routes.achievements}?type=PATENT`);
        break;
      case "papers":
        navigate(`${routes.achievements}?type=PUBLICATION`);
        break;
      case "sponsors":
        navigate(`${routes.projects}?sponsor=external`);
        break;
      default:
        break;
    }
  };

  return (
    <PageTransition>
      <div className="space-y-6 text-pbl-green-dark">
        
        {/* Top Control Bar (NO page title/description row, moved directly to the top) */}
        <div className="bg-white border border-pbl-sand-border/40 p-4 rounded-2xl shadow-sm flex items-center justify-between">
          <span className="text-xs font-bold text-pbl-green-dark">Overview Metrics & Controls</span>
          <div className="flex items-center gap-3">
            <motion.button
              onClick={handleRefresh}
              className="p-2 bg-pbl-sand-bg/30 border border-pbl-sand-border/50 rounded-xl text-pbl-green-main hover:bg-pbl-green-light transition-colors cursor-pointer"
              animate={refreshing ? { rotate: 360 } : {}}
              transition={{ duration: 0.8, ease: "linear" }}
              title="Refresh Dashboard Data"
            >
              <RefreshCw className="w-4 h-4" />
            </motion.button>
            <div className="flex items-center space-x-2">
              <span className="text-[10px] font-bold text-pbl-sand-dark uppercase tracking-wider">Academic Year</span>
              <select
                value={selectedTerm}
                onChange={(e) => setSelectedTerm(e.target.value)}
                className="bg-pbl-sand-bg/40 border border-pbl-sand-border text-pbl-green-dark text-xs font-semibold px-3 py-1.5 rounded-lg focus:outline-none focus:ring-1 focus:ring-pbl-green-main"
              >
                <option value="2026-2027">2026-2027</option>
                <option value="2025-2026">2025-2026</option>
              </select>
            </div>
          </div>
        </div>

        {/* Dynamic Metric Counter Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {[
            { key: "projects", label: "Active Projects", val: stats.projects, icon: <Briefcase className="w-5 h-5" /> },
            { key: "students", label: "Student Members", val: stats.students, icon: <Users className="w-5 h-5" /> },
            { key: "mentors", label: "Faculty Mentors", val: stats.mentors, icon: <Award className="w-5 h-5" /> },
            { key: "patents", label: "Patents Filed", val: stats.patents, icon: <Lightbulb className="w-5 h-5" /> },
            { key: "papers", label: "Research Papers", val: stats.papers, icon: <FileText className="w-5 h-5" /> },
            { key: "sponsors", label: "Industry Partners", val: stats.sponsors, icon: <Building className="w-5 h-5" /> },
          ].map((c) => {
            return (
              <motion.div
                key={c.key}
                onClick={() => handleCounterClick(c.key)}
                className="bg-white border border-pbl-sand-border/40 p-4 rounded-2xl shadow-sm hover:shadow-md hover:border-pbl-green-main/30 transition-all duration-200 cursor-pointer flex flex-col justify-between select-none"
                whileHover={{ y: -2 }}
              >
                <div className="flex justify-between items-start">
                  <span className="text-[10px] font-bold text-pbl-sand-dark uppercase tracking-wider leading-tight">
                    {c.label}
                  </span>
                  <div className="text-pbl-green-main bg-pbl-green-light p-1.5 rounded-lg">
                    {c.icon}
                  </div>
                </div>
                <div className="mt-4 flex items-end justify-between">
                  <p className="text-2xl font-extrabold text-pbl-green-dark">
                    {c.val}
                  </p>
                  <span className="text-[9px] text-pbl-green-main font-bold">
                    View &rarr;
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Specialization Segregation Widget (NO Department Wise charts) */}
        <div className="grid grid-cols-1 gap-6">
          <motion.div
            className="bg-white border border-pbl-sand-border/40 rounded-2xl p-5 shadow-sm space-y-4"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div>
              <h3 className="text-xs font-bold text-pbl-green-dark uppercase tracking-wider">Specialization Segregation</h3>
              <p className="text-[10px] text-pbl-sand-dark font-semibold mt-0.5">Project distributions and student alignments across key focus areas</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
              {[
                { name: "AI / Machine Learning", count: PROJECTS_DB.filter(p => p.spec === "AI/ML").length, students: PROJECTS_DB.filter(p => p.spec === "AI/ML").reduce((sum, p) => sum + p.students, 0) },
                { name: "Software Engineering", count: PROJECTS_DB.filter(p => p.spec === "Software Eng").length, students: PROJECTS_DB.filter(p => p.spec === "Software Eng").reduce((sum, p) => sum + p.students, 0) },
                { name: "Blockchain Ledger", count: PROJECTS_DB.filter(p => p.spec === "Blockchain").length, students: PROJECTS_DB.filter(p => p.spec === "Blockchain").reduce((sum, p) => sum + p.students, 0) },
                { name: "Data Science", count: PROJECTS_DB.filter(p => p.spec === "Data Science").length, students: PROJECTS_DB.filter(p => p.spec === "Data Science").reduce((sum, p) => sum + p.students, 0) },
              ].map((spec, i) => (
                <div key={i} className="p-4 bg-pbl-sand-bg/25 rounded-xl border border-pbl-sand-light/40 space-y-2">
                  <span className="text-[10px] font-extrabold text-pbl-green-main uppercase">{spec.name}</span>
                  <div className="flex justify-between items-baseline mt-1">
                    <span className="text-base font-extrabold text-pbl-green-dark">{spec.count} Projects</span>
                    <span className="text-[11px] text-pbl-sand-dark font-semibold">{spec.students} Students</span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Bottom Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Outcomes Link Section */}
          <motion.div
            className="bg-white border border-pbl-sand-border/40 rounded-2xl p-5 shadow-sm lg:col-span-2 space-y-4 cursor-pointer hover:border-pbl-green-main/30 group transition-all"
            onClick={() => navigate(routes.outcomes)}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <div className="flex items-center justify-between border-b border-pbl-sand-light/50 pb-3">
              <div>
                <h3 className="text-xs font-bold text-pbl-green-dark uppercase tracking-wider group-hover:text-pbl-green-main transition-colors">
                  Student Outcomes
                </h3>
                <p className="text-[10px] text-pbl-sand-dark font-semibold mt-0.5">
                  Click to explore score details and performance analytics.
                </p>
              </div>
              <ChevronRight className="w-5 h-5 text-pbl-sand-dark group-hover:text-pbl-green-main transition-all group-hover:translate-x-1" />
            </div>

            <div className="space-y-3.5 py-1">
              {[
                { label: "Critical Thinking & Analysis", val: 88, color: "bg-pbl-green-main" },
                { label: "Design & Problem Solving", val: 84, color: "bg-pbl-green-main" },
                { label: "Professional Communication", val: 82, color: "bg-pbl-green-medium" },
                { label: "Teamwork & Collaboration", val: 91, color: "bg-pbl-green-main" },
              ].map((comp, i) => (
                <div key={i} className="space-y-1">
                  <div className="flex justify-between text-xs font-bold text-pbl-green-dark">
                    <span>{comp.label}</span>
                    <span>{comp.val}%</span>
                  </div>
                  <div className="w-full bg-pbl-sand-bg rounded-full h-3 overflow-hidden p-0.5 border border-pbl-sand-light">
                    <motion.div
                      className={`${comp.color} h-full rounded-full`}
                      initial={{ width: 0 }}
                      animate={{ width: `${comp.val}%` }}
                      transition={{ type: "spring", stiffness: 80, damping: 18, delay: i * 0.1 + 0.4 }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Recent Activity Log */}
          <motion.div
            className="bg-white border border-pbl-sand-border/40 rounded-2xl p-5 shadow-sm space-y-4 cursor-pointer hover:border-pbl-green-main/30 group transition-all"
            onClick={() => navigate(routes.notifications)}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <div className="flex items-center justify-between border-b border-pbl-sand-light/50 pb-3">
              <div>
                <h3 className="text-xs font-bold text-pbl-green-dark uppercase tracking-wider group-hover:text-pbl-green-main transition-colors">
                  Recent Program Activity
                </h3>
                <p className="text-[10px] text-pbl-sand-dark font-semibold mt-0.5">Click to view notifications center.</p>
              </div>
              <ChevronRight className="w-5 h-5 text-pbl-sand-dark group-hover:text-pbl-green-main transition-all group-hover:translate-x-1" />
            </div>

            <div className="space-y-3">
              {[
                { title: "Project Plan Onboarded", desc: "CSE Dept - Delivery Bot", status: "NEW", color: "text-[#FA9D5A] bg-[#FA9D5A]/10 border border-[#FA9D5A]/20" },
                { title: "Faculty Hours Logged", desc: "Dr. Amit Sharma logged 12 hours", status: "SUCCESS", color: "text-pbl-success-main bg-pbl-success-bg border border-pbl-success-main/20" },
                { title: "Term Audit Notice", desc: "Upcoming evaluation scheduled", status: "NOTICE", color: "text-[#D99B82] bg-[#D99B82]/10 border border-[#D99B82]/20" },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="p-3 border border-pbl-sand-light/40 rounded-xl bg-pbl-sand-bg/10 hover:bg-pbl-sand-bg/25 transition-colors space-y-1.5 text-xs"
                >
                  <div className="flex justify-between items-start">
                    <h4 className="font-bold text-pbl-green-dark leading-tight">{item.title}</h4>
                    <span className={`text-[8px] font-extrabold px-1.5 py-0.5 rounded ${item.color}`}>{item.status}</span>
                  </div>
                  <p className="text-[10px] text-pbl-sand-dark font-medium">{item.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

      </div>
    </PageTransition>
  );
};

export default OverviewDashboard;
