"use client";

import React, { useState, useRef } from "react";
import { PortfolioData, SkillItem, ProjectItem, ResearchItem, ServicePlan, FaqItem } from "@/lib/types";
import { X, Save, RotateCcw, Plus, Trash2, CheckCircle2, Lock, KeyRound, Upload, AlertTriangle, Image as ImageIcon } from "lucide-react";

interface EditModalProps {
  isOpen: boolean;
  onClose: () => void;
  data: PortfolioData;
  previousVersion: PortfolioData | null;
  onSave: (newData: PortfolioData) => Promise<void>;
  onRollback: () => void;
  isSaving: boolean;
  saveStatus: string | null;
}

export default function EditModal({
  isOpen,
  onClose,
  data,
  previousVersion,
  onSave,
  onRollback,
  isSaving,
  saveStatus,
}: EditModalProps) {
  const [formData, setFormData] = useState<PortfolioData>(data);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [passwordInput, setPasswordInput] = useState<string>("");
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [showConfirmModal, setShowConfirmModal] = useState<boolean>(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [activeTab, setActiveTab] = useState<
    "general" | "research" | "skills" | "projects" | "services" | "faqs"
  >("general");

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
      setIsAuthenticated(true);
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

  if (!isOpen) return null;

  const handleTextChange = (field: keyof PortfolioData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleIntroLineChange = (index: number, value: string) => {
    const updated = [...formData.introLines];
    updated[index] = value;
    setFormData((prev) => ({ ...prev, introLines: updated }));
  };

  // Skill management
  const handleSkillChange = (index: number, field: keyof SkillItem, value: string) => {
    const updated = [...formData.skills];
    updated[index] = { ...updated[index], [field]: value };
    setFormData((prev) => ({ ...prev, skills: updated }));
  };

  const addSkill = () => {
    const newSkill: SkillItem = {
      id: "skill-" + Date.now(),
      name: "New Skill",
      icon: "https://app.notion.com/icons/code_gray.svg",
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

  // Project management
  const handleProjectChange = (index: number, field: keyof ProjectItem, value: string) => {
    const updated = [...formData.projects];
    updated[index] = { ...updated[index], [field]: value };
    setFormData((prev) => ({ ...prev, projects: updated }));
  };

  const addProject = () => {
    const newProject: ProjectItem = {
      id: "project-" + Date.now(),
      title: "New Project",
      description: "Short project summary and results.",
      service: "Consultation",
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

  // Research management
  const handleResearchChange = (index: number, field: keyof ResearchItem, value: string | string[]) => {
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
      tags: ["Research", "Methodology"],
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

  // Services management
  const handleServiceChange = (index: number, field: keyof ServicePlan, value: string | string[]) => {
    const updated = [...formData.services];
    updated[index] = { ...updated[index], [field]: value };
    setFormData((prev) => ({ ...prev, services: updated }));
  };

  const handleServiceFeatureChange = (serviceIndex: number, featureIndex: number, value: string) => {
    const updated = [...formData.services];
    const features = [...updated[serviceIndex].features];
    features[featureIndex] = value;
    updated[serviceIndex].features = features;
    setFormData((prev) => ({ ...prev, services: updated }));
  };

  const addServiceFeature = (serviceIndex: number) => {
    const updated = [...formData.services];
    updated[serviceIndex].features = [...updated[serviceIndex].features, "New feature perk"];
    setFormData((prev) => ({ ...prev, services: updated }));
  };

  const removeServiceFeature = (serviceIndex: number, featureIndex: number) => {
    const updated = [...formData.services];
    updated[serviceIndex].features = updated[serviceIndex].features.filter((_, i) => i !== featureIndex);
    setFormData((prev) => ({ ...prev, services: updated }));
  };

  // FAQ management
  const handleFaqQuestionChange = (index: number, value: string) => {
    const updated = [...formData.faqs];
    updated[index].question = value;
    setFormData((prev) => ({ ...prev, faqs: updated }));
  };

  const handleFaqStepChange = (faqIndex: number, stepIndex: number, value: string) => {
    const updated = [...formData.faqs];
    updated[faqIndex].steps[stepIndex].text = value;
    setFormData((prev) => ({ ...prev, faqs: updated }));
  };

  const addFaqStep = (faqIndex: number) => {
    const updated = [...formData.faqs];
    updated[faqIndex].steps.push({ text: "Next step instruction" });
    setFormData((prev) => ({ ...prev, faqs: updated }));
  };

  const removeFaqStep = (faqIndex: number, stepIndex: number) => {
    const updated = [...formData.faqs];
    updated[faqIndex].steps = updated[faqIndex].steps.filter((_, i) => i !== stepIndex);
    setFormData((prev) => ({ ...prev, faqs: updated }));
  };

  const addFaq = () => {
    const newFaq: FaqItem = {
      id: "faq-" + Date.now(),
      question: "Frequently Asked Question",
      steps: [{ text: "Step 1 details" }],
    };
    setFormData((prev) => ({ ...prev, faqs: [...prev.faqs, newFaq] }));
  };

  const removeFaq = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      faqs: prev.faqs.filter((_, i) => i !== index),
    }));
  };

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
        <div className="bg-white border border-[#e3e2e0] rounded-xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col text-[#37352f]">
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
          {(["general", "research", "skills", "projects", "services", "faqs"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-3 py-1.5 rounded-md transition-all capitalize whitespace-nowrap ${
                activeTab === tab
                  ? "bg-white text-black shadow-xs border border-[#e3e2e0] font-semibold"
                  : "text-gray-500 hover:text-black hover:bg-gray-200/50"
              }`}
            >
              {tab === "general" ? "General & Bio" : tab}
            </button>
          ))}
        </div>

        {/* Form Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6 text-sm">
          {activeTab === "general" && (
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1">
                  Main Page Heading
                </label>
                <input
                  type="text"
                  value={formData.heading}
                  onChange={(e) => handleTextChange("heading", e.target.value)}
                  className="w-full px-3 py-2 border border-[#e3e2e0] rounded-md focus:outline-hidden focus:border-black"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1">
                  Page Title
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
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1">
                  Introductory Bio Paragraphs
                </label>
                {formData.introLines.map((line, idx) => (
                  <div key={idx} className="mb-2">
                    <textarea
                      rows={2}
                      value={line}
                      onChange={(e) => handleIntroLineChange(idx, e.target.value)}
                      className="w-full px-3 py-2 border border-[#e3e2e0] rounded-md focus:outline-hidden focus:border-black"
                    />
                  </div>
                ))}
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
                  <div>
                    <label className="block text-xs text-gray-500 mb-1">Contact Form URL / Link</label>
                    <input
                      type="text"
                      value={formData.contactLink}
                      onChange={(e) => handleTextChange("contactLink", e.target.value)}
                      className="w-full px-3 py-2 border border-[#e3e2e0] rounded-md focus:outline-hidden focus:border-black font-mono text-xs"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "research" && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-base">Research & Publications</h3>
                  <p className="text-xs text-gray-500">
                    Add, edit, or remove your academic papers, research articles, and technical reports.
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
                    <span className="text-xs font-semibold text-gray-400">Research #{index + 1}</span>
                    <button
                      type="button"
                      onClick={() => removeResearch(index)}
                      className="text-red-500 hover:text-red-700 p-1"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                  <div>
                    <label className="block text-xs text-gray-500 mb-1">Title</label>
                    <input
                      type="text"
                      value={item.title}
                      onChange={(e) => handleResearchChange(index, "title", e.target.value)}
                      className="w-full px-3 py-1.5 bg-white border border-[#e3e2e0] rounded-md text-sm"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs text-gray-500 mb-1">Journal / Conference / Venue</label>
                      <input
                        type="text"
                        value={item.conferenceOrJournal}
                        onChange={(e) => handleResearchChange(index, "conferenceOrJournal", e.target.value)}
                        className="w-full px-3 py-1.5 bg-white border border-[#e3e2e0] rounded-md text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-gray-500 mb-1">Year</label>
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
                      <label className="block text-xs text-gray-500 mb-1">Paper Link / DOI</label>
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
          )}

          {activeTab === "skills" && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-base">Skills & Tools</h3>
                  <p className="text-xs text-gray-500">Edit the skills shown in the interactive table.</p>
                </div>
                <button
                  type="button"
                  onClick={addSkill}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-[#f7f6f3] border border-[#e3e2e0] rounded-md text-xs font-medium hover:bg-gray-100"
                >
                  <Plus size={14} /> Add Skill
                </button>
              </div>

              <div className="space-y-2">
                {formData.skills.map((skill, index) => (
                  <div
                    key={skill.id}
                    className="flex items-center gap-3 p-3 border border-[#e3e2e0] rounded-lg bg-[#fafafa]"
                  >
                    <div className="flex-1">
                      <label className="block text-xs text-gray-400 mb-0.5">Skill Name</label>
                      <input
                        type="text"
                        value={skill.name}
                        onChange={(e) => handleSkillChange(index, "name", e.target.value)}
                        className="w-full px-2.5 py-1.5 bg-white border border-[#e3e2e0] rounded text-sm"
                      />
                    </div>
                    <div className="flex-1">
                      <label className="block text-xs text-gray-400 mb-0.5">Icon URL</label>
                      <input
                        type="text"
                        value={skill.icon || ""}
                        onChange={(e) => handleSkillChange(index, "icon", e.target.value)}
                        className="w-full px-2.5 py-1.5 bg-white border border-[#e3e2e0] rounded text-xs font-mono"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => removeSkill(index)}
                      className="text-red-500 hover:text-red-700 p-2 mt-4"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "projects" && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-base">Projects</h3>
                  <p className="text-xs text-gray-500">Manage client and portfolio projects.</p>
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
                    <div className="grid grid-cols-2 gap-3">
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
                        <label className="block text-xs text-gray-500 mb-1">Service Tag</label>
                        <input
                          type="text"
                          value={proj.service}
                          onChange={(e) => handleProjectChange(index, "service", e.target.value)}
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
          )}

          {activeTab === "services" && (
            <div className="space-y-4">
              <h3 className="font-semibold text-base">Services & Pricing Table</h3>
              <div className="space-y-6">
                {formData.services.map((srv, sIdx) => (
                  <div key={sIdx} className="p-4 border border-[#e3e2e0] rounded-lg bg-[#fafafa] space-y-3">
                    <h4 className="font-semibold text-sm">Service Option {sIdx + 1}</h4>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs text-gray-500 mb-1">Service Name</label>
                        <input
                          type="text"
                          value={srv.name}
                          onChange={(e) => handleServiceChange(sIdx, "name", e.target.value)}
                          className="w-full px-3 py-1.5 bg-white border border-[#e3e2e0] rounded text-sm font-semibold"
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-gray-500 mb-1">Pricing Text</label>
                        <input
                          type="text"
                          value={srv.pricing}
                          onChange={(e) => handleServiceChange(sIdx, "pricing", e.target.value)}
                          className="w-full px-3 py-1.5 bg-white border border-[#e3e2e0] rounded text-sm"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs text-gray-500 mb-1">Service Description</label>
                      <textarea
                        rows={2}
                        value={srv.description}
                        onChange={(e) => handleServiceChange(sIdx, "description", e.target.value)}
                        className="w-full px-3 py-1.5 bg-white border border-[#e3e2e0] rounded text-sm"
                      />
                    </div>
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <label className="text-xs text-gray-500">Features / Bullet Points</label>
                        <button
                          type="button"
                          onClick={() => addServiceFeature(sIdx)}
                          className="text-xs text-blue-600 hover:underline"
                        >
                          + Add bullet
                        </button>
                      </div>
                      {srv.features.map((feat, fIdx) => (
                        <div key={fIdx} className="flex items-center gap-2 mb-1.5">
                          <input
                            type="text"
                            value={feat}
                            onChange={(e) => handleServiceFeatureChange(sIdx, fIdx, e.target.value)}
                            className="flex-1 px-3 py-1 bg-white border border-[#e3e2e0] rounded text-xs"
                          />
                          <button
                            type="button"
                            onClick={() => removeServiceFeature(sIdx, fIdx)}
                            className="text-red-400 hover:text-red-600 p-1"
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "faqs" && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-base">FAQs & Guide Accordions</h3>
                  <p className="text-xs text-gray-500">Configure questions, steps, and guide items.</p>
                </div>
                <button
                  type="button"
                  onClick={addFaq}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-[#f7f6f3] border border-[#e3e2e0] rounded-md text-xs font-medium hover:bg-gray-100"
                >
                  <Plus size={14} /> Add FAQ
                </button>
              </div>

              <div className="space-y-4">
                {formData.faqs.map((faq, fIdx) => (
                  <div key={faq.id} className="p-4 border border-[#e3e2e0] rounded-lg bg-[#fafafa] space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-gray-400">FAQ Item #{fIdx + 1}</span>
                      <button
                        type="button"
                        onClick={() => removeFaq(fIdx)}
                        className="text-red-500 hover:text-red-700 p-1"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                    <div>
                      <label className="block text-xs text-gray-500 mb-1">Question / Title</label>
                      <input
                        type="text"
                        value={faq.question}
                        onChange={(e) => handleFaqQuestionChange(fIdx, e.target.value)}
                        className="w-full px-3 py-1.5 bg-white border border-[#e3e2e0] rounded text-sm font-medium"
                      />
                    </div>
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <label className="text-xs text-gray-500">Steps</label>
                        <button
                          type="button"
                          onClick={() => addFaqStep(fIdx)}
                          className="text-xs text-blue-600 hover:underline"
                        >
                          + Add Step
                        </button>
                      </div>
                      {faq.steps.map((st, sIdx) => (
                        <div key={sIdx} className="flex items-center gap-2 mb-1.5">
                          <span className="text-xs text-gray-400">{sIdx + 1}.</span>
                          <input
                            type="text"
                            value={st.text}
                            onChange={(e) => handleFaqStepChange(fIdx, sIdx, e.target.value)}
                            className="flex-1 px-3 py-1 bg-white border border-[#e3e2e0] rounded text-xs"
                          />
                          <button
                            type="button"
                            onClick={() => removeFaqStep(fIdx, sIdx)}
                            className="text-red-400 hover:text-red-600 p-1"
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>
                      ))}
                    </div>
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
                    await onSave(formData);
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
