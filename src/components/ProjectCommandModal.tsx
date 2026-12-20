import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Compass,
  FlaskConical,
  FolderGit2,
  Globe,
  Mail,
  Search,
  X,
} from "lucide-react";
import { projects, type Project } from "@/data/projects";
import { filterProjectsByQuery } from "@/lib/projectFilters";
import { TRANSITION_EASE } from "@/lib/motion";

type PaletteItem = {
  id: string;
  group: "Actions" | "Pages" | "Client Sites" | "Case Studies" | "AI Lab";
  title: string;
  subtitle: string;
  meta?: string;
  external?: boolean;
  onSelect: () => void;
};

interface ProjectCommandModalProps {
  open: boolean;
  onClose: () => void;
  onSelectProject: (project: Project, list: Project[]) => void;
  onOpenInquiry: () => void;
}

const STATIC_PAGES = [
  { id: "page-home", title: "Home", subtitle: "Studio showcase & recent client work", to: "/" },
  { id: "page-work", title: "Work", subtitle: "All shipped systems & client platforms", to: "/work" },
  { id: "page-lab", title: "AI Lab", subtitle: "Interactive browser sandboxes", to: "/lab" },
  { id: "page-services", title: "Services", subtitle: "Advisory, architecture & product builds", to: "/services" },
  { id: "page-writing", title: "Writing", subtitle: "Technical essays & engineering logs", to: "/blog" },
  { id: "page-about", title: "About", subtitle: "Background, stack & engineering philosophy", to: "/about" },
  { id: "page-contact", title: "Contact", subtitle: "Full inquiry page & direct channels", to: "/contact" },
];

const LAB_TOOLS = [
  { id: "lab-summarizer", title: "Smart Summarizer & Study Helper", subtitle: "Summarize notes/PDFs, extract dates & flashcards (Free)", to: "/lab?tab=everyday&tool=summarizer" },
  { id: "lab-polisher", title: "Message & Email Polisher", subtitle: "Clean drafts for Email, WhatsApp & leave letters (Free)", to: "/lab?tab=everyday&tool=polisher" },
  { id: "lab-finance", title: "Loan EMI & Bill Splitter", subtitle: "Exact EMI schedule & WhatsApp expense splits (Free)", to: "/lab?tab=everyday&tool=finance" },
  { id: "lab-mediguard", title: "MediGuard Multi-Agent Sandbox", subtitle: "5-agent clinical triage graph", to: "/lab?tab=mediguard" },
  { id: "lab-resume", title: "ATS Resume Scanner & Editor", subtitle: "Parse PDF/DOCX & optimize keywords", to: "/lab/resume-editor" },
  { id: "lab-skillspeak", title: "SkillSpeak JD Matcher", subtitle: "Tamil NLP & stack alignment", to: "/lab?tab=skillspeak" },
  { id: "lab-prompts", title: "System Prompt Studio", subtitle: "XML, JSON Schema & ReAct compiler", to: "/lab?tab=prompts" },
];

