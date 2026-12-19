import { useEffect, useState } from "react";
import { X } from "lucide-react";

export const CookieBanner = () => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (!localStorage.getItem("cookie-consent")) {
      const timer = window.setTimeout(() => setShow(true), 1200);
      return () => window.clearTimeout(timer);
    }
  }, []);

  const accept = () => {
    localStorage.setItem("cookie-consent", "1");
    setShow(false);
  };

  const dismiss = () => {
    localStorage.setItem("cookie-consent", "0");
    setShow(false);
  };

  if (!show) return null;

  return (
    <div
      role="region"
      aria-label="Privacy preference"
      className="fixed bottom-4 left-4 right-4 z-40 flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#0B0D12]/95 px-4 py-2.5 text-xs text-[#9AA3B5] shadow-xl backdrop-blur-md sm:left-auto sm:right-5 sm:max-w-md"
    >
      <p className="leading-snug">
        Uses local storage only for sandbox preferences. No ad trackers.
      </p>
      <div className="flex shrink-0 items-center gap-1.5">
        <button
          type="button"
          onClick={accept}
          className="min-h-[32px] whitespace-nowrap rounded-md bg-[#2563EB] px-3 text-xs font-medium text-[#F4F6FA] transition-colors hover:bg-[#3B82F6]"
        >
          OK
        </button>
        <button
          type="button"
          onClick={dismiss}
          aria-label="Dismiss privacy notice"
          className="flex h-8 w-8 items-center justify-center rounded-md text-[#646E82] transition-colors hover:text-[#F4F6FA]"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
};
