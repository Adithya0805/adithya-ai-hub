import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { projects, type Project } from "@/data/projects";
import { CaseStudyModal } from "./CaseStudyModal";
import { QuickInquiryModal, type InquiryScope } from "./QuickInquiryModal";
import { ProjectCommandModal } from "./ProjectCommandModal";

interface StudioModalContextValue {
  openInquiry: (scope?: InquiryScope, brief?: string) => void;
  openCommand: () => void;
  openProject: (project: Project, list?: Project[]) => void;
}

const StudioModalContext = createContext<StudioModalContextValue>({
  openInquiry: () => {},
  openCommand: () => {},
  openProject: () => {},
});

export function useStudioModals() {
  return useContext(StudioModalContext);
}

export function StudioModalProvider({ children }: { children: ReactNode }) {
  const [commandOpen, setCommandOpen] = useState(false);
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [inquiryScope, setInquiryScope] = useState<InquiryScope>("Client Website");
  const [inquiryBrief, setInquiryBrief] = useState<string>("");
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [projectList, setProjectList] = useState<Project[]>(projects);

  const openInquiry = useCallback((scope?: InquiryScope, brief?: string) => {
    setCommandOpen(false);
    setActiveProject(null);
    setInquiryScope(scope ?? "Client Website");
    setInquiryBrief(brief ?? "");
    setInquiryOpen(true);
  }, []);

  const openCommand = useCallback(() => {
    setInquiryOpen(false);
    setActiveProject(null);
    setCommandOpen(true);
  }, []);

  const openProject = useCallback((project: Project, list?: Project[]) => {
    setCommandOpen(false);
    setInquiryOpen(false);
    setProjectList(list && list.length > 0 ? list : projects);
    setActiveProject(project);
  }, []);

  useEffect(() => {
    const handleShortcut = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTyping =
        target?.tagName === "INPUT" ||
        target?.tagName === "TEXTAREA" ||
        target?.isContentEditable;

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandOpen((prev) => {
          if (!prev) {
            setInquiryOpen(false);
            setActiveProject(null);
          }
          return !prev;
        });
      } else if (!isTyping && e.key === "/" && !commandOpen && !inquiryOpen && !activeProject) {
        e.preventDefault();
        setCommandOpen(true);
      }
    };

    window.addEventListener("keydown", handleShortcut);
    return () => window.removeEventListener("keydown", handleShortcut);
  }, [commandOpen, inquiryOpen, activeProject]);

  const currentIdx = useMemo(() => {
    if (!activeProject) return -1;
    return projectList.findIndex((p) => p.slug === activeProject.slug);
  }, [activeProject, projectList]);

  const handlePrev = useCallback(() => {
    if (projectList.length < 2 || currentIdx < 0) return;
    const prevIdx = (currentIdx - 1 + projectList.length) % projectList.length;
    setActiveProject(projectList[prevIdx]);
  }, [projectList, currentIdx]);

  const handleNext = useCallback(() => {
    if (projectList.length < 2 || currentIdx < 0) return;
    const nextIdx = (currentIdx + 1) % projectList.length;
    setActiveProject(projectList[nextIdx]);
  }, [projectList, currentIdx]);

  const counterLabel =
    currentIdx >= 0 && projectList.length > 1
      ? `${String(currentIdx + 1).padStart(2, "0")} / ${String(projectList.length).padStart(2, "0")}`
      : undefined;

  const value = useMemo<StudioModalContextValue>(
    () => ({ openInquiry, openCommand, openProject }),
    [openInquiry, openCommand, openProject]
  );

  return (
    <StudioModalContext.Provider value={value}>
      {children}

      <ProjectCommandModal
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
        onSelectProject={openProject}
        onOpenInquiry={() => openInquiry("Client Website")}
      />

      <QuickInquiryModal
        open={inquiryOpen}
        initialScope={inquiryScope}
        initialBrief={inquiryBrief}
        onClose={() => setInquiryOpen(false)}
      />

      <CaseStudyModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
        onPrev={projectList.length > 1 ? handlePrev : undefined}
        onNext={projectList.length > 1 ? handleNext : undefined}
        counterLabel={counterLabel}
      />
    </StudioModalContext.Provider>
  );
}

export default StudioModalProvider;
