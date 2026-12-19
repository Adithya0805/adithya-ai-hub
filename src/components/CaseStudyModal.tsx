import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  FlaskConical,
  Github,
  X,
} from "lucide-react";
import type { Project } from "@/data/projects";
import { ProjectVisual } from "./ProjectVisual";
import { TRANSITION_EASE } from "@/lib/motion";

interface CaseStudyModalProps {
  project: Project | null;
  onClose: () => void;
  onPrev?: () => void;
  onNext?: () => void;
  counterLabel?: string;
}

export function CaseStudyModal({
  project,
  onClose,
  onPrev,
  onNext,
  counterLabel,
}: CaseStudyModalProps) {
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (project && scrollRef.current) {
      scrollRef.current.scrollTop = 0;
    }
  }, [project]);

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowLeft" && onPrev) {
        e.preventDefault();
        onPrev();
      } else if (e.key === "ArrowRight" && onNext) {
        e.preventDefault();
        onNext();
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [project, onClose, onPrev, onNext]);

  const statusText = project?.status ?? "Completed";
  const isInProgress = statusText === "In Progress";

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[210] flex items-end justify-center bg-black/80 backdrop-blur-md sm:items-center sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.985 }}
            transition={{ duration: 0.32, ease: TRANSITION_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[92dvh] w-full max-w-4xl flex-col overflow-hidden rounded-t-3xl border border-white/[0.12] bg-[#0B0D12]/95 shadow-[0_32px_100px_rgba(0,0,0,0.75)] sm:max-h-[90vh] sm:rounded-2xl"
          >
            {/* Mobile drag handle indicator */}
            <div className="flex justify-center pt-2.5 sm:hidden" aria-hidden="true">
              <div className="h-1 w-10 rounded-full bg-white/20" />
            </div>

            {/* Sticky Modal Header Bar */}
            <div className="flex shrink-0 items-center justify-between gap-3 border-b border-white/[0.08] bg-[#050608]/80 px-4 py-3 backdrop-blur-md sm:px-6">
              <div className="flex min-w-0 items-center gap-3 font-mono text-[11px] uppercase tracking-[0.1em] text-[#9AA3B5]">
                {counterLabel && (
                  <span className="shrink-0 text-[#F4F6FA] tabular-nums">{counterLabel}</span>
                )}
                {counterLabel && <span className="text-white/20">·</span>}
                <span className="truncate text-[#60A5FA]">{project.category}</span>
                <span className="hidden text-white/20 sm:inline">·</span>
                <span
                  className={`hidden whitespace-nowrap sm:inline ${
                    isInProgress ? "text-[#93C5FD]" : "text-[#D0D7E3]"
                  }`}
                >
                  {statusText}
                </span>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                {onPrev && onNext && (
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={onPrev}
                      aria-label="Previous project"
                      className="flex h-11 w-11 items-center justify-center rounded-lg border border-white/[0.12] bg-[#0B0D12] text-[#D0D7E3] transition-colors hover:border-[#3B82F6] hover:text-[#F4F6FA]"
                    >
                      <ArrowLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={onNext}
                      aria-label="Next project"
                      className="flex h-11 w-11 items-center justify-center rounded-lg border border-white/[0.12] bg-[#0B0D12] text-[#D0D7E3] transition-colors hover:border-[#3B82F6] hover:text-[#F4F6FA]"
                    >
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close case study"
                  className="flex h-11 w-11 items-center justify-center rounded-lg border border-white/[0.14] bg-[#0B0D12] text-[#F4F6FA] transition-colors hover:border-[#3B82F6] hover:text-[#60A5FA]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Scrollable Body */}
            <div
              ref={scrollRef}
              className="flex-1 overflow-y-auto overscroll-contain pb-[max(1.5rem,env(safe-area-inset-bottom))]"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={project.slug}
                  initial={{ opacity: 0, x: 14 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -14 }}
                  transition={{ duration: 0.24, ease: TRANSITION_EASE }}
                >
                  <ProjectVisual
                    src={project.image}
                    alt={project.imageAlt || project.title}
                    title={project.title}
                    subtitle={project.category}
                    aspectClass="aspect-[16/9]"
                    priority
                  />

                  <div className="p-5 sm:p-9">
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs uppercase tracking-[0.08em] text-[#9AA3B5]">
                      <span className={isInProgress ? "text-[#60A5FA]" : "text-[#D0D7E3]"}>
                        {statusText}
                      </span>
                      <span>·</span>
                      <span className="tabular-nums">{project.year}</span>
                      {project.clientWork && (
                        <>
                          <span>·</span>
                          <span>Client Work</span>
                        </>
                      )}
                      {project.metric &&
                        !project.metric.toLowerCase().includes(statusText.toLowerCase()) && (
                          <>
                            <span>·</span>
                            <span className="text-[#F4F6FA]">{project.metric}</span>
                          </>
                        )}
                    </div>

                    <h2
                      id="case-study-title"
                      className="mt-3 font-display text-2xl font-semibold tracking-tight text-[#F4F6FA] sm:text-4xl"
                    >
                      {project.title}
                    </h2>
                    <p className="mt-2.5 max-w-[62ch] text-base leading-relaxed text-[#9AA3B5]">
                      {project.tagline}
                    </p>

                    <div className="mt-8 grid gap-7 border-t border-white/[0.08] pt-7 md:grid-cols-2">
                      <div>
                        <h3 className="font-mono text-xs uppercase tracking-[0.1em] text-[#646E82]">
                          Problem
                        </h3>
                        <p className="mt-2.5 text-sm leading-relaxed text-[#D0D7E3]">
                          {project.problem}
                        </p>
                      </div>
                      <div>
                        <h3 className="font-mono text-xs uppercase tracking-[0.1em] text-[#646E82]">
                          Solution
                        </h3>
                        <p className="mt-2.5 text-sm leading-relaxed text-[#D0D7E3]">
                          {project.solution}
                        </p>
                      </div>
                    </div>

                    {project.architecture && project.architecture.length > 0 && (
                      <div className="mt-8 border-t border-white/[0.08] pt-7">
                        <h3 className="font-mono text-xs uppercase tracking-[0.1em] text-[#646E82]">
                          Architecture &amp; Engineering Decisions
                        </h3>
                        <ul className="mt-4 grid gap-3.5 sm:grid-cols-2">
                          {project.architecture.map((point, idx) => (
                            <li
                              key={point}
                              className="flex gap-3 text-sm leading-relaxed text-[#CBD5E1]"
                            >
                              <span className="pt-0.5 font-mono text-xs text-[#3B82F6] tabular-nums">
                                0{idx + 1}
                              </span>
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    <div className="mt-8 flex flex-col gap-6 border-t border-white/[0.08] pt-7 sm:flex-row sm:items-end sm:justify-between">
                      <div>
                        <h3 className="font-mono text-xs uppercase tracking-[0.1em] text-[#646E82]">
                          Impact &amp; Stack
                        </h3>
                        {project.impact && (
                          <p className="mt-2 max-w-[50ch] text-sm text-[#F4F6FA]">
                            {project.impact}
                          </p>
                        )}
                        <p className="mt-2 font-mono text-xs text-[#9AA3B5]">
                          {project.stack.join(" · ")}
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-3">
                        {project.labTab && (
                          <Link
                            to={`/lab?tab=${project.labTab}`}
                            onClick={onClose}
                            className="btn-primary min-h-[44px] whitespace-nowrap text-sm"
                          >
                            <FlaskConical className="h-4 w-4" />
                            Launch in AI Lab
                          </Link>
                        )}
                        {project.demo && project.demo !== "#" && (
                          <a
                            href={project.demo}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={
                              project.labTab
                                ? "btn-secondary min-h-[44px] whitespace-nowrap text-sm"
                                : "btn-primary min-h-[44px] whitespace-nowrap text-sm"
                            }
                          >
                            {isInProgress ? "Open preview" : "Visit live site"}
                            <ArrowUpRight className="h-4 w-4" />
                          </a>
                        )}
                        {project.github && (
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-secondary min-h-[44px] whitespace-nowrap text-sm"
                          >
                            <Github className="h-4 w-4" />
                            Source
                          </a>
                        )}
                      </div>
                    </div>

                    {onPrev && onNext && (
                      <div className="mt-8 hidden items-center justify-between border-t border-white/[0.06] pt-4 font-mono text-[11px] text-[#646E82] sm:flex">
                        <span>Use arrow keys to browse projects</span>
                        <span>Press Esc to close</span>
                      </div>
                    )}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default CaseStudyModal;
