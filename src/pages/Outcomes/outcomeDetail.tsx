// @/pages/Outcomes/outcomeDetail.tsx

import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { routes } from "@/config/routes";
import {
  ArrowLeft,
  Target,
  Award,
  BookOpen,
  Layers,
  CheckCircle,
  TrendingUp,
  AlertTriangle,
  FolderOpen,
} from "lucide-react";
import PageTransition from "@/components/Layout/pageTransition";

interface SubSkill {
  name: string;
  cseScore: number;
  itScore: number;
}

interface CaseStudy {
  title: string;
  dept: string;
  score: number;
  description: string;
  feedback: string;
}

interface CompetencyDetailData {
  id: string;
  name: string;
  score: number;
  target: number;
  trend: string;
  icon: React.ReactNode;
  description: string;
  rationale: string;
  attainmentRanges: { range: string; studentsCount: number; percentage: number }[];
  subSkills: SubSkill[];
  caseStudies: CaseStudy[];
  remediations: string[];
}

const COMPETENCY_DETAILS: Record<string, CompetencyDetailData> = {
  "critical-thinking": {
    id: "critical-thinking",
    name: "Critical Thinking & Analysis",
    score: 88,
    target: 80,
    trend: "+3.1%",
    icon: <Target className="w-5 h-5" />,
    description: "Evaluates the capability to synthesize complex information, challenge project assumptions, and construct structured literature reviews.",
    rationale: "This outcomes metric evaluates whether students can systematically analyze problem parameters rather than jumping straight into build phases. It measures literature verification quality, risk analysis, and evaluation of alternate designs.",
    attainmentRanges: [
      { range: "90-100% Range", studentsCount: 32, percentage: 48 },
      { range: "80-90% Range", studentsCount: 28, percentage: 42 },
      { range: "70-80% Range", studentsCount: 5, percentage: 8 },
      { range: "<70% Range", studentsCount: 1, percentage: 2 },
    ],
    subSkills: [
      { name: "Literature Review Integration", cseScore: 92, itScore: 88 },
      { name: "Alternative Assessment Logic", cseScore: 90, itScore: 86 },
      { name: "Risk Identification", cseScore: 88, itScore: 84 },
    ],
    caseStudies: [
      {
        title: "Decentralized Microgrid Balancing Algorithm",
        dept: "CSE",
        score: 95,
        description: "Prototype blockchain nodes balancing system. The team completed a 15-page comparative research study before selecting their consensus mechanism.",
        feedback: "Exceptional analysis of node latency under heavy load constraints. Exemplifies structured critical thinking.",
      },
      {
        title: "Deep Learning Medical Imaging Bot",
        dept: "IT",
        score: 91,
        description: "A scanning application matching pulmonary lesions against public databases.",
        feedback: "Outstanding verification of neural network risk factor. The model proved highly resilient.",
      },
    ],
    remediations: [
      "Introduce 2-hour writing workshops on research methodology in the early terms.",
      "Incorporate mandatory pre-charter layout proposal reviews by the department heads.",
    ],
  },
  "design-problem-solving": {
    id: "design-problem-solving",
    name: "Design & Problem Solving",
    score: 84,
    target: 80,
    trend: "+2.6%",
    icon: <Layers className="w-5 h-5" />,
    description: "Measures engineering layout design capabilities, structured ideation processes, and experimental prototype test validations.",
    rationale: "This outcomes metric measures students' capacity to construct structured engineering layouts, map design dependencies, and iteratively test prototype features to resolve target bugs.",
    attainmentRanges: [
      { range: "90-100% Range", studentsCount: 24, percentage: 36 },
      { range: "80-90% Range", studentsCount: 32, percentage: 48 },
      { range: "70-80% Range", studentsCount: 8, percentage: 12 },
      { range: "<70% Range", studentsCount: 2, percentage: 4 },
    ],
    subSkills: [
      { name: "System Interface Design", cseScore: 88, itScore: 84 },
      { name: "Prototype Simulation", cseScore: 84, itScore: 80 },
      { name: "Iterative Testing Loops", cseScore: 86, itScore: 82 },
    ],
    caseStudies: [
      {
        title: "Autonomous Campus Delivery Bot",
        dept: "CSE",
        score: 92,
        description: "An automated harvester equipped with Computer Vision camera guidance.",
        feedback: "Excellent layout execution of chassis load distribution during turning sweeps. Prototype tested successfully in campus trial locations.",
      },
    ],
    remediations: [
      "Allocate auxiliary department funding for high-speed simulation software licenses.",
      "Increase collaboration with CAD lab assistants to check mechanical model tolerances early.",
    ],
  },
  "communication": {
    id: "communication",
    name: "Professional Communication",
    score: 82,
    target: 80,
    trend: "+1.8%",
    icon: <BookOpen className="w-5 h-5" />,
    description: "Covers project report technical documentation, oral presentation clarity, and slides visual layout delivery standards.",
    rationale: "Verifies technical documentation consistency, slide formatting standards, and oral presentation delivery clarity before review panels.",
    attainmentRanges: [
      { range: "90-100% Range", studentsCount: 18, percentage: 27 },
      { range: "80-90% Range", studentsCount: 38, percentage: 57 },
      { range: "70-80% Range", studentsCount: 8, percentage: 12 },
      { range: "<70% Range", studentsCount: 2, percentage: 4 },
    ],
    subSkills: [
      { name: "Technical Document Layout", cseScore: 85, itScore: 82 },
      { name: "Slide Design Hierarchy", cseScore: 80, itScore: 78 },
      { name: "Public Presentation Delivery", cseScore: 82, itScore: 80 },
    ],
    caseStudies: [
      {
        title: "IoT Smart Home Grid",
        dept: "IT",
        score: 89,
        description: "A scanning application matching pulmonary lesions against public dataset databases.",
        feedback: "The team produced a comprehensive 50-page technical paper ready for publication. Presentation delivery was professional.",
      },
    ],
    remediations: [
      "Organize mock evaluation panels to boost students public speaking confidence.",
      "Establish standardized presentation templates to ensure consistent visual layouts across branches.",
    ],
  },
  "teamwork": {
    id: "teamwork",
    name: "Teamwork & Collaboration",
    score: 91,
    target: 80,
    trend: "+4.2%",
    icon: <Award className="w-5 h-5" />,
    description: "Assesses conflict management resolution protocols, balanced project task delegation, and peer evaluation declaration standards.",
    rationale: "Assesses how student teams organize sub-tasks, resolve interpersonal disputes, and evaluate peer contributions throughout the term.",
    attainmentRanges: [
      { range: "90-100% Range", studentsCount: 35, percentage: 53 },
      { range: "80-90% Range", studentsCount: 25, percentage: 38 },
      { range: "70-80% Range", studentsCount: 5, percentage: 7 },
      { range: "<70% Range", studentsCount: 1, percentage: 2 },
    ],
    subSkills: [
      { name: "Task Management Systems", cseScore: 94, itScore: 90 },
      { name: "Conflict Resolution Metrics", cseScore: 90, itScore: 88 },
      { name: "Peer Assessment Integrity", cseScore: 92, itScore: 89 },
    ],
    caseStudies: [
      {
        title: "E-Commerce Blockchain Ledger",
        dept: "CSE",
        score: 93,
        description: "Decentralized database for customer cart ledger logs.",
        feedback: "The team logged daily task updates and completed peer evaluation surveys with zero internal management overhead.",
      },
    ],
    remediations: [
      "Incorporate teamwork peer feedback tools midway through the term to address friction early.",
      "Provide team lead training templates to student group organizers.",
    ],
  },
  "ethics": {
    id: "ethics",
    name: "Ethics & Professionalism",
    score: 80,
    target: 80,
    trend: "+0.5%",
    icon: <CheckCircle className="w-5 h-5" />,
    description: "Evaluates citation integrity compliance, environmental social responsibilities, and team code of conduct declarations.",
    rationale: "Assesses academic integrity (plagiarism prevention), societal impacts of design, and ethical codes of engineering conduct.",
    attainmentRanges: [
      { range: "90-100% Range", studentsCount: 20, percentage: 30 },
      { range: "80-90% Range", studentsCount: 35, percentage: 53 },
      { range: "70-80% Range", studentsCount: 9, percentage: 14 },
      { range: "<70% Range", studentsCount: 2, percentage: 3 },
    ],
    subSkills: [
      { name: "Plagiarism Avoidance", cseScore: 84, itScore: 80 },
      { name: "Environmental Impact Study", cseScore: 78, itScore: 76 },
      { name: "Code of Conduct Compliance", cseScore: 82, itScore: 80 },
    ],
    caseStudies: [
      {
        title: "Solar Powered Grid Optimizer",
        dept: "CSE",
        score: 88,
        description: "AI software allocating stored energy to peak sectors.",
        feedback: "Clear citations across all public models utilized. Solid assessment of system energy-saving profiles.",
      },
    ],
    remediations: [
      "Mandate plagiarism scanning software checks on all intermediate reports.",
      "Add ethical case studies to initial classroom design lectures.",
    ],
  },
  "innovation": {
    id: "innovation",
    name: "Innovation & Creativity",
    score: 76,
    target: 80,
    trend: "-1.2%",
    icon: <TrendingUp className="w-5 h-5" />,
    description: "Monitors out-of-box system designs, design novelty indices, and customer validation proposition studies.",
    rationale: "Tracks creative problem framing, patent potentials, and business value propositions of prototypes.",
    attainmentRanges: [
      { range: "90-100% Range", studentsCount: 10, percentage: 15 },
      { range: "80-90% Range", studentsCount: 25, percentage: 38 },
      { range: "70-80% Range", studentsCount: 23, percentage: 35 },
      { range: "<70% Range", studentsCount: 8, percentage: 12 },
    ],
    subSkills: [
      { name: "Novel Design Frameworks", cseScore: 80, itScore: 78 },
      { name: "Patent Potential Audits", cseScore: 74, itScore: 72 },
      { name: "Market Value Propositions", cseScore: 76, itScore: 74 },
    ],
    caseStudies: [
      {
        title: "Student Resource Allocator",
        dept: "IT",
        score: 84,
        description: "Automated campus asset allocators using dynamic scheduling graphs.",
        feedback: "Inventive resource allocation assembly layout. Highly promising field testing results.",
      },
    ],
    remediations: [
      "Host intellectual property (IP) filing guidance workshops for students during design terms.",
      "Partner with industry incubators to validate student project commercial potentials.",
    ],
  },
};

