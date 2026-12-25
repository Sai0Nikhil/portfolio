"use client";

import React, { useState, useRef } from "react";
import {
  PortfolioData,
  SkillItem,
  ProjectItem,
  ResearchItem,
  EducationItem,
  ExperienceItem,
  PatentItem,
  LeadershipItem,
  ServicePlan,
  FaqItem,
} from "@/lib/types";
import {
  X,
  Save,
  RotateCcw,
  Plus,
  Trash2,
  CheckCircle2,
  Lock,
  KeyRound,
  Upload,
  AlertTriangle,
} from "lucide-react";

interface EditModalProps {
  onClose: () => void;
  data: PortfolioData;
  previousVersion: PortfolioData | null;
  onSave: (newData: PortfolioData) => Promise<void>;
  onRollback: () => void;
  isSaving: boolean;
  saveStatus: string | null;
  isAuthenticated: boolean;
  onAuthenticate: () => void;
}

type EditorTab =
  | "general"
  | "education"
  | "experience"
  | "publications"
  | "projects"
  | "skills"
  | "extras";

function normalizePortfolioData(data: PortfolioData): PortfolioData {
  return {
    ...data,
    education: data.education || [],
    experience: data.experience || [],
    patents: data.patents || [],
    leadership: data.leadership || [],
    certifications: data.certifications || [],
    honors: data.honors || [],
    languages: data.languages || [],
    services: data.services || [],
    faqs: data.faqs || [],
  };
}

