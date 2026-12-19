import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Logo } from "./Logo";
import { TRANSITION_EASE } from "@/lib/motion";

const NAV_ITEMS = [
  { label: "Work", path: "/work", match: (p: string) => p === "/work" || p === "/projects" },
  { label: "Lab", path: "/lab", match: (p: string) => p.startsWith("/lab") || p.startsWith("/tools") },
  { label: "Services", path: "/services", match: (p: string) => p === "/services" },
  { label: "Writing", path: "/blog", match: (p: string) => p.startsWith("/blog") },
  { label: "About", path: "/about", match: (p: string) => p === "/about" },
];

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [mobileMenuOpen]);

  return (
    <>
      <header className="fixed left-0 right-0 top-0 z-[100] h-16 border-b border-white/[0.08] bg-[#050608]/82 backdrop-blur-xl">
        <div className="site-container flex h-full items-center justify-between gap-6">
          {/* Left Zone: Identity */}
          <Logo variant="full" size="md" />

          {/* Center Zone: Primary Nav */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 md:flex"
          >
            {NAV_ITEMS.map((item) => {
              const active = item.match(location.pathname);
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`relative whitespace-nowrap shrink-0 py-2 text-[14px] transition-colors ${
                    active
                      ? "font-medium text-[#F4F6FA]"
                      : "font-normal text-[#9AA3B5] hover:text-[#F4F6FA]"
                  }`}
                >
                  {item.label}
                  {active && (
                    <motion.span
                      layoutId="nav-active-bar"
                      transition={{ duration: 0.28, ease: TRANSITION_EASE }}
                      className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#3B82F6]"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Zone: Single Primary CTA */}
          <div className="hidden items-center md:flex">
            <Link
              to="/contact"
              className="inline-flex min-h-[40px] items-center justify-center whitespace-nowrap shrink-0 rounded-lg bg-[#2563EB] px-4 text-[13px] font-semibold text-[#F4F6FA] transition-colors hover:bg-[#3B82F6]"
            >
              Contact
            </Link>
          </div>

          {/* Mobile Drawer Trigger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#0B0D12] text-[#F4F6FA] md:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: TRANSITION_EASE }}
            className="fixed inset-0 z-[150] flex h-[100dvh] flex-col justify-between overflow-y-auto bg-[#050608]/98 px-5 py-4 backdrop-blur-2xl md:hidden"
          >
            <div>
              <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
                <Logo variant="full" size="md" />
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close menu"
                  className="flex h-11 w-11 items-center justify-center rounded-lg border border-white/10 bg-[#0B0D12] text-[#F4F6FA]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <nav aria-label="Mobile navigation" className="mt-6 flex flex-col gap-1">
                {[{ label: "Home", path: "/", match: (p: string) => p === "/" }, ...NAV_ITEMS].map(
                  (item) => {
                    const active = item.match(location.pathname);
                    return (
                      <Link
                        key={item.path}
                        to={item.path}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`flex min-h-[52px] items-center justify-between rounded-lg px-4 font-display text-2xl font-medium transition-colors ${
                          active
                            ? "bg-[#121620] text-[#60A5FA]"
                            : "text-[#F4F6FA] hover:bg-[#0B0D12]"
                        }`}
                      >
                        <span>{item.label}</span>
                        <span className="text-sm text-[#646E82]">→</span>
                      </Link>
                    );
                  }
                )}
              </nav>
            </div>

            <div className="flex flex-col gap-3 border-t border-white/[0.08] pt-5">
              <Link
                to="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="btn-primary w-full justify-center"
              >
                Start a Conversation
              </Link>
              <a
                href="https://wa.me/918825714576?text=Hi%20Adithya%2C%20I%20would%20like%20to%20discuss%20an%20AI%20product%20or%20build."
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary w-full justify-center"
              >
                WhatsApp Direct
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default Navbar;
