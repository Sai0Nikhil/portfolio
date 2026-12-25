"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { PortfolioData } from "@/lib/types";
import { initialPortfolioData } from "@/lib/initialData";
import EditModal from "@/components/EditModal";
import {
  PenLine,
  ExternalLink,
  ChevronDown,
  ChevronRight,
  BookOpen,
  Sparkles,
  FolderGit2,
  Briefcase,
  HelpCircle,
  GraduationCap,
  FlaskConical,
  ScrollText,
  Users,
  Award,
  Languages,
  Mail,
  Phone,
  FileDown,
  BadgeCheck,
} from "lucide-react";

export default function PortfolioPage() {
  const [data, setData] = useState<PortfolioData>(initialPortfolioData);
  const [previousVersion, setPreviousVersion] = useState<PortfolioData | null>(null);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isEditorAuthenticated, setIsEditorAuthenticated] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [saveStatus, setSaveStatus] = useState<string | null>(null);
  const [openFaqs, setOpenFaqs] = useState<Record<string, boolean>>({});

  // Fetch latest data on load
  useEffect(() => {
    async function loadData() {
      try {
        const res = await fetch("/api/portfolio");
        if (res.ok) {
          const json = await res.json();
          if (json.data) {
            setData(json.data);
          }
        }
      } catch (err) {
        console.error("Failed to fetch initial portfolio data:", err);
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
      setPreviousVersion(data);

      const res = await fetch("/api/portfolio", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updated),
      });

      if (res.ok) {
        const result = await res.json();
        setData(result.data || updated);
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
    <main className="min-h-screen bg-white text-[#37352f] py-12 px-6 sm:px-12 md:px-16 selection:bg-[#cde1f8]">
      <div className="max-w-[1080px] mx-auto">
        {/* Page Title & Quick Contact Bar */}
        <div className="mb-8 border-b border-[rgba(55,53,47,0.09)] pb-6">
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-[#37352f] mb-3">
            {data.title}
          </h1>
          <p className="text-xl sm:text-2xl font-medium text-[#37352f]/80 mb-5">
            {data.heading}
          </p>

          <div className="flex flex-wrap items-center gap-3 text-sm text-[#37352f]/85">
            {data.phone && (
              <a
                href={`tel:${data.phone.replace(/\s+/g, "")}`}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#f7f6f3] border border-[rgba(55,53,47,0.09)] hover:border-[rgba(55,53,47,0.3)] transition-colors"
              >
                <Phone size={14} className="text-gray-500" />
                <span>{data.phone}</span>
              </a>
            )}
            {data.email && (
              <a
                href={`mailto:${data.email}`}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#f7f6f3] border border-[rgba(55,53,47,0.09)] hover:border-[rgba(55,53,47,0.3)] transition-colors"
              >
                <Mail size={14} className="text-gray-500" />
                <span>{data.email}</span>
              </a>
            )}
            {data.linkedinUrl && (
              <a
                href={data.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#f7f6f3] border border-[rgba(55,53,47,0.09)] hover:border-[rgba(55,53,47,0.3)] transition-colors"
              >
                <svg className="w-3.5 h-3.5 text-gray-500" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
                <span>{data.linkedinUrl.replace(/^https?:\/\/(www\.)?/, "")}</span>
              </a>
            )}
            {data.githubUrl && (
              <a
                href={data.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#f7f6f3] border border-[rgba(55,53,47,0.09)] hover:border-[rgba(55,53,47,0.3)] transition-colors"
              >
                <svg className="w-3.5 h-3.5 text-gray-500" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" />
                </svg>
                <span>GitHub</span>
              </a>
            )}
            {data.cvUrl && (
              <a
                href={data.cvUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#37352f] text-white font-medium hover:bg-black transition-colors"
              >
                <FileDown size={14} />
                <span>Academic CV (PDF)</span>
              </a>
            )}
          </div>
        </div>

        {/* Research Profile & Hero Column List */}
        <section className="flex flex-col md:flex-row items-center gap-10 md:gap-14 mb-16">
          <div className="flex-1 space-y-4">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#37352f] tracking-tight">
              Research Profile
            </h2>
            {data.introLines.map((line, idx) => (
              <p key={idx} className="text-base sm:text-lg text-[#37352f]/90 leading-relaxed font-normal">
                {line}
              </p>
            ))}

            {data.researchInterests && (
              <div className="mt-4 p-4 rounded-xl bg-[#f7f6f3] border border-[rgba(55,53,47,0.09)]">
                <p className="text-sm sm:text-base text-[#37352f]/90 leading-relaxed">
                  <strong className="font-semibold text-[#37352f]">Research interests: </strong>
                  {data.researchInterests}
                </p>
              </div>
            )}
          </div>

          <div className="w-full md:w-[320px] flex justify-center shrink-0">
            {data.avatarImage && (
              <div className="relative w-68 h-68 sm:w-76 sm:h-76">
                <Image
                  src={data.avatarImage}
                  alt={data.title || "Portfolio avatar"}
                  fill
                  unoptimized
                  className="object-contain"
                  priority
                />
              </div>
            )}
          </div>
        </section>

        {/* Education Section */}
        {data.education && data.education.length > 0 && (
          <section className="mb-16">
            <div className="flex items-center gap-2.5 mb-5">
              <GraduationCap size={24} className="text-[#37352f]/80" />
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">Education</h2>
            </div>

            <div className="space-y-4">
              {data.education.map((edu) => (
                <div
                  key={edu.id}
                  className="p-5 sm:p-6 border border-[rgba(55,53,47,0.12)] rounded-xl bg-[#fafafa]/60"
                >
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-1">
                    <h3 className="text-lg sm:text-xl font-bold text-[#37352f]">
                      {edu.degree}
                    </h3>
                    <span className="text-sm font-mono text-gray-500 shrink-0">{edu.period}</span>
                  </div>
                  <p className="text-sm sm:text-base font-medium text-[#37352f]/75 mb-3">
                    {edu.institution}
                    {edu.gpa ? <span className="ml-2 font-semibold text-[#37352f]">· {edu.gpa}</span> : null}
                  </p>
                  {edu.highlights && edu.highlights.length > 0 && (
                    <ul className="space-y-1.5 text-sm sm:text-base text-[#37352f]/85">
                      {edu.highlights.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="text-gray-400 font-bold">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Research Experience Section */}
        {data.experience && data.experience.length > 0 && (
          <section className="mb-16">
            <div className="flex items-center gap-2.5 mb-5">
              <FlaskConical size={24} className="text-[#37352f]/80" />
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">Research Experience</h2>
            </div>

            <div className="space-y-5">
              {data.experience.map((exp) => (
                <div
                  key={exp.id}
                  className="p-5 sm:p-6 border border-[rgba(55,53,47,0.12)] rounded-xl bg-white shadow-xs"
                >
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-1">
                    <h3 className="text-lg sm:text-xl font-bold text-[#37352f]">
                      {exp.role}
                    </h3>
                    <span className="text-sm font-mono text-gray-500 shrink-0">{exp.period}</span>
                  </div>
                  <p className="text-sm sm:text-base font-medium italic text-[#37352f]/75 mb-3">
                    {exp.organization}
                  </p>
                  {exp.highlights && exp.highlights.length > 0 && (
                    <ul className="space-y-1.5 text-sm sm:text-base text-[#37352f]/85 leading-relaxed">
                      {exp.highlights.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="text-gray-400 font-bold">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Publications Section */}
        {data.research && data.research.length > 0 && (
          <section className="mb-16">
            <div className="flex items-center gap-2.5 mb-3">
              <BookOpen size={24} className="text-[#37352f]/80" />
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">Publications</h2>
            </div>
            <p className="text-sm text-gray-500 mb-5">
              Published research outputs, preprints, and manuscripts in preparation.
            </p>

            <div className="space-y-5">
              {data.research.map((paper) => (
                <div
                  key={paper.id}
                  className="p-5 sm:p-6 border border-[rgba(55,53,47,0.12)] rounded-xl hover:border-[rgba(55,53,47,0.3)] transition-all bg-[#fafafa]/60 shadow-xs"
                >
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-1.5">
                    <h3 className="text-lg sm:text-xl font-bold text-[#37352f] flex items-center gap-2">
                      {paper.title}
                      {paper.link && paper.link !== "#" && (
                        <a
                          href={paper.link}
                          target="_blank"
                          rel="noreferrer"
                          className="text-gray-400 hover:text-blue-600 transition-colors shrink-0"
                        >
                          <ExternalLink size={16} />
                        </a>
                      )}
                    </h3>
                    <span className="text-sm font-mono text-gray-500 shrink-0">{paper.year}</span>
                  </div>

                  <p className="text-sm font-semibold text-emerald-800 mb-2.5">
                    {paper.conferenceOrJournal}
                  </p>

                  <p className="text-base text-[#37352f]/90 mb-4 leading-relaxed">
                    {paper.description}
                  </p>

                  {paper.tags && paper.tags.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {paper.tags.map((tag, tIdx) => (
                        <span
                          key={tIdx}
                          className="text-xs px-2.5 py-1 rounded bg-[rgba(206,205,202,0.45)] text-[#37352f] font-mono font-medium"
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

        {/* Patents Section */}
        {data.patents && data.patents.length > 0 && (
          <section className="mb-16">
            <div className="flex items-center gap-2.5 mb-5">
              <ScrollText size={24} className="text-[#37352f]/80" />
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">Patents</h2>
            </div>

            <div className="space-y-4">
              {data.patents.map((patent) => (
                <div
                  key={patent.id}
                  className="p-5 sm:p-6 border border-[rgba(55,53,47,0.12)] rounded-xl bg-[#fafafa]/60"
                >
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-2">
                    <h3 className="text-lg sm:text-xl font-bold text-[#37352f]">
                      {patent.title}
                    </h3>
                    <span className="text-sm font-mono text-gray-500 shrink-0">{patent.date}</span>
                  </div>
                  <p className="text-sm sm:text-base text-[#37352f]/85 leading-relaxed">
                    {patent.details}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Projects Section */}
        <section className="mb-16">
          <div className="flex items-center gap-2.5 mb-4">
            <FolderGit2 size={24} className="text-[#37352f]/80" />
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">Research & Technical Projects</h2>
          </div>

          <div className="border border-[rgba(55,53,47,0.09)] rounded-xl overflow-x-auto shadow-xs">
            <table className="w-full text-left text-base border-collapse">
              <thead>
                <tr className="bg-[#f7f6f3] border-b border-[rgba(55,53,47,0.09)] text-xs text-gray-500 font-semibold uppercase tracking-wider">
                  <th className="py-3 px-5 font-semibold w-4/12">Project</th>
                  <th className="py-3 px-5 font-semibold w-5/12">Details</th>
                  <th className="py-3 px-5 font-semibold w-3/12">Domain</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[rgba(55,53,47,0.09)]">
                {data.projects.map((proj) => (
                  <tr key={proj.id} className="hover:bg-[#fbfbfa] transition-colors align-top">
                    <td className="py-4 px-5">
                      <div className="font-bold text-[#37352f] flex items-start gap-2.5">
                        <FolderGit2 size={18} className="text-gray-400 shrink-0 mt-1" />
                        <div>
                          <div>{proj.title}</div>
                          {(proj.role || proj.period) && (
                            <div className="text-xs font-normal text-gray-500 mt-1">
                              {[proj.role, proj.period].filter(Boolean).join(" · ")}
                            </div>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-5 text-gray-700 leading-relaxed text-sm sm:text-base">
                      {proj.description}
                    </td>
                    <td className="py-4 px-5">
                      <span className="inline-block px-2.5 py-1 text-xs sm:text-sm bg-[rgba(206,205,202,0.5)] rounded-md font-semibold text-[#37352f]">
                        {proj.service}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Leadership and Service Section */}
        {data.leadership && data.leadership.length > 0 && (
          <section className="mb-16">
            <div className="flex items-center gap-2.5 mb-5">
              <Users size={24} className="text-[#37352f]/80" />
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">Leadership & Service</h2>
            </div>

            <div className="space-y-4">
              {data.leadership.map((item) => (
                <div
                  key={item.id}
                  className="p-5 sm:p-6 border border-[rgba(55,53,47,0.12)] rounded-xl bg-white"
                >
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-1">
                    <h3 className="text-lg sm:text-xl font-bold text-[#37352f]">
                      {item.role}
                    </h3>
                    <span className="text-sm font-mono text-gray-500 shrink-0">{item.period}</span>
                  </div>
                  <p className="text-sm sm:text-base font-medium italic text-[#37352f]/75 mb-3">
                    {item.organization}
                  </p>
                  {item.highlights && item.highlights.length > 0 && (
                    <ul className="space-y-1.5 text-sm sm:text-base text-[#37352f]/85 leading-relaxed">
                      {item.highlights.map((h, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="text-gray-400 font-bold">•</span>
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Technical Skills Section */}
        <section className="mb-16">
          <div className="flex items-center gap-2.5 mb-4">
            <Sparkles size={24} className="text-[#37352f]/80" />
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">Technical Skills</h2>
          </div>

          <div className="border border-[rgba(55,53,47,0.09)] rounded-xl overflow-hidden shadow-xs">
            <div className="bg-[#f7f6f3] px-5 py-3 border-b border-[rgba(55,53,47,0.09)] text-xs font-semibold text-gray-500 uppercase tracking-wider flex items-center gap-2">
              <span className="w-4 h-4 opacity-60">❖</span>
              <span>Skills & Research Areas</span>
            </div>
            <div className="divide-y divide-[rgba(55,53,47,0.09)] bg-white text-base">
              {data.skills.map((skill) => (
                <div
                  key={skill.id}
                  className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 px-5 py-3.5 hover:bg-[#fbfbfa] transition-colors"
                >
                  <div className="flex items-center gap-3 sm:w-56 shrink-0">
                    {skill.icon ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={skill.icon}
                        alt={skill.category || skill.name}
                        className="w-5 h-5 object-contain opacity-90 shrink-0"
                      />
                    ) : (
                      <div className="w-5 h-5 rounded bg-gray-200 shrink-0" />
                    )}
                    {skill.category ? (
                      <span className="font-bold text-[#37352f]">{skill.category}</span>
                    ) : (
                      <span className="font-semibold text-[#37352f]">{skill.name}</span>
                    )}
                  </div>
                  {skill.category && (
                    <span className="text-[#37352f]/85 text-sm sm:text-base leading-relaxed">
                      {skill.name}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Certifications, Honors & Awards, and Languages */}
        {((data.certifications && data.certifications.length > 0) ||
          (data.honors && data.honors.length > 0) ||
          (data.languages && data.languages.length > 0)) && (
          <section className="mb-16 grid grid-cols-1 md:grid-cols-2 gap-6">
            {data.certifications && data.certifications.length > 0 && (
              <div className="p-6 border border-[rgba(55,53,47,0.12)] rounded-xl bg-[#fafafa]/60">
                <div className="flex items-center gap-2 mb-4">
                  <BadgeCheck size={20} className="text-[#37352f]/80" />
                  <h2 className="text-xl font-bold tracking-tight">Certifications</h2>
                </div>
                <ul className="space-y-2 text-sm sm:text-base text-[#37352f]/85">
                  {data.certifications.map((cert, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-gray-400 font-bold">•</span>
                      <span>{cert}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {data.honors && data.honors.length > 0 && (
              <div className="p-6 border border-[rgba(55,53,47,0.12)] rounded-xl bg-[#fafafa]/60">
                <div className="flex items-center gap-2 mb-4">
                  <Award size={20} className="text-[#37352f]/80" />
                  <h2 className="text-xl font-bold tracking-tight">Honors & Awards</h2>
                </div>
                <ul className="space-y-2 text-sm sm:text-base text-[#37352f]/85">
                  {data.honors.map((honor, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-gray-400 font-bold">•</span>
                      <span>{honor}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {data.languages && data.languages.length > 0 && (
              <div className="md:col-span-2 p-6 border border-[rgba(55,53,47,0.12)] rounded-xl bg-white">
                <div className="flex items-center gap-2 mb-3">
                  <Languages size={20} className="text-[#37352f]/80" />
                  <h2 className="text-xl font-bold tracking-tight">Languages</h2>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {data.languages.map((lang, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 rounded-md bg-[#f7f6f3] border border-[rgba(55,53,47,0.09)] text-sm sm:text-base font-medium text-[#37352f]"
                    >
                      {lang}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </section>
        )}

        {/* Services & Pricing Section (Optional) */}
        {data.services && data.services.length > 0 && (
          <section className="mb-16">
            <div className="flex items-center gap-2.5 mb-3">
              <Briefcase size={24} className="text-[#37352f]/80" />
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">Services</h2>
            </div>

            <div className="border border-[rgba(55,53,47,0.09)] rounded-xl overflow-x-auto shadow-xs">
              <table className="w-full text-left text-base border-collapse">
                <thead>
                  <tr className="border-b border-[rgba(55,53,47,0.09)] bg-[#f7f6f3]">
                    <th className="py-4 px-5 w-1/4 font-semibold text-gray-600">Plan</th>
                    {data.services.map((srv, idx) => (
                      <th key={idx} className="py-4 px-5 font-bold text-lg text-[#37352f]">
                        {srv.name}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[rgba(55,53,47,0.09)]">
                  <tr>
                    <td className="py-4 px-5 font-semibold text-gray-600 align-top">Description</td>
                    {data.services.map((srv, idx) => (
                      <td key={idx} className="py-4 px-5 text-gray-700 align-top text-sm sm:text-base leading-relaxed">
                        {srv.description}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-4 px-5 font-semibold text-gray-600 align-top">Pricing</td>
                    {data.services.map((srv, idx) => (
                      <td key={idx} className="py-4 px-5 font-bold text-[#37352f] align-top text-base">
                        {srv.pricing}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-4 px-5 font-semibold text-gray-600 align-top">Features</td>
                    {data.services.map((srv, idx) => (
                      <td key={idx} className="py-4 px-5 align-top">
                        <ul className="space-y-1.5">
                          {srv.features.map((f, fIdx) => (
                            <li key={fIdx} className="text-gray-700 flex items-start gap-2 text-sm sm:text-base">
                              <span className="text-gray-400 font-bold">•</span>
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
        )}

        {/* Let’s Work Together Contact Section */}
        <section className="mb-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center p-8 rounded-2xl border border-[rgba(55,53,47,0.09)] bg-[#fbfbfa] shadow-xs">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-3 text-[#37352f]">
                Get in Touch
              </h2>
              <p className="text-base text-gray-600 leading-relaxed mb-4">
                {data.contactText}
              </p>
            </div>
            <div className="flex flex-wrap justify-start md:justify-end gap-3">
              <a
                href={data.contactLink}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2.5 px-6 py-3 bg-white border border-[#d3d1cb] hover:border-black rounded-xl text-sm font-semibold text-[#37352f] shadow-xs hover:shadow-sm transition-all"
              >
                <span>{data.contactButtonText || data.contactLink}</span>
                <ExternalLink size={16} className="opacity-70" />
              </a>
            </div>
          </div>
        </section>

        {/* FAQs Callout Accordion (Optional) */}
        {data.faqs && data.faqs.length > 0 && (
          <section className="mb-24">
            <div className="bg-[rgba(240,239,237,1)] border border-[rgba(55,53,47,0.09)] rounded-2xl p-7 sm:p-8">
              <h3 className="font-bold text-lg sm:text-xl text-[#37352f] mb-3 flex items-center gap-2.5">
                <HelpCircle size={22} />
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
                        className="w-full flex items-center justify-between text-left font-semibold text-base sm:text-lg hover:text-black py-1.5"
                      >
                        <span className="flex items-center gap-2.5">
                          {isOpen ? <ChevronDown size={18} /> : <ChevronRight size={18} />}
                          {faq.question}
                        </span>
                      </button>

                      {isOpen && (
                        <div className="pl-7 pt-3 space-y-3">
                          <ol className="list-decimal list-outside space-y-2.5 text-base text-gray-700">
                            {faq.steps.map((st, sIdx) => (
                              <li key={sIdx} className="pl-1 leading-relaxed">
                                <p className="mb-2">{st.text}</p>
                                {st.image && (
                                  <div className="my-3 border border-[rgba(55,53,47,0.12)] rounded-lg overflow-hidden max-w-xl bg-white p-1">
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img
                                      src={st.image}
                                      alt="Step illustration"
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
        )}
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
      {isEditOpen && (
        <EditModal
          onClose={() => setIsEditOpen(false)}
          data={data}
          previousVersion={previousVersion}
          onSave={handleSave}
          onRollback={handleRollback}
          isSaving={isSaving}
          saveStatus={saveStatus}
          isAuthenticated={isEditorAuthenticated}
          onAuthenticate={() => setIsEditorAuthenticated(true)}
        />
      )}
    </main>
  );
}