export const OutcomeDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const comp = COMPETENCY_DETAILS[id || "critical-thinking"] || COMPETENCY_DETAILS["critical-thinking"];

  const [activeTab, setActiveTab] = useState<"scores" | "best" | "improvement">("scores");

  return (
    <PageTransition>
      <div className="space-y-6">
        
        {/* Top Control Bar with BACK button and title embedded (NO standalone page title row) */}
        <div className="bg-white border border-pbl-sand-border/40 p-4 rounded-2xl shadow-sm flex items-center space-x-4">
          <Link to={routes.outcomes} className="p-2 bg-pbl-sand-bg/30 border border-pbl-sand-border/50 text-pbl-green-main hover:bg-pbl-green-light rounded-xl transition-colors cursor-pointer">
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <span className="text-[10px] font-bold text-pbl-sand-dark uppercase tracking-wider block">Outcome Detail</span>
            <h3 className="text-xs font-bold text-pbl-green-dark leading-tight">{comp.name}</h3>
          </div>
        </div>

        {/* Competency Overview Dashboard */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            
            {/* Description & context */}
            <div className="bg-white border border-pbl-sand-border/40 rounded-2xl p-6 shadow-sm space-y-4">
              <div className="flex items-center space-x-3">
                <div className="bg-pbl-green-light p-2.5 rounded-xl text-pbl-green-main">
                  {comp.icon}
                </div>
                <h4 className="text-sm font-extrabold text-pbl-green-dark leading-tight">{comp.name}</h4>
              </div>
              <p className="text-xs text-pbl-green-dark/90 font-bold leading-relaxed">{comp.description}</p>
              <p className="text-[11px] text-pbl-sand-dark leading-relaxed font-semibold bg-pbl-sand-bg/25 p-3 rounded-xl border border-pbl-sand-light/35">{comp.rationale}</p>
            </div>

            {/* Sub-tab selection menu using simple terms */}
            <div className="bg-white border border-pbl-sand-border/40 rounded-2xl p-6 shadow-sm space-y-5">
              <div className="flex border-b border-pbl-sand-light/75 pb-2 gap-5">
                {[
                  { id: "scores", label: "Student Scores" },
                  { id: "best", label: "Best Projects" },
                  { id: "improvement", label: "Improvement Plan" },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`text-xs font-bold pb-1.5 border-b-2 transition-all cursor-pointer ${
                      activeTab === tab.id
                        ? "border-pbl-green-main text-pbl-green-main font-black"
                        : "border-transparent text-pbl-sand-dark hover:text-pbl-green-dark"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Sub-tab Content display */}
              <div className="pt-2">
                
                {/* 1. Student Scores sub-tab */}
                {activeTab === "scores" && (
                  <div className="space-y-6">
                    
                    {/* Sub-skill engineering branches comparison: GRID MATRIX / HEATMAP (CSE and IT columns only) */}
                    <div className="space-y-4">
                      <h4 className="text-xs font-bold text-pbl-green-dark uppercase tracking-wider flex items-center">
                        <Layers className="w-4 h-4 mr-2 text-pbl-green-medium" /> Department Scores Matrix
                      </h4>
                      <div className="border border-pbl-sand-border/50 rounded-xl overflow-hidden bg-white text-[11px] font-semibold text-pbl-green-dark">
                        {/* Header */}
                        <div className="grid grid-cols-3 bg-pbl-sand-bg/40 border-b border-pbl-sand-border/50 p-2.5 text-center font-bold text-[9px] uppercase tracking-wider text-pbl-sand-dark">
                          <span className="text-left">Sub-Skill</span>
                          <span>CSE</span>
                          <span>IT</span>
                        </div>
                        {/* Rows */}
                        {comp.subSkills.map((sub, i) => (
                          <div key={i} className="grid grid-cols-3 border-b border-pbl-sand-light/35 p-2.5 text-center items-center">
                            <span className="text-left font-bold">{sub.name}</span>
                            {[sub.cseScore, sub.itScore].map((val, vi) => {
                              const cellBg = val >= 90 
                                ? "bg-pbl-green-main/20 text-pbl-green-dark border border-pbl-green-main/30" 
                                : val >= 80 
                                ? "bg-pbl-green-medium/15 text-pbl-green-dark" 
                                : "bg-pbl-warning-bg/40 text-pbl-warning-main";
                              return (
                                <div key={vi} className="flex justify-center">
                                  <span className={`px-2.5 py-1 rounded-lg font-extrabold w-12 text-center ${cellBg}`}>
                                    {val}%
                                  </span>
                                </div>
                              );
                            })}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Score distribution ranges represented as vertical columns */}
                    <div className="space-y-4">
                      <h4 className="text-xs font-bold text-pbl-green-dark uppercase tracking-wider flex items-center">
                        <TrendingUp className="w-4 h-4 mr-2 text-pbl-green-medium" /> Student Score Distribution
                      </h4>
                      
                      <div className="flex items-end justify-between h-40 pt-4 px-2 border-b border-pbl-sand-border/50 bg-pbl-sand-bg/10 rounded-xl p-4">
                        {comp.attainmentRanges.map((r, i) => (
                          <div key={i} className="flex flex-col items-center flex-1 space-y-2 group">
                            <span className="text-[10px] font-bold text-pbl-green-dark">
                              {r.studentsCount} stds
                            </span>
                            <div 
                              className="w-10 bg-pbl-green-main rounded-t-lg transition-all duration-500 shadow-sm hover:bg-pbl-green-medium"
                              style={{ height: `${r.percentage * 1.2}px` }} 
                            />
                            <span className="text-[10px] font-bold text-pbl-sand-dark text-center leading-tight">
                              {r.range}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                  </div>
                )}

                {/* 2. Best Projects sub-tab */}
                {activeTab === "best" && (
                  <div className="space-y-4">
                    {comp.caseStudies.map((cs, i) => (
                      <div key={i} className="p-4 border border-pbl-sand-border/40 rounded-xl bg-pbl-sand-bg/15 space-y-3">
                        <div className="flex justify-between items-start">
                          <div className="flex items-center space-x-2">
                            <FolderOpen className="w-4.5 h-4.5 text-pbl-green-main" />
                            <h4 className="text-xs font-extrabold text-pbl-green-dark leading-snug">{cs.title}</h4>
                          </div>
                          <span className="text-[9px] font-extrabold bg-pbl-green-light text-pbl-green-main border border-pbl-green-main/15 px-2 py-0.5 rounded-lg">
                            Score: {cs.score}%
                          </span>
                        </div>
                        <p className="text-[11px] text-pbl-sand-dark font-medium leading-relaxed">{cs.description}</p>
                        <div className="p-3 bg-white border border-pbl-sand-light/40 rounded-lg text-[10px] text-pbl-green-dark/90 font-semibold italic">
                          <strong>Assessor Feedback:</strong> "{cs.feedback}"
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* 3. Improvement Action Plan sub-tab */}
                {activeTab === "improvement" && (
                  <div className="space-y-4">
                    <div className="bg-[#E07A5F]/10 border border-[#E07A5F]/20 p-4 rounded-xl flex items-start space-x-3">
                      <AlertTriangle className="w-5 h-5 text-[#E07A5F] flex-shrink-0 mt-0.5" />
                      <div>
                        <h4 className="text-xs font-extrabold text-pbl-green-dark">Dean Improvement Directives</h4>
                        <p className="text-[10px] text-pbl-sand-dark font-medium mt-1 leading-relaxed">
                          For departments or sub-skills performing below the target 80% threshold, the academics cell mandates the execution of target corrective actions.
                        </p>
                      </div>
                    </div>
                    <div className="space-y-2.5">
                      {comp.remediations.map((rem, i) => (
                        <div key={i} className="p-3 border border-pbl-sand-light/40 rounded-xl bg-pbl-sand-bg/20 flex items-start space-x-2.5">
                          <span className="w-5 h-5 rounded-full bg-pbl-green-main text-white flex items-center justify-center font-bold text-[10px] flex-shrink-0">{i + 1}</span>
                          <span className="text-xs text-pbl-green-dark font-semibold leading-normal">{rem}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

              </div>
            </div>

          </div>

          {/* Right Column target indicators */}
          <div className="space-y-6">
            
            {/* Key Outcomes Metrics */}
            <div className="bg-white border border-pbl-sand-border/40 rounded-2xl p-5 shadow-sm space-y-4">
              <h3 className="text-xs font-bold text-pbl-sand-dark uppercase tracking-wider border-b border-pbl-sand-light pb-2">Target Metrics</h3>
              
              <div className="grid grid-cols-1 gap-3">
                <div className="p-3 bg-pbl-sand-bg/25 border border-pbl-sand-light/35 rounded-xl text-center">
                  <span className="text-[9px] text-pbl-sand-dark font-bold uppercase tracking-wider">Overall score</span>
                  <p className="text-2xl font-black text-pbl-green-dark mt-1">{comp.score}%</p>
                </div>
                <div className="p-3 bg-pbl-sand-bg/25 border border-pbl-sand-light/35 rounded-xl text-center">
                  <span className="text-[9px] text-pbl-sand-dark font-bold uppercase tracking-wider">Target score</span>
                  <p className="text-2xl font-black text-pbl-green-medium mt-1">{comp.target}%</p>
                </div>
                <div className="p-3 bg-pbl-sand-bg/25 border border-pbl-sand-light/35 rounded-xl text-center">
                  <span className="text-[9px] text-pbl-sand-dark font-bold uppercase tracking-wider">Trend Direction</span>
                  <p className="text-2xl font-black text-pbl-success-main mt-1">{comp.trend}</p>
                </div>
              </div>
            </div>

            {/* Standard Mapping list */}
            <div className="bg-white border border-pbl-sand-border/40 rounded-2xl p-5 shadow-sm space-y-3">
              <h3 className="text-xs font-bold text-pbl-sand-dark uppercase tracking-wider border-b border-pbl-sand-light pb-2">Standard Mapping</h3>
              <div className="space-y-2 text-[10px] text-pbl-green-dark/85 font-semibold">
                <div className="flex justify-between py-1 border-b border-pbl-sand-light/30">
                  <span>National Standard</span>
                  <span className="font-extrabold text-pbl-green-main">Program Outcome 1 & 2</span>
                </div>
                <div className="flex justify-between py-1 border-b border-pbl-sand-light/30">
                  <span>Global Standard</span>
                  <span className="font-extrabold text-pbl-green-main">Criterion 3(1) & 3(2)</span>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </PageTransition>
  );
};

export default OutcomeDetail;
