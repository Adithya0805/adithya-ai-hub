import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, CheckCircle2, Mail, X } from "lucide-react";
import { z } from "zod";
import { TRANSITION_EASE } from "@/lib/motion";

export type InquiryScope =
  | "AI Product"
  | "Client Website"
  | "Multi-Agent / RAG"
  | "Consultation";

const SCOPES: InquiryScope[] = [
  "AI Product",
  "Client Website",
  "Multi-Agent / RAG",
  "Consultation",
];

const inquirySchema = z.object({
  name: z.string().trim().min(2, "Please enter your name."),
  email: z.string().trim().email("Please enter a valid email address."),
  scope: z.enum(["AI Product", "Client Website", "Multi-Agent / RAG", "Consultation"]),
  brief: z.string().trim().min(12, "Share a short summary (at least 12 characters)."),
});

interface QuickInquiryModalProps {
  open: boolean;
  initialScope?: InquiryScope;
  initialBrief?: string;
  onClose: () => void;
}

export function QuickInquiryModal({
  open,
  initialScope = "Client Website",
  initialBrief = "",
  onClose,
}: QuickInquiryModalProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [scope, setScope] = useState<InquiryScope>(initialScope);
  const [brief, setBrief] = useState(initialBrief);
  const [errors, setErrors] = useState<Partial<Record<"name" | "email" | "brief", string>>>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (open) {
      setScope(initialScope);
      if (initialBrief) {
        setBrief(initialBrief);
        setSubmitted(false);
      }
      setErrors({});
    }
  }, [open, initialScope, initialBrief]);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [open, onClose]);

  const handleResetAndClose = () => {
    setSubmitted(false);
    setErrors({});
    onClose();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = inquirySchema.safeParse({ name, email, scope, brief });
    if (!result.success) {
      const nextErrors: Partial<Record<"name" | "email" | "brief", string>> = {};
      for (const issue of result.error.issues) {
        const key = issue.path[0];
        if (key === "name" || key === "email" || key === "brief") {
          nextErrors[key] = issue.message;
        }
      }
      setErrors(nextErrors);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  const mailtoHref = `mailto:adithyaadhi0805@gmail.com?subject=${encodeURIComponent(
    `[${scope}] Project inquiry from ${name || "New Client"}`
  )}&body=${encodeURIComponent(
    `Name: ${name}\nEmail: ${email}\nScope: ${scope}\n\nProject Brief:\n${brief}`
  )}`;

  const whatsappHref = `https://wa.me/918825714576?text=${encodeURIComponent(
    `Hi Adithya, I'm ${name} (${email}). I'd like to discuss a ${scope} project:\n\n${brief}`
  )}`;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="quick-inquiry-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={handleResetAndClose}
          className="fixed inset-0 z-[220] flex items-end justify-center bg-black/80 backdrop-blur-md sm:items-center sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.985 }}
            transition={{ duration: 0.3, ease: TRANSITION_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[92dvh] w-full max-w-xl overflow-y-auto overscroll-contain rounded-t-3xl border border-white/[0.12] bg-[#0B0D12]/95 pb-[max(1.5rem,env(safe-area-inset-bottom))] shadow-[0_32px_100px_rgba(0,0,0,0.78)] sm:max-h-[90vh] sm:rounded-2xl sm:pb-0"
          >
            {/* Mobile grab bar */}
            <div className="flex justify-center pt-2.5 sm:hidden" aria-hidden="true">
              <div className="h-1 w-10 rounded-full bg-white/20" />
            </div>

            <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] px-5 py-4 sm:px-7 sm:py-5">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#60A5FA]">
                  Start a project
                </p>
                <h2
                  id="quick-inquiry-title"
                  className="mt-1 font-display text-2xl font-semibold tracking-tight text-[#F4F6FA]"
                >
                  Send a project brief
                </h2>
              </div>
              <button
                type="button"
                onClick={handleResetAndClose}
                aria-label="Close inquiry modal"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-white/[0.12] bg-[#050608] text-[#F4F6FA] transition-colors hover:border-[#3B82F6] hover:text-[#60A5FA]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-5 sm:p-7">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25, ease: TRANSITION_EASE }}
                  className="py-4"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#2563EB]/40 bg-[#2563EB]/15 text-[#60A5FA]">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-semibold text-[#F4F6FA]">
                    Brief prepared for {scope}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#9AA3B5]">
                    Choose your preferred channel below to send this directly to Adithya with all
                    details pre-filled.
                  </p>

                  <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary min-h-[44px] flex-1 justify-center text-sm"
                    >
                      Send via WhatsApp
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                    <a
                      href={mailtoHref}
                      className="btn-secondary min-h-[44px] flex-1 justify-center text-sm"
                    >
                      <Mail className="h-4 w-4" />
                      Open Email Draft
                    </a>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName("");
                      setEmail("");
                      setBrief("");
                    }}
                    className="mt-5 min-h-[44px] text-xs font-medium text-[#9AA3B5] underline-offset-4 transition-colors hover:text-[#F4F6FA] hover:underline"
                  >
                    Edit or write another brief
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div>
                    <span className="block font-mono text-[11px] uppercase tracking-[0.1em] text-[#9AA3B5]">
                      Engagement scope
                    </span>
                    <div
                      role="group"
                      aria-label="Project scope"
                      className="mt-2.5 grid grid-cols-2 gap-2"
                    >
                      {SCOPES.map((option) => {
                        const active = scope === option;
                        return (
                          <button
                            key={option}
                            type="button"
                            onClick={() => setScope(option)}
                            aria-pressed={active}
                            className={`min-h-[44px] rounded-lg border px-3 text-left text-xs font-medium transition-colors sm:text-sm ${
                              active
                                ? "border-[#3B82F6] bg-[#2563EB]/20 text-[#F4F6FA]"
                                : "border-white/[0.1] bg-[#050608] text-[#9AA3B5] hover:border-white/25 hover:text-[#F4F6FA]"
                            }`}
                          >
                            {option}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="inquiry-name"
                        className="block font-mono text-[11px] uppercase tracking-[0.1em] text-[#9AA3B5]"
                      >
                        Name
                      </label>
                      <input
                        id="inquiry-name"
                        type="text"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                        }}
                        placeholder="Your name"
                        autoComplete="name"
                        className="mt-2 h-11 w-full rounded-lg border border-white/[0.12] bg-[#050608] px-3.5 text-sm text-[#F4F6FA] placeholder:text-[#646E82] focus:border-[#3B82F6] focus:outline-none"
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-xs text-[#F87171]" role="alert">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-email"
                        className="block font-mono text-[11px] uppercase tracking-[0.1em] text-[#9AA3B5]"
                      >
                        Email
                      </label>
                      <input
                        id="inquiry-email"
                        type="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                        }}
                        placeholder="you@company.com"
                        autoComplete="email"
                        className="mt-2 h-11 w-full rounded-lg border border-white/[0.12] bg-[#050608] px-3.5 text-sm text-[#F4F6FA] placeholder:text-[#646E82] focus:border-[#3B82F6] focus:outline-none"
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs text-[#F87171]" role="alert">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-brief"
                      className="block font-mono text-[11px] uppercase tracking-[0.1em] text-[#9AA3B5]"
                    >
                      Project brief
                    </label>
                    <textarea
                      id="inquiry-brief"
                      rows={4}
                      value={brief}
                      onChange={(e) => {
                        setBrief(e.target.value);
                        if (errors.brief) setErrors((prev) => ({ ...prev, brief: undefined }));
                      }}
                      placeholder="What are we building, your target launch window, or any live URL for context..."
                      className="mt-2 w-full resize-none rounded-lg border border-white/[0.12] bg-[#050608] p-3.5 text-sm leading-relaxed text-[#F4F6FA] placeholder:text-[#646E82] focus:border-[#3B82F6] focus:outline-none"
                    />
                    {errors.brief && (
                      <p className="mt-1.5 text-xs text-[#F87171]" role="alert">
                        {errors.brief}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                    <p className="font-mono text-[11px] text-[#646E82]">
                      Replies typically within 24 hours.
                    </p>
                    <button
                      type="submit"
                      className="btn-primary min-h-[44px] w-full justify-center whitespace-nowrap text-sm sm:w-auto"
                    >
                      Prepare brief
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default QuickInquiryModal;