export function ProjectCommandModal({
  open,
  onClose,
  onSelectProject,
  onOpenInquiry,
}: ProjectCommandModalProps) {
  const navigate = useNavigate();
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);

  const items = useMemo<PaletteItem[]>(() => {
    const q = query.trim().toLowerCase();
    const matchedProjects = filterProjectsByQuery(projects, query);

    const actions: PaletteItem[] = [
      {
        id: "action-inquiry",
        group: "Actions" as const,
        title: "Start a project",
        subtitle: "Open quick project brief modal",
        meta: "Popup",
        onSelect: () => {
          onClose();
          onOpenInquiry();
        },
      },
    ].filter(
      (item) =>
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        "inquiry contact hire email whatsapp".includes(q)
    );

    const clientLinks: PaletteItem[] = matchedProjects
      .filter((p) => p.recentClient && p.demo && p.demo !== "#")
      .map((p) => ({
        id: `live-${p.slug}`,
        group: "Client Sites" as const,
        title: p.title,
        subtitle: p.demo!.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, ""),
        meta: p.status ?? "Completed",
        external: true,
        onSelect: () => {
          onClose();
          onSelectProject(p, projects);
        },
      }));

    const caseStudies: PaletteItem[] = matchedProjects.slice(0, 8).map((p) => ({
      id: `proj-${p.slug}`,
      group: "Case Studies" as const,
      title: p.title,
      subtitle: p.tagline,
      meta: p.status ?? "Completed",
      onSelect: () => {
        onClose();
        onSelectProject(p, matchedProjects);
      },
    }));

    const labItems: PaletteItem[] = LAB_TOOLS.filter(
      (t) =>
        !q ||
        t.title.toLowerCase().includes(q) ||
        t.subtitle.toLowerCase().includes(q) ||
        "ai lab sandbox tool".includes(q)
    ).map((t) => ({
      id: t.id,
      group: "AI Lab" as const,
      title: t.title,
      subtitle: t.subtitle,
      meta: "Interactive",
      onSelect: () => {
        onClose();
        navigate(t.to);
      },
    }));

    const pageItems: PaletteItem[] = STATIC_PAGES.filter(
      (p) => !q || p.title.toLowerCase().includes(q) || p.subtitle.toLowerCase().includes(q)
    ).map((p) => ({
      id: p.id,
      group: "Pages" as const,
      title: p.title,
      subtitle: p.subtitle,
      onSelect: () => {
        onClose();
        navigate(p.to);
      },
    }));

    return [...actions, ...clientLinks, ...caseStudies, ...labItems, ...pageItems];
  }, [query, navigate, onClose, onSelectProject, onOpenInquiry]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, open]);

  useEffect(() => {
    if (!open) return;
    setQuery("");
    const timer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 30);
    return () => {
      window.clearTimeout(timer);
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIndex((prev) => (items.length ? (prev + 1) % items.length : 0));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIndex((prev) => (items.length ? (prev - 1 + items.length) % items.length : 0));
      } else if (e.key === "Enter" && items[activeIndex]) {
        e.preventDefault();
        items[activeIndex].onSelect();
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [open, onClose, items, activeIndex]);

  const groupIcon = (group: PaletteItem["group"]) => {
    switch (group) {
      case "Actions":
        return Mail;
      case "Client Sites":
        return Globe;
      case "Case Studies":
        return FolderGit2;
      case "AI Lab":
        return FlaskConical;
      default:
        return Compass;
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Quick studio jump palette"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
          className="fixed inset-0 z-[230] flex items-start justify-center bg-black/80 px-3 pt-12 backdrop-blur-md sm:px-6 sm:pt-[11vh]"
        >
          <motion.div
            initial={{ opacity: 0, y: -14, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.985 }}
            transition={{ duration: 0.22, ease: TRANSITION_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[78dvh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-white/[0.14] bg-[#0B0D12]/95 shadow-[0_32px_100px_rgba(0,0,0,0.8)]"
          >
            {/* Search Input Header */}
            <div className="flex shrink-0 items-center gap-3 border-b border-white/[0.08] bg-[#050608]/80 px-4 py-3 sm:px-5">
              <Search className="h-4 w-4 shrink-0 text-[#60A5FA]" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search projects, clients (Meei, Focus Feed, BE BLUSH), pages, or lab tools..."
                aria-label="Search studio"
                className="h-10 flex-1 bg-transparent text-sm text-[#F4F6FA] placeholder:text-[#646E82] focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close quick jump"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-white/[0.1] bg-[#0B0D12] text-[#9AA3B5] transition-colors hover:border-[#3B82F6] hover:text-[#F4F6FA]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Results List */}
            <div className="flex-1 overflow-y-auto overscroll-contain p-2 sm:p-3">
              {items.length === 0 ? (
                <div className="px-4 py-12 text-center">
                  <p className="text-sm text-[#9AA3B5]">No matches for &ldquo;{query}&rdquo;.</p>
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    className="mt-3 min-h-[44px] font-mono text-xs text-[#60A5FA] hover:text-[#93C5FD]"
                  >
                    Reset search
                  </button>
                </div>
              ) : (
                <ul role="listbox" className="space-y-0.5">
                  {items.map((item, idx) => {
                    const prevGroup = idx > 0 ? items[idx - 1].group : null;
                    const showHeader = item.group !== prevGroup;
                    const Icon = groupIcon(item.group);
                    const isActive = idx === activeIndex;

                    return (
                      <li key={item.id}>
                        {showHeader && (
                          <p className="px-3 pb-1.5 pt-3 font-mono text-[10px] uppercase tracking-[0.12em] text-[#646E82]">
                            {item.group}
                          </p>
                        )}
                        <button
                          type="button"
                          role="option"
                          aria-selected={isActive}
                          onMouseEnter={() => setActiveIndex(idx)}
                          onClick={item.onSelect}
                          className={`flex min-h-[52px] w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition-colors ${
                            isActive
                              ? "bg-[#2563EB]/20 text-[#F4F6FA]"
                              : "text-[#D0D7E3] hover:bg-white/[0.04]"
                          }`}
                        >
                          <div className="flex min-w-0 items-center gap-3">
                            <div
                              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border ${
                                isActive
                                  ? "border-[#3B82F6]/60 bg-[#2563EB]/20 text-[#60A5FA]"
                                  : "border-white/[0.08] bg-[#050608] text-[#9AA3B5]"
                              }`}
                            >
                              <Icon className="h-4 w-4" />
                            </div>
                            <div className="min-w-0">
                              <p className="truncate text-sm font-medium text-[#F4F6FA]">
                                {item.title}
                              </p>
                              <p className="truncate text-xs text-[#9AA3B5]">{item.subtitle}</p>
                            </div>
                          </div>

                          <div className="flex shrink-0 items-center gap-2">
                            {item.meta && (
                              <span
                                className={`hidden font-mono text-[10px] uppercase tracking-[0.08em] sm:inline ${
                                  item.meta === "In Progress"
                                    ? "text-[#60A5FA]"
                                    : "text-[#646E82]"
                                }`}
                              >
                                {item.meta}
                              </span>
                            )}
                            <ArrowUpRight
                              className={`h-4 w-4 ${
                                isActive ? "text-[#60A5FA]" : "text-[#646E82]"
                              }`}
                            />
                          </div>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            {/* Footer Hints */}
            <div className="hidden shrink-0 items-center justify-between border-t border-white/[0.08] bg-[#050608]/80 px-5 py-2.5 font-mono text-[11px] text-[#646E82] sm:flex">
              <span>Navigate with arrow keys · Enter to open</span>
              <span>Esc to close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default ProjectCommandModal;
