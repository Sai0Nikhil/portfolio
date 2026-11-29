"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { PortfolioData } from "@/lib/types";
import { initialPortfolioData } from "@/lib/initialData";
import EditModal from "@/components/EditModal";
import {
  PenLine,
  Database,
  ExternalLink,
  ChevronDown,
  ChevronRight,
  BookOpen,
  Sparkles,
  Layers,
  FolderGit2,
  Briefcase,
  HelpCircle,
  FileText
} from "lucide-react";

export default function PortfolioPage() {
  const [data, setData] = useState<PortfolioData>(initialPortfolioData);
  const [previousVersion, setPreviousVersion] = useState<PortfolioData | null>(null);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [saveStatus, setSaveStatus] = useState<string | null>(null);
  const [dataSource, setDataSource] = useState<string>("loading");
  const [openFaqs, setOpenFaqs] = useState<Record<string, boolean>>({
    faq1: true,
    faq2: true,
  });

  // Fetch latest data on load
  useEffect(() => {
    async function loadData() {
      try {
        const res = await fetch("/api/portfolio");
        if (res.ok) {
          const json = await res.json();
          if (json.data) {
            setData(json.data);
            setDataSource(json.source || "mongodb");
          }
        }
      } catch (err) {
        console.error("Failed to fetch initial portfolio data:", err);
        setDataSource("local-fallback");
      }
    }
    loadData();
  }, []);

  const toggleFaq = (id: string) => {
    setOpenFaqs((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleSave = async (updated: PortfolioData) => {
    setIsSaving(true);
    setSaveStatus(null);
    try {
      // Keep previous version in state for immediate rollback
      setPreviousVersion(data);

      const res = await fetch("/api/portfolio", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updated),
      });

      if (res.ok) {
        const result = await res.json();
        // Immediately reflect in UI with no time lapse
        setData(result.data || updated);
        setDataSource(result.source || "mongodb");
        setSaveStatus("Saved & synced successfully!");
        setTimeout(() => {
          setSaveStatus(null);
          setIsEditOpen(false);
        }, 800);
      } else {
        alert("Failed to save changes to the server.");
      }
    } catch (err) {
      console.error("Error saving data:", err);
      // Still apply to immediate UI for smooth experience
      setData(updated);
      setSaveStatus("Saved locally (offline mode)");
      setTimeout(() => {
        setSaveStatus(null);
        setIsEditOpen(false);
      }, 1000);
    } finally {
      setIsSaving(false);
    }
  };

  const handleRollback = async () => {
    if (!previousVersion) return;
    const toRestore = previousVersion;
    setData(toRestore);
    try {
      await fetch("/api/portfolio", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(toRestore),
      });
      setSaveStatus("Rolled back to previous version!");
      setTimeout(() => setSaveStatus(null), 2000);
    } catch (e) {
      console.warn("Rollback network call failed, local state restored", e);
    }
  };

  return (
    <main className="min-h-screen bg-white text-[#37352f] py-10 px-6 sm:px-12 md:px-16 selection:bg-[#cde1f8]">
      <div className="max-w-[900px] mx-auto">
        {/* Top bar info */}
        <header className="mb-10 flex items-center justify-between border-b border-[rgba(55,53,47,0.08)] pb-4">
          <div className="flex items-center gap-2 text-xs text-gray-500 font-mono">
            <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>Live Portfolio</span>
            <span className="text-gray-300">•</span>
            <span className="flex items-center gap-1 bg-[#f7f6f3] px-2 py-0.5 rounded text-[11px] border border-[rgba(55,53,47,0.09)]">
              <Database size={12} className={dataSource === "mongodb" ? "text-emerald-600" : "text-amber-500"} />
              {dataSource === "mongodb" ? "MongoDB Connected" : "Local / Zero-Config Mode"}
            </span>
          </div>

          {previousVersion && (
            <button
              onClick={handleRollback}
              className="text-xs text-gray-600 hover:text-black underline flex items-center gap-1"
            >
              Rollback to previous version
            </button>
          )}
        </header>

        {/* Page Title */}
        <div className="mb-6">
          <h1 className="text-4xl sm:text-[2.5rem] font-bold tracking-tight text-[#37352f]">
            {data.title}
          </h1>
        </div>

        {/* Hero Column List */}
        <section className="flex flex-col md:flex-row items-center gap-8 md:gap-12 mb-12">
          <div className="flex-1 space-y-4">
            <h2 className="text-2xl sm:text-[1.75rem] font-semibold text-[#37352f] leading-tight">
              {data.heading}
            </h2>
            {data.introLines.map((line, idx) => (
              <p key={idx} className="text-base text-[#37352f] leading-relaxed">
                {line}
              </p>
            ))}
          </div>

          <div className="w-full md:w-[288px] flex justify-center shrink-0">
            {data.avatarImage && (
              <div className="relative w-64 h-64 sm:w-72 sm:h-72">
                <Image
                  src={data.avatarImage}
                  alt="Portfolio avatar"
                  fill
                  className="object-contain"
                  priority
                />
              </div>
            )}
          </div>
        </section>

        {/* Research & Publications Section */}
        {data.research && data.research.length > 0 && (
          <section className="mb-14">
            <div className="flex items-center gap-2 mb-3">
              <BookOpen size={20} className="text-[#37352f]/70" />
              <h2 className="text-2xl font-semibold tracking-tight">Research & Publications</h2>
            </div>
            <p className="text-xs text-gray-500 mb-4">
              Academic contributions, preprints, and research work in distributed systems and HCI.
            </p>

            <div className="space-y-4">
              {data.research.map((paper) => (
                <div
                  key={paper.id}
                  className="p-4 border border-[rgba(55,53,47,0.12)] rounded-lg hover:border-[rgba(55,53,47,0.3)] transition-all bg-[#fafafa]/50"
                >
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-1">
                    <h3 className="text-base font-semibold text-[#37352f] flex items-center gap-2">
                      {paper.title}
                      {paper.link && paper.link !== "#" && (
                        <a
                          href={paper.link}
                          target="_blank"
                          rel="noreferrer"
                          className="text-gray-400 hover:text-blue-600 transition-colors"
                        >
                          <ExternalLink size={14} />
                        </a>
                      )}
                    </h3>
                    <span className="text-xs font-mono text-gray-500">{paper.year}</span>
                  </div>

                  <p className="text-xs font-medium text-emerald-800 mb-2">
                    {paper.conferenceOrJournal}
                  </p>

                  <p className="text-sm text-[#37352f]/85 mb-3 leading-relaxed">
                    {paper.description}
                  </p>

                  {paper.tags && paper.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {paper.tags.map((tag, tIdx) => (
                        <span
                          key={tIdx}
                          className="text-[11px] px-2 py-0.5 rounded bg-[rgba(206,205,202,0.4)] text-[#37352f] font-mono"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Skills Section */}
        <section className="mb-14">
          <div className="flex items-center gap-2 mb-3">
            <Sparkles size={20} className="text-[#37352f]/70" />
            <h2 className="text-2xl font-semibold tracking-tight">Skills</h2>
          </div>

          <div className="border border-[rgba(55,53,47,0.09)] rounded-lg overflow-hidden">
            <div className="bg-[#f7f6f3] px-4 py-2 border-b border-[rgba(55,53,47,0.09)] text-xs font-medium text-gray-500 uppercase tracking-wider flex items-center gap-2">
              <span className="w-3.5 h-3.5 opacity-60">❖</span>
              <span>Name</span>
            </div>
            <div className="divide-y divide-[rgba(55,53,47,0.09)] bg-white text-sm">
              {data.skills.map((skill) => (
                <div
                  key={skill.id}
                  className="flex items-center gap-3 px-4 py-2.5 hover:bg-[#fbfbfa] transition-colors"
                >
                  {skill.icon ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={skill.icon}
                      alt={skill.name}
                      className="w-4 h-4 object-contain opacity-80"
                    />
                  ) : (
                    <div className="w-4 h-4 rounded bg-gray-200" />
                  )}
                  <span className="font-medium text-[#37352f]">{skill.name}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section className="mb-14">
          <div className="flex items-center gap-2 mb-3">
            <FolderGit2 size={20} className="text-[#37352f]/70" />
            <h2 className="text-2xl font-semibold tracking-tight">Projects</h2>
          </div>

          <div className="border border-[rgba(55,53,47,0.09)] rounded-lg overflow-x-auto">
            <table className="w-full text-left text-sm border-collapse">
              <thead>
                <tr className="bg-[#f7f6f3] border-b border-[rgba(55,53,47,0.09)] text-xs text-gray-500">
                  <th className="py-2.5 px-4 font-normal w-5/12">Name</th>
                  <th className="py-2.5 px-4 font-normal w-4/12">Text</th>
                  <th className="py-2.5 px-4 font-normal w-3/12">Service</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[rgba(55,53,47,0.09)]">
                {data.projects.map((proj) => (
                  <tr key={proj.id} className="hover:bg-[#fbfbfa] transition-colors">
                    <td className="py-3 px-4 font-medium flex items-center gap-2">
                      <FolderGit2 size={16} className="text-gray-400 shrink-0" />
                      <span>{proj.title}</span>
                    </td>
                    <td className="py-3 px-4 text-gray-600 leading-normal">
                      {proj.description}
                    </td>
                    <td className="py-3 px-4">
                      <span className="inline-block px-2 py-0.5 text-xs bg-[rgba(206,205,202,0.5)] rounded font-medium text-[#37352f]">
                        {proj.service}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Services & Pricing Section */}
        <section className="mb-14">
          <div className="flex items-center gap-2 mb-3">
            <Briefcase size={20} className="text-[#37352f]/70" />
            <h2 className="text-2xl font-semibold tracking-tight">Services</h2>
          </div>

          <div className="border border-[rgba(55,53,47,0.09)] rounded-lg overflow-x-auto">
            <table className="w-full text-left text-sm border-collapse">
              <thead>
                <tr className="border-b border-[rgba(55,53,47,0.09)] bg-[#f7f6f3]">
                  <th className="py-3 px-4 w-1/4 font-semibold text-gray-600">Plan</th>
                  {data.services.map((srv, idx) => (
                    <th key={idx} className="py-3 px-4 font-bold text-[#37352f]">
                      {srv.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[rgba(55,53,47,0.09)]">
                <tr>
                  <td className="py-3 px-4 font-semibold text-gray-600 align-top">Description</td>
                  {data.services.map((srv, idx) => (
                    <td key={idx} className="py-3 px-4 text-gray-700 align-top">
                      {srv.description}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3 px-4 font-semibold text-gray-600 align-top">Pricing</td>
                  {data.services.map((srv, idx) => (
                    <td key={idx} className="py-3 px-4 font-semibold text-[#37352f] align-top">
                      {srv.pricing}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3 px-4 font-semibold text-gray-600 align-top">Features</td>
                  {data.services.map((srv, idx) => (
                    <td key={idx} className="py-3 px-4 align-top">
                      <ul className="space-y-1">
                        {srv.features.map((f, fIdx) => (
                          <li key={fIdx} className="text-gray-700 flex items-start gap-1.5">
                            <span className="text-gray-400">•</span>
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Let's Work Together Contact Section */}
        <section className="mb-14">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center p-6 rounded-xl border border-[rgba(55,53,47,0.09)] bg-[#fbfbfa]">
            <div>
              <h2 className="text-2xl font-bold tracking-tight mb-2 text-[#37352f]">
                Let’s Work Together
              </h2>
              <p className="text-sm text-gray-600 leading-relaxed mb-4">
                {data.contactText}
              </p>
            </div>
            <div className="flex justify-start md:justify-end">
              <a
                href={data.contactLink}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-white border border-[#d3d1cb] hover:border-black rounded-lg text-xs font-mono text-[#37352f] shadow-xs hover:shadow-sm transition-all"
              >
                <span>{data.contactButtonText || data.contactLink}</span>
                <ExternalLink size={14} className="opacity-70" />
              </a>
            </div>
          </div>
        </section>

        {/* FAQs Callout Accordion */}
        <section className="mb-20">
          <div className="bg-[rgba(240,239,237,1)] border border-[rgba(55,53,47,0.09)] rounded-xl p-6">
            <h3 className="font-bold text-base text-[#37352f] mb-3 flex items-center gap-2">
              <HelpCircle size={18} />
              FAQs
            </h3>
            <hr className="border-t border-[rgba(55,53,47,0.09)] my-4" />

            <div className="space-y-4">
              {data.faqs.map((faq) => {
                const isOpen = !!openFaqs[faq.id];
                return (
                  <div key={faq.id} className="border-b border-[rgba(55,53,47,0.08)] pb-4 last:border-b-0">
                    <button
                      onClick={() => toggleFaq(faq.id)}
                      className="w-full flex items-center justify-between text-left font-semibold text-sm hover:text-black py-1"
                    >
                      <span className="flex items-center gap-2">
                        {isOpen ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                        {faq.question}
                      </span>
                    </button>

                    {isOpen && (
                      <div className="pl-6 pt-3 space-y-3">
                        <ol className="list-decimal list-outside space-y-2 text-sm text-gray-700">
                          {faq.steps.map((st, sIdx) => (
                            <li key={sIdx} className="pl-1">
                              <p className="mb-2">{st.text}</p>
                              {st.image && (
                                <div className="my-2 border border-[rgba(55,53,47,0.12)] rounded overflow-hidden max-w-lg bg-white p-1">
                                  {/* eslint-disable-next-line @next/next/no-img-element */}
                                  <img
                                    src={st.image}
                                    alt={`Step illustration`}
                                    className="w-full h-auto rounded"
                                  />
                                </div>
                              )}
                            </li>
                          ))}
                        </ol>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </div>

      {/* Floating Edit Pen Button at the VERY BOTTOM LEFT */}
      <div className="fixed bottom-6 left-6 z-40 flex items-center gap-3">
        <button
          onClick={() => setIsEditOpen(true)}
          className="group relative flex items-center justify-center w-13 h-13 rounded-full bg-black text-white shadow-xl hover:bg-neutral-800 hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer focus:outline-hidden"
          title="Edit Portfolio & Research Live (Syncs with MongoDB)"
        >
          <PenLine size={22} className="group-hover:rotate-12 transition-transform duration-200" />
          <span className="absolute left-16 px-3 py-1.5 bg-black/90 text-white text-xs rounded-md whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-200 shadow-md">
            Click to edit entire portfolio live
          </span>
        </button>
      </div>

      {/* Live Content Editor Modal */}
      <EditModal
        isOpen={isEditOpen}
        onClose={() => setIsEditOpen(false)}
        data={data}
        previousVersion={previousVersion}
        onSave={handleSave}
        onRollback={handleRollback}
        isSaving={isSaving}
        saveStatus={saveStatus}
      />
    </main>
  );
}