export default function EditModal({
  onClose,
  data,
  previousVersion,
  onSave,
  onRollback,
  isSaving,
  saveStatus,
  isAuthenticated,
  onAuthenticate,
}: EditModalProps) {
  const [formData, setFormData] = useState<PortfolioData>(() =>
    normalizePortfolioData(data)
  );
  const [passwordInput, setPasswordInput] = useState<string>("");
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [showConfirmModal, setShowConfirmModal] = useState<boolean>(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [activeTab, setActiveTab] = useState<EditorTab>("general");

  const handleImageFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 4 * 1024 * 1024) {
        alert("File size exceeds 4MB. Please select an image under 4MB.");
        return;
      }
      const reader = new FileReader();
      reader.onload = (event) => {
        const base64 = event.target?.result as string;
        if (base64) {
          setFormData((prev) => ({ ...prev, avatarImage: base64 }));
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordInput === "Sainikhil@1") {
      onAuthenticate();
      setPasswordError(null);
    } else {
      setPasswordError("Incorrect password. Access denied.");
    }
  };

  const handleClose = () => {
    setPasswordInput("");
    setPasswordError(null);
    onClose();
  };

  const handleTextChange = (field: keyof PortfolioData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  // Intro Lines
  const handleIntroLineChange = (index: number, value: string) => {
    const updated = [...formData.introLines];
    updated[index] = value;
    setFormData((prev) => ({ ...prev, introLines: updated }));
  };

  const addIntroLine = () => {
    setFormData((prev) => ({ ...prev, introLines: [...prev.introLines, ""] }));
  };

  const removeIntroLine = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      introLines: prev.introLines.filter((_, i) => i !== index),
    }));
  };

  // Education
  const handleEducationChange = (
    index: number,
    field: keyof EducationItem,
    value: string | string[]
  ) => {
    const updated = [...(formData.education || [])];
    updated[index] = { ...updated[index], [field]: value };
    setFormData((prev) => ({ ...prev, education: updated }));
  };

  const addEducation = () => {
    const item: EducationItem = {
      id: "edu-" + Date.now(),
      period: "2025 – 2029",
      degree: "Degree Title",
      institution: "University Name",
      gpa: "",
      highlights: [],
    };
    setFormData((prev) => ({ ...prev, education: [...(prev.education || []), item] }));
  };

  const removeEducation = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      education: (prev.education || []).filter((_, i) => i !== index),
    }));
  };

  // Research Experience
  const handleExperienceChange = (
    index: number,
    field: keyof ExperienceItem,
    value: string | string[]
  ) => {
    const updated = [...(formData.experience || [])];
    updated[index] = { ...updated[index], [field]: value };
    setFormData((prev) => ({ ...prev, experience: updated }));
  };

  const addExperience = () => {
    const item: ExperienceItem = {
      id: "exp-" + Date.now(),
      period: "Present",
      role: "Research Role",
      organization: "Lab / University",
      highlights: ["Key contribution"],
    };
    setFormData((prev) => ({ ...prev, experience: [...(prev.experience || []), item] }));
  };

  const removeExperience = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      experience: (prev.experience || []).filter((_, i) => i !== index),
    }));
  };

  // Research / Publications
  const handleResearchChange = (
    index: number,
    field: keyof ResearchItem,
    value: string | string[]
  ) => {
    const updated = [...formData.research];
    updated[index] = { ...updated[index], [field]: value };
    setFormData((prev) => ({ ...prev, research: updated }));
  };

  const addResearch = () => {
    const newResearch: ResearchItem = {
      id: "research-" + Date.now(),
      title: "New Research Paper / Publication",
      conferenceOrJournal: "Journal Name or Conference",
      year: new Date().getFullYear().toString(),
      description: "Abstract or brief description of findings.",
      tags: ["Research"],
      link: "#",
    };
    setFormData((prev) => ({ ...prev, research: [...prev.research, newResearch] }));
  };

  const removeResearch = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      research: prev.research.filter((_, i) => i !== index),
    }));
  };

  // Patents
  const handlePatentChange = (index: number, field: keyof PatentItem, value: string) => {
    const updated = [...(formData.patents || [])];
    updated[index] = { ...updated[index], [field]: value };
    setFormData((prev) => ({ ...prev, patents: updated }));
  };

  const addPatent = () => {
    const item: PatentItem = {
      id: "pat-" + Date.now(),
      date: "2026",
      title: "Patent / Invention Disclosure Title",
      details: "Filing details and reference number.",
    };
    setFormData((prev) => ({ ...prev, patents: [...(prev.patents || []), item] }));
  };

  const removePatent = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      patents: (prev.patents || []).filter((_, i) => i !== index),
    }));
  };

  // Projects
  const handleProjectChange = (index: number, field: keyof ProjectItem, value: string) => {
    const updated = [...formData.projects];
    updated[index] = { ...updated[index], [field]: value };
    setFormData((prev) => ({ ...prev, projects: updated }));
  };

  const addProject = () => {
    const newProject: ProjectItem = {
      id: "project-" + Date.now(),
      period: "2026 – Present",
      role: "Developer",
      title: "New Project",
      description: "Short project summary and results.",
      service: "Research",
      link: "#",
    };
    setFormData((prev) => ({ ...prev, projects: [...prev.projects, newProject] }));
  };

  const removeProject = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      projects: prev.projects.filter((_, i) => i !== index),
    }));
  };

  // Leadership
  const handleLeadershipChange = (
    index: number,
    field: keyof LeadershipItem,
    value: string | string[]
  ) => {
    const updated = [...(formData.leadership || [])];
    updated[index] = { ...updated[index], [field]: value };
    setFormData((prev) => ({ ...prev, leadership: updated }));
  };

  const addLeadership = () => {
    const item: LeadershipItem = {
      id: "lead-" + Date.now(),
      period: "Present",
      role: "Role Title",
      organization: "Organization Name",
      highlights: ["Key responsibilities"],
    };
    setFormData((prev) => ({ ...prev, leadership: [...(prev.leadership || []), item] }));
  };

  const removeLeadership = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      leadership: (prev.leadership || []).filter((_, i) => i !== index),
    }));
  };

  // Skills
  const handleSkillChange = (index: number, field: keyof SkillItem, value: string) => {
    const updated = [...formData.skills];
    updated[index] = { ...updated[index], [field]: value };
    setFormData((prev) => ({ ...prev, skills: updated }));
  };

  const addSkill = () => {
    const newSkill: SkillItem = {
      id: "skill-" + Date.now(),
      category: "Category",
      name: "Skill items",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
      link: "#",
    };
    setFormData((prev) => ({ ...prev, skills: [...prev.skills, newSkill] }));
  };

  const removeSkill = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      skills: prev.skills.filter((_, i) => i !== index),
    }));
  };

  // Services (Optional)
  const handleServiceChange = (index: number, field: keyof ServicePlan, value: string | string[]) => {
    const updated = [...formData.services];
    updated[index] = { ...updated[index], [field]: value };
    setFormData((prev) => ({ ...prev, services: updated }));
  };

  const addService = () => {
    setFormData((prev) => ({
      ...prev,
      services: [
        ...prev.services,
        {
          name: "New Service",
          description: "Service overview",
          pricing: "Custom",
          features: ["Key feature"],
        },
      ],
    }));
  };

  const removeService = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      services: prev.services.filter((_, i) => i !== index),
    }));
  };

  // FAQs (Optional)
  const handleFaqQuestionChange = (index: number, value: string) => {
    const updated = [...formData.faqs];
    updated[index] = { ...updated[index], question: value };
    setFormData((prev) => ({ ...prev, faqs: updated }));
  };

  const addFaq = () => {
    const newFaq: FaqItem = {
      id: "faq-" + Date.now(),
      question: "Frequently Asked Question",
      steps: [{ text: "Answer or step details" }],
    };
    setFormData((prev) => ({ ...prev, faqs: [...prev.faqs, newFaq] }));
  };

  const removeFaq = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      faqs: prev.faqs.filter((_, i) => i !== index),
    }));
  };

  const tabs: { id: EditorTab; label: string }[] = [
    { id: "general", label: "Profile & Contact" },
    { id: "education", label: "Education" },
    { id: "experience", label: "Research Experience" },
    { id: "publications", label: "Publications & Patents" },
    { id: "projects", label: "Projects & Leadership" },
    { id: "skills", label: "Skills & Awards" },
    { id: "extras", label: "Services & FAQs" },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4 overflow-y-auto">
      {!isAuthenticated ? (
        <div className="bg-white border border-[#e3e2e0] rounded-2xl shadow-2xl w-full max-w-md p-6 text-[#37352f]">
          <div className="flex items-center justify-between pb-3 border-b border-[#ecebe8]">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-full bg-neutral-100 text-neutral-800">
                <Lock size={18} />
              </div>
              <h3 className="font-bold text-base">Authentication Required</h3>
            </div>
            <button
              onClick={handleClose}
              className="p-1 rounded-md text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors"
            >
              <X size={18} />
            </button>
          </div>

          <form onSubmit={handlePasswordSubmit} className="mt-5 space-y-4">
            <p className="text-xs text-gray-600 leading-relaxed">
              Enter your password to unlock live frontend editing and MongoDB sync.
            </p>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1.5">
                Admin Password
              </label>
              <div className="relative">
                <input
                  type="password"
                  placeholder="Enter password..."
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  autoFocus
                  className="w-full px-3 py-2 pl-9 bg-white border border-[#e3e2e0] rounded-lg text-sm focus:outline-hidden focus:border-black"
                />
                <KeyRound size={15} className="absolute left-3 top-2.5 text-gray-400" />
              </div>
              {passwordError && (
                <p className="text-xs text-red-600 mt-1.5 font-medium">{passwordError}</p>
              )}
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={handleClose}
                className="px-3.5 py-2 border border-[#e3e2e0] rounded-lg text-xs font-medium text-gray-600 hover:bg-gray-100"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-black text-white rounded-lg text-xs font-semibold hover:bg-neutral-800 transition-colors cursor-pointer"
              >
                Unlock Editor
              </button>
            </div>
          </form>
        </div>
      ) : (
        <div className="relative bg-white border border-[#e3e2e0] rounded-xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col text-[#37352f]">
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-[#ecebe8]">
            <div>
              <h2 className="text-xl font-bold tracking-tight">Portfolio Live Content Editor</h2>
              <p className="text-xs text-gray-500 mt-0.5">
                Updates synchronize directly to MongoDB and instantly reflect on your live website.
              </p>
            </div>
            <button
              onClick={handleClose}
              className="p-1.5 rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors"
            >
              <X size={20} />
            </button>
          </div>

          {/* Tab Navigation */}
          <div className="flex gap-2 px-6 pt-3 pb-2 border-b border-[#ecebe8] bg-[#fbfbfa] text-xs font-medium overflow-x-auto">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3 py-1.5 rounded-md transition-all whitespace-nowrap ${
                  activeTab === tab.id
                    ? "bg-white text-black shadow-xs border border-[#e3e2e0] font-semibold"
                    : "text-gray-500 hover:text-black hover:bg-gray-200/50"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Form Body */}
          <div className="p-6 overflow-y-auto flex-1 space-y-6 text-sm">
            {activeTab === "general" && (
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1">
                      Full Name (Page Title)
                    </label>
                    <input
                      type="text"
                      value={formData.title}
                      onChange={(e) => handleTextChange("title", e.target.value)}
                      className="w-full px-3 py-2 border border-[#e3e2e0] rounded-md focus:outline-hidden focus:border-black"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1">
                      Academic / Professional Subtitle
                    </label>
                    <input
                      type="text"
                      value={formData.heading}
                      onChange={(e) => handleTextChange("heading", e.target.value)}
                      className="w-full px-3 py-2 border border-[#e3e2e0] rounded-md focus:outline-hidden focus:border-black"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs text-gray-500 mb-1">Email</label>
                    <input
                      type="text"
                      value={formData.email || ""}
                      onChange={(e) => handleTextChange("email", e.target.value)}
                      className="w-full px-3 py-1.5 border border-[#e3e2e0] rounded-md font-mono text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-gray-500 mb-1">Phone</label>
                    <input
                      type="text"
                      value={formData.phone || ""}
                      onChange={(e) => handleTextChange("phone", e.target.value)}
                      className="w-full px-3 py-1.5 border border-[#e3e2e0] rounded-md font-mono text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-gray-500 mb-1">LinkedIn URL</label>
                    <input
                      type="text"
                      value={formData.linkedinUrl || ""}
                      onChange={(e) => handleTextChange("linkedinUrl", e.target.value)}
                      className="w-full px-3 py-1.5 border border-[#e3e2e0] rounded-md font-mono text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-gray-500 mb-1">GitHub URL</label>
                    <input
                      type="text"
                      value={formData.githubUrl || ""}
                      onChange={(e) => handleTextChange("githubUrl", e.target.value)}
                      className="w-full px-3 py-1.5 border border-[#e3e2e0] rounded-md font-mono text-xs"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs text-gray-500 mb-1">Academic CV PDF Path / URL</label>
                  <input
                    type="text"
                    value={formData.cvUrl || ""}
                    onChange={(e) => handleTextChange("cvUrl", e.target.value)}
                    className="w-full px-3 py-1.5 border border-[#e3e2e0] rounded-md font-mono text-xs"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1">
                    Avatar / Illustration Image (Select from PC or Enter URL)
                  </label>
                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
                    {formData.avatarImage && (
                      <div className="w-16 h-16 rounded-lg border border-[#e3e2e0] overflow-hidden bg-neutral-50 flex items-center justify-center shrink-0">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={formData.avatarImage}
                          alt="Avatar preview"
                          className="w-full h-full object-contain"
                        />
                      </div>
                    )}

                    <div className="flex-1 w-full space-y-2">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => fileInputRef.current?.click()}
                          className="flex items-center gap-1.5 px-3 py-1.5 bg-neutral-100 hover:bg-neutral-200 border border-[#d3d1cb] rounded-md text-xs font-medium text-[#37352f] transition-colors cursor-pointer"
                        >
                          <Upload size={14} />
                          Select from PC
                        </button>
                        <input
                          ref={fileInputRef}
                          type="file"
                          accept="image/*"
                          onChange={handleImageFileChange}
                          className="hidden"
                        />
                        <span className="text-xs text-gray-400">or enter path/URL below</span>
                      </div>

                      <input
                        type="text"
                        placeholder="e.g. /Portfolio/easlo-laptop.svg or https://..."
                        value={formData.avatarImage}
                        onChange={(e) => handleTextChange("avatarImage", e.target.value)}
                        className="w-full px-3 py-1.5 border border-[#e3e2e0] rounded-md focus:outline-hidden focus:border-black font-mono text-xs"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500">
                      Research Profile Paragraphs
                    </label>
                    <button
                      type="button"
                      onClick={addIntroLine}
                      className="text-xs text-blue-600 hover:underline"
                    >
                      + Add paragraph
                    </button>
                  </div>
                  {formData.introLines.map((line, idx) => (
                    <div key={idx} className="flex gap-2 mb-2">
                      <textarea
                        rows={3}
                        value={line}
                        onChange={(e) => handleIntroLineChange(idx, e.target.value)}
                        className="flex-1 px-3 py-2 border border-[#e3e2e0] rounded-md focus:outline-hidden focus:border-black"
                      />
                      <button
                        type="button"
                        onClick={() => removeIntroLine(idx)}
                        className="text-red-400 hover:text-red-600 p-1 self-start"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  ))}
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1">
                    Research Interests
                  </label>
                  <textarea
                    rows={2}
                    value={formData.researchInterests || ""}
                    onChange={(e) => handleTextChange("researchInterests", e.target.value)}
                    className="w-full px-3 py-2 border border-[#e3e2e0] rounded-md focus:outline-hidden focus:border-black"
                  />
                </div>

                <div className="pt-2 border-t border-[#ecebe8]">
                  <h4 className="font-semibold text-xs uppercase tracking-wider text-gray-500 mb-2">
                    Contact & Collaboration Section
                  </h4>
                  <div className="space-y-3">
                    <div>
                      <label className="block text-xs text-gray-500 mb-1">Contact Description</label>
                      <textarea
                        rows={2}
                        value={formData.contactText}
                        onChange={(e) => handleTextChange("contactText", e.target.value)}
                        className="w-full px-3 py-2 border border-[#e3e2e0] rounded-md focus:outline-hidden focus:border-black"
                      />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs text-gray-500 mb-1">Contact Action URL</label>
                        <input
                          type="text"
                          value={formData.contactLink}
                          onChange={(e) => handleTextChange("contactLink", e.target.value)}
                          className="w-full px-3 py-2 border border-[#e3e2e0] rounded-md font-mono text-xs"
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-gray-500 mb-1">Contact Button Label</label>
                        <input
                          type="text"
                          value={formData.contactButtonText}
                          onChange={(e) => handleTextChange("contactButtonText", e.target.value)}
                          className="w-full px-3 py-2 border border-[#e3e2e0] rounded-md text-xs"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "education" && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold text-base">Education</h3>
                    <p className="text-xs text-gray-500">Degrees, institutions, GPAs, and academic highlights.</p>
                  </div>
                  <button
                    type="button"
                    onClick={addEducation}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-[#f7f6f3] border border-[#e3e2e0] rounded-md text-xs font-medium hover:bg-gray-100"
                  >
                    <Plus size={14} /> Add Education
                  </button>
                </div>

                {(formData.education || []).map((edu, index) => (
                  <div key={edu.id} className="p-4 border border-[#e3e2e0] rounded-lg bg-[#fafafa] space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-gray-400">Education #{index + 1}</span>
                      <button
                        type="button"
                        onClick={() => removeEducation(index)}
                        className="text-red-500 hover:text-red-700 p-1"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div className="sm:col-span-2">
                        <label className="block text-xs text-gray-500 mb-1">Degree</label>
                        <input
                          type="text"
                          value={edu.degree}
                          onChange={(e) => handleEducationChange(index, "degree", e.target.value)}
                          className="w-full px-3 py-1.5 bg-white border border-[#e3e2e0] rounded text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-gray-500 mb-1">Period</label>
                        <input
                          type="text"
                          value={edu.period}
                          onChange={(e) => handleEducationChange(index, "period", e.target.value)}
                          className="w-full px-3 py-1.5 bg-white border border-[#e3e2e0] rounded text-sm"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div className="sm:col-span-2">
                        <label className="block text-xs text-gray-500 mb-1">Institution</label>
                        <input
                          type="text"
                          value={edu.institution}
                          onChange={(e) => handleEducationChange(index, "institution", e.target.value)}
                          className="w-full px-3 py-1.5 bg-white border border-[#e3e2e0] rounded text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-gray-500 mb-1">GPA (optional)</label>
                        <input
                          type="text"
                          value={edu.gpa || ""}
                          onChange={(e) => handleEducationChange(index, "gpa", e.target.value)}
                          className="w-full px-3 py-1.5 bg-white border border-[#e3e2e0] rounded text-sm"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs text-gray-500 mb-1">Highlights (one per line)</label>
                      <textarea
                        rows={3}
                        value={(edu.highlights || []).join("\n")}
                        onChange={(e) =>
                          handleEducationChange(
                            index,
                            "highlights",
                            e.target.value.split("\n")
                          )
                        }
                        className="w-full px-3 py-1.5 bg-white border border-[#e3e2e0] rounded text-xs"
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === "experience" && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold text-base">Research Experience</h3>
                    <p className="text-xs text-gray-500">Internships, lab positions, and research collaborations.</p>
                  </div>
                  <button
                    type="button"
                    onClick={addExperience}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-[#f7f6f3] border border-[#e3e2e0] rounded-md text-xs font-medium hover:bg-gray-100"
                  >
                    <Plus size={14} /> Add Experience
                  </button>
                </div>

                {(formData.experience || []).map((exp, index) => (
                  <div key={exp.id} className="p-4 border border-[#e3e2e0] rounded-lg bg-[#fafafa] space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-gray-400">Experience #{index + 1}</span>
                      <button
                        type="button"
                        onClick={() => removeExperience(index)}
                        className="text-red-500 hover:text-red-700 p-1"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div className="sm:col-span-2">
                        <label className="block text-xs text-gray-500 mb-1">Role / Title</label>
                        <input
                          type="text"
                          value={exp.role}
                          onChange={(e) => handleExperienceChange(index, "role", e.target.value)}
                          className="w-full px-3 py-1.5 bg-white border border-[#e3e2e0] rounded text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-gray-500 mb-1">Period</label>
                        <input
                          type="text"
                          value={exp.period}
                          onChange={(e) => handleExperienceChange(index, "period", e.target.value)}
                          className="w-full px-3 py-1.5 bg-white border border-[#e3e2e0] rounded text-sm"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs text-gray-500 mb-1">Organization / Lab</label>
                      <input
                        type="text"
                        value={exp.organization}
                        onChange={(e) => handleExperienceChange(index, "organization", e.target.value)}
                        className="w-full px-3 py-1.5 bg-white border border-[#e3e2e0] rounded text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-gray-500 mb-1">Contributions (one bullet per line)</label>
                      <textarea
                        rows={4}
                        value={(exp.highlights || []).join("\n")}
                        onChange={(e) =>
                          handleExperienceChange(
                            index,
                            "highlights",
                            e.target.value.split("\n")
                          )
                        }
                        className="w-full px-3 py-1.5 bg-white border border-[#e3e2e0] rounded text-xs"
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === "publications" && (
              <div className="space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold text-base">Publications</h3>
                      <p className="text-xs text-gray-500">
                        Academic papers, preprints, and manuscripts in preparation.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={addResearch}
                      className="flex items-center gap-1.5 px-3 py-1.5 bg-[#f7f6f3] border border-[#e3e2e0] rounded-md text-xs font-medium hover:bg-gray-100"
                    >
                      <Plus size={14} /> Add Publication
                    </button>
                  </div>

                  {formData.research.map((item, index) => (
                    <div key={item.id} className="p-4 border border-[#e3e2e0] rounded-lg bg-[#fafafa] space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-gray-400">Publication #{index + 1}</span>
                        <button
                          type="button"
                          onClick={() => removeResearch(index)}
                          className="text-red-500 hover:text-red-700 p-1"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                      <div>
                        <label className="block text-xs text-gray-500 mb-1">Citation / Title</label>
                        <input
                          type="text"
                          value={item.title}
                          onChange={(e) => handleResearchChange(index, "title", e.target.value)}
                          className="w-full px-3 py-1.5 bg-white border border-[#e3e2e0] rounded-md text-sm"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs text-gray-500 mb-1">Venue / DOI / Institution</label>
                          <input
                            type="text"
                            value={item.conferenceOrJournal}
                            onChange={(e) =>
                              handleResearchChange(index, "conferenceOrJournal", e.target.value)
                            }
                            className="w-full px-3 py-1.5 bg-white border border-[#e3e2e0] rounded-md text-sm"
                          />
                        </div>
                        <div>
                          <label className="block text-xs text-gray-500 mb-1">Year / Status</label>
                          <input
                            type="text"
                            value={item.year}
                            onChange={(e) => handleResearchChange(index, "year", e.target.value)}
                            className="w-full px-3 py-1.5 bg-white border border-[#e3e2e0] rounded-md text-sm"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs text-gray-500 mb-1">Description / Abstract</label>
                        <textarea
                          rows={2}
                          value={item.description}
                          onChange={(e) => handleResearchChange(index, "description", e.target.value)}
                          className="w-full px-3 py-1.5 bg-white border border-[#e3e2e0] rounded-md text-sm"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs text-gray-500 mb-1">Tags (comma separated)</label>
                          <input
                            type="text"
                            value={item.tags ? item.tags.join(", ") : ""}
                            onChange={(e) =>
                              handleResearchChange(
                                index,
                                "tags",
                                e.target.value.split(",").map((s) => s.trim()).filter(Boolean)
                              )
                            }
                            className="w-full px-3 py-1.5 bg-white border border-[#e3e2e0] rounded-md text-sm"
                          />
                        </div>
                        <div>
                          <label className="block text-xs text-gray-500 mb-1">Paper Link / DOI URL</label>
                          <input
                            type="text"
                            value={item.link || ""}
                            onChange={(e) => handleResearchChange(index, "link", e.target.value)}
                            className="w-full px-3 py-1.5 bg-white border border-[#e3e2e0] rounded-md text-xs font-mono"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Patents Sub-section */}
                <div className="pt-4 border-t border-[#ecebe8] space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold text-base">Patents & Invention Disclosures</h3>
                      <p className="text-xs text-gray-500">Manage filed or under-review patents.</p>
                    </div>
                    <button
                      type="button"
                      onClick={addPatent}
                      className="flex items-center gap-1.5 px-3 py-1.5 bg-[#f7f6f3] border border-[#e3e2e0] rounded-md text-xs font-medium hover:bg-gray-100"
                    >
                      <Plus size={14} /> Add Patent
                    </button>
                  </div>

                  {(formData.patents || []).map((pat, index) => (
                    <div key={pat.id} className="p-4 border border-[#e3e2e0] rounded-lg bg-[#fafafa] space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-gray-400">Patent #{index + 1}</span>
                        <button
                          type="button"
                          onClick={() => removePatent(index)}
                          className="text-red-500 hover:text-red-700 p-1"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <div className="sm:col-span-2">
                          <label className="block text-xs text-gray-500 mb-1">Title</label>
                          <input
                            type="text"
                            value={pat.title}
                            onChange={(e) => handlePatentChange(index, "title", e.target.value)}
                            className="w-full px-3 py-1.5 bg-white border border-[#e3e2e0] rounded text-sm"
                          />
                        </div>
                        <div>
                          <label className="block text-xs text-gray-500 mb-1">Date</label>
                          <input
                            type="text"
                            value={pat.date}
                            onChange={(e) => handlePatentChange(index, "date", e.target.value)}
                            className="w-full px-3 py-1.5 bg-white border border-[#e3e2e0] rounded text-sm"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs text-gray-500 mb-1">Details / Reference No.</label>
                        <textarea
                          rows={2}
                          value={pat.details}
                          onChange={(e) => handlePatentChange(index, "details", e.target.value)}
                          className="w-full px-3 py-1.5 bg-white border border-[#e3e2e0] rounded text-xs"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "projects" && (
              <div className="space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold text-base">Research & Technical Projects</h3>
                      <p className="text-xs text-gray-500">Manage research and engineering projects.</p>
                    </div>
                    <button
                      type="button"
                      onClick={addProject}
                      className="flex items-center gap-1.5 px-3 py-1.5 bg-[#f7f6f3] border border-[#e3e2e0] rounded-md text-xs font-medium hover:bg-gray-100"
                    >
                      <Plus size={14} /> Add Project
                    </button>
                  </div>

                  <div className="space-y-3">
                    {formData.projects.map((proj, index) => (
                      <div key={proj.id} className="p-4 border border-[#e3e2e0] rounded-lg bg-[#fafafa] space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-semibold text-gray-400">Project #{index + 1}</span>
                          <button
                            type="button"
                            onClick={() => removeProject(index)}
                            className="text-red-500 hover:text-red-700 p-1"
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div>
                            <label className="block text-xs text-gray-500 mb-1">Project Name</label>
                            <input
                              type="text"
                              value={proj.title}
                              onChange={(e) => handleProjectChange(index, "title", e.target.value)}
                              className="w-full px-3 py-1.5 bg-white border border-[#e3e2e0] rounded text-sm"
                            />
                          </div>
                          <div>
                            <label className="block text-xs text-gray-500 mb-1">Domain / Tag</label>
                            <input
                              type="text"
                              value={proj.service}
                              onChange={(e) => handleProjectChange(index, "service", e.target.value)}
                              className="w-full px-3 py-1.5 bg-white border border-[#e3e2e0] rounded text-sm"
                            />
                          </div>
                          <div>
                            <label className="block text-xs text-gray-500 mb-1">Role (optional)</label>
                            <input
                              type="text"
                              value={proj.role || ""}
                              onChange={(e) => handleProjectChange(index, "role", e.target.value)}
                              className="w-full px-3 py-1.5 bg-white border border-[#e3e2e0] rounded text-sm"
                            />
                          </div>
                          <div>
                            <label className="block text-xs text-gray-500 mb-1">Period (optional)</label>
                            <input
                              type="text"
                              value={proj.period || ""}
                              onChange={(e) => handleProjectChange(index, "period", e.target.value)}
                              className="w-full px-3 py-1.5 bg-white border border-[#e3e2e0] rounded text-sm"
                            />
                          </div>
                        </div>
                        <div>
                          <label className="block text-xs text-gray-500 mb-1">Summary Description</label>
                          <textarea
                            rows={2}
                            value={proj.description}
                            onChange={(e) => handleProjectChange(index, "description", e.target.value)}
                            className="w-full px-3 py-1.5 bg-white border border-[#e3e2e0] rounded text-sm"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Leadership & Service */}
                <div className="pt-4 border-t border-[#ecebe8] space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold text-base">Leadership & Service</h3>
                      <p className="text-xs text-gray-500">Student clubs, societies, and community roles.</p>
                    </div>
                    <button
                      type="button"
                      onClick={addLeadership}
                      className="flex items-center gap-1.5 px-3 py-1.5 bg-[#f7f6f3] border border-[#e3e2e0] rounded-md text-xs font-medium hover:bg-gray-100"
                    >
                      <Plus size={14} /> Add Role
                    </button>
                  </div>

                  {(formData.leadership || []).map((lead, index) => (
                    <div key={lead.id} className="p-4 border border-[#e3e2e0] rounded-lg bg-[#fafafa] space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-gray-400">Role #{index + 1}</span>
                        <button
                          type="button"
                          onClick={() => removeLeadership(index)}
                          className="text-red-500 hover:text-red-700 p-1"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <div className="sm:col-span-2">
                          <label className="block text-xs text-gray-500 mb-1">Role</label>
                          <input
                            type="text"
                            value={lead.role}
                            onChange={(e) => handleLeadershipChange(index, "role", e.target.value)}
                            className="w-full px-3 py-1.5 bg-white border border-[#e3e2e0] rounded text-sm"
                          />
                        </div>
                        <div>
                          <label className="block text-xs text-gray-500 mb-1">Period</label>
                          <input
                            type="text"
                            value={lead.period}
                            onChange={(e) => handleLeadershipChange(index, "period", e.target.value)}
                            className="w-full px-3 py-1.5 bg-white border border-[#e3e2e0] rounded text-sm"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs text-gray-500 mb-1">Organization</label>
                        <input
                          type="text"
                          value={lead.organization}
                          onChange={(e) => handleLeadershipChange(index, "organization", e.target.value)}
                          className="w-full px-3 py-1.5 bg-white border border-[#e3e2e0] rounded text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-gray-500 mb-1">Highlights (one per line)</label>
                        <textarea
                          rows={2}
                          value={(lead.highlights || []).join("\n")}
                          onChange={(e) =>
                            handleLeadershipChange(
                              index,
                              "highlights",
                              e.target.value.split("\n")
                            )
                          }
                          className="w-full px-3 py-1.5 bg-white border border-[#e3e2e0] rounded text-xs"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "skills" && (
              <div className="space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold text-base">Technical Skills</h3>
                      <p className="text-xs text-gray-500">Edit categorized skills and research areas.</p>
                    </div>
                    <button
                      type="button"
                      onClick={addSkill}
                      className="flex items-center gap-1.5 px-3 py-1.5 bg-[#f7f6f3] border border-[#e3e2e0] rounded-md text-xs font-medium hover:bg-gray-100"
                    >
                      <Plus size={14} /> Add Skill Row
                    </button>
                  </div>

                  <div className="space-y-2">
                    {formData.skills.map((skill, index) => (
                      <div
                        key={skill.id}
                        className="grid grid-cols-1 sm:grid-cols-12 items-center gap-2 p-3 border border-[#e3e2e0] rounded-lg bg-[#fafafa]"
                      >
                        <div className="sm:col-span-3">
                          <label className="block text-xs text-gray-400 mb-0.5">Category</label>
                          <input
                            type="text"
                            value={skill.category || ""}
                            onChange={(e) => handleSkillChange(index, "category", e.target.value)}
                            className="w-full px-2.5 py-1.5 bg-white border border-[#e3e2e0] rounded text-xs font-medium"
                          />
                        </div>
                        <div className="sm:col-span-5">
                          <label className="block text-xs text-gray-400 mb-0.5">Skills List</label>
                          <input
                            type="text"
                            value={skill.name}
                            onChange={(e) => handleSkillChange(index, "name", e.target.value)}
                            className="w-full px-2.5 py-1.5 bg-white border border-[#e3e2e0] rounded text-xs"
                          />
                        </div>
                        <div className="sm:col-span-3">
                          <label className="block text-xs text-gray-400 mb-0.5">Icon URL</label>
                          <input
                            type="text"
                            value={skill.icon || ""}
                            onChange={(e) => handleSkillChange(index, "icon", e.target.value)}
                            className="w-full px-2.5 py-1.5 bg-white border border-[#e3e2e0] rounded text-xs font-mono"
                          />
                        </div>
                        <div className="sm:col-span-1 flex justify-end pt-4">
                          <button
                            type="button"
                            onClick={() => removeSkill(index)}
                            className="text-red-500 hover:text-red-700 p-1.5"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-[#ecebe8] space-y-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1">
                      Certifications (one per line)
                    </label>
                    <textarea
                      rows={3}
                      value={(formData.certifications || []).join("\n")}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          certifications: e.target.value.split("\n"),
                        }))
                      }
                      className="w-full px-3 py-2 border border-[#e3e2e0] rounded-md text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1">
                      Honors & Awards (one per line)
                    </label>
                    <textarea
                      rows={3}
                      value={(formData.honors || []).join("\n")}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          honors: e.target.value.split("\n"),
                        }))
                      }
                      className="w-full px-3 py-2 border border-[#e3e2e0] rounded-md text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1">
                      Languages (comma separated)
                    </label>
                    <input
                      type="text"
                      value={(formData.languages || []).join(", ")}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          languages: e.target.value
                            .split(",")
                            .map((s) => s.trim())
                            .filter(Boolean),
                        }))
                      }
                      className="w-full px-3 py-2 border border-[#e3e2e0] rounded-md text-xs"
                    />
                  </div>
                </div>
              </div>
            )}

            {activeTab === "extras" && (
              <div className="space-y-6">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold text-base">Optional Services</h3>
                      <p className="text-xs text-gray-500">Leave empty to hide the Services section.</p>
                    </div>
                    <button
                      type="button"
                      onClick={addService}
                      className="flex items-center gap-1.5 px-3 py-1.5 bg-[#f7f6f3] border border-[#e3e2e0] rounded-md text-xs font-medium hover:bg-gray-100"
                    >
                      <Plus size={14} /> Add Service
                    </button>
                  </div>
                  {formData.services.map((srv, sIdx) => (
                    <div key={sIdx} className="p-4 border border-[#e3e2e0] rounded-lg bg-[#fafafa] space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-xs font-semibold text-gray-400">Service #{sIdx + 1}</span>
                        <button
                          type="button"
                          onClick={() => removeService(sIdx)}
                          className="text-red-500 hover:text-red-700 p-1"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <input
                          type="text"
                          value={srv.name}
                          onChange={(e) => handleServiceChange(sIdx, "name", e.target.value)}
                          placeholder="Service Name"
                          className="px-2.5 py-1.5 bg-white border border-[#e3e2e0] rounded text-xs"
                        />
                        <input
                          type="text"
                          value={srv.pricing}
                          onChange={(e) => handleServiceChange(sIdx, "pricing", e.target.value)}
                          placeholder="Pricing"
                          className="px-2.5 py-1.5 bg-white border border-[#e3e2e0] rounded text-xs"
                        />
                      </div>
                      <textarea
                        rows={2}
                        value={srv.description}
                        onChange={(e) => handleServiceChange(sIdx, "description", e.target.value)}
                        className="w-full px-2.5 py-1.5 bg-white border border-[#e3e2e0] rounded text-xs"
                      />
                    </div>
                  ))}
                </div>

                <div className="pt-4 border-t border-[#ecebe8] space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold text-base">Optional FAQs</h3>
                      <p className="text-xs text-gray-500">Leave empty to hide the FAQs section.</p>
                    </div>
                    <button
                      type="button"
                      onClick={addFaq}
                      className="flex items-center gap-1.5 px-3 py-1.5 bg-[#f7f6f3] border border-[#e3e2e0] rounded-md text-xs font-medium hover:bg-gray-100"
                    >
                      <Plus size={14} /> Add FAQ
                    </button>
                  </div>
                  {formData.faqs.map((faq, fIdx) => (
                    <div key={faq.id} className="p-4 border border-[#e3e2e0] rounded-lg bg-[#fafafa] space-y-2">
                      <div className="flex justify-between items-center">
                        <input
                          type="text"
                          value={faq.question}
                          onChange={(e) => handleFaqQuestionChange(fIdx, e.target.value)}
                          className="flex-1 mr-2 px-2.5 py-1.5 bg-white border border-[#e3e2e0] rounded text-xs font-medium"
                        />
                        <button
                          type="button"
                          onClick={() => removeFaq(fIdx)}
                          className="text-red-500 hover:text-red-700 p-1"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                      <textarea
                        rows={2}
                        value={faq.steps.map((s) => s.text).join("\n")}
                        onChange={(e) => {
                          const updated = [...formData.faqs];
                          updated[fIdx] = {
                            ...updated[fIdx],
                            steps: e.target.value.split("\n").map((t) => ({ text: t })),
                          };
                          setFormData((prev) => ({ ...prev, faqs: updated }));
                        }}
                        placeholder="Steps (one per line)"
                        className="w-full px-2.5 py-1.5 bg-white border border-[#e3e2e0] rounded text-xs"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Footer controls: Save, Rollback, Status */}
          <div className="flex items-center justify-between px-6 py-4 border-t border-[#ecebe8] bg-[#fbfbfa]">
            <div className="flex items-center gap-2 text-xs">
              {previousVersion && (
                <button
                  type="button"
                  onClick={() => {
                    onRollback();
                    setFormData(previousVersion);
                  }}
                  className="flex items-center gap-1.5 px-3 py-2 text-gray-700 bg-white border border-[#e3e2e0] rounded-md hover:bg-gray-100 transition-colors"
                  title="Roll back to state before last edit"
                >
                  <RotateCcw size={14} /> Rollback to previous version
                </button>
              )}

              {saveStatus && (
                <span className="flex items-center gap-1 text-emerald-600 font-medium">
                  <CheckCircle2 size={14} /> {saveStatus}
                </span>
              )}
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handleClose}
                className="px-4 py-2 border border-[#e3e2e0] rounded-md text-xs font-medium text-gray-600 hover:bg-gray-100"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={isSaving}
                onClick={() => setShowConfirmModal(true)}
                className="flex items-center gap-1.5 px-4 py-2 bg-[#2383e2] hover:bg-[#1d6fc2] text-white rounded-md text-xs font-semibold shadow-xs disabled:opacity-50 transition-colors cursor-pointer"
              >
                <Save size={14} />
                {isSaving ? "Saving to MongoDB..." : "Save & Sync to Live"}
              </button>
            </div>
          </div>

          {/* Verification Confirmation Tab / Dialog */}
          {showConfirmModal && (
            <div className="absolute inset-0 z-60 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4 rounded-xl">
              <div className="bg-white border border-[#e3e2e0] rounded-xl shadow-2xl p-6 max-w-sm w-full space-y-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-full bg-amber-100 text-amber-600 shrink-0">
                    <AlertTriangle size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-base text-[#37352f]">Confirm Changes</h4>
                    <p className="text-xs text-gray-500">Are you sure you want to edit and save these changes?</p>
                  </div>
                </div>

                <p className="text-xs text-gray-600 leading-relaxed bg-[#fbfbfa] p-3 rounded border border-[#ecebe8]">
                  This will update your portfolio immediately and sync the new data to your MongoDB database.
                </p>

                <div className="flex items-center justify-end gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => setShowConfirmModal(false)}
                    className="px-3 py-1.5 border border-[#e3e2e0] rounded-md text-xs font-medium text-gray-600 hover:bg-gray-100 cursor-pointer"
                  >
                    No, Keep Editing
                  </button>
                  <button
                    type="button"
                    disabled={isSaving}
                    onClick={async () => {
                      setShowConfirmModal(false);
                      await onSave({
                        ...formData,
                        education: (formData.education || []).map((e) => ({
                          ...e,
                          highlights: e.highlights.map((h) => h.trim()).filter(Boolean),
                        })),
                        experience: (formData.experience || []).map((e) => ({
                          ...e,
                          highlights: e.highlights.map((h) => h.trim()).filter(Boolean),
                        })),
                        leadership: (formData.leadership || []).map((l) => ({
                          ...l,
                          highlights: l.highlights.map((h) => h.trim()).filter(Boolean),
                        })),
                        certifications: (formData.certifications || []).map((c) => c.trim()).filter(Boolean),
                        honors: (formData.honors || []).map((h) => h.trim()).filter(Boolean),
                      });
                    }}
                    className="px-4 py-1.5 bg-black hover:bg-neutral-800 text-white rounded-md text-xs font-semibold shadow-xs transition-colors cursor-pointer"
                  >
                    Yes, Confirm & Save
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
