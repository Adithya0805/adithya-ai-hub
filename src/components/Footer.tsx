import { Link } from "react-router-dom";
import { ArrowUpRight, Search } from "lucide-react";
import { Logo } from "./Logo";
import { useStudioModals } from "./StudioModalContext";

export function Footer() {
  const currentYear = new Date().getFullYear();
  const { openCommand, openInquiry } = useStudioModals();

  return (
    <footer className="border-t border-white/[0.08] bg-[#050608] py-14">
      <div className="site-container">
        <div className="flex flex-col justify-between gap-10 border-b border-white/[0.08] pb-10 md:flex-row md:items-start">
          <div className="max-w-sm">
            <Logo variant="full" size="md" />
            <p className="mt-3 text-sm leading-relaxed text-[#9AA3B5]">
              Creative Technologist &amp; AI Product Builder crafting multi-agent architectures,
              interactive web tools, and production software from Tamil Nadu, India.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={openCommand}
                className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-lg border border-white/[0.12] bg-[#0B0D12] px-3.5 text-xs font-medium text-[#D0D7E3] transition-colors hover:border-[#3B82F6] hover:text-[#F4F6FA]"
              >
                <Search className="h-3.5 w-3.5 text-[#60A5FA]" />
                <span>Quick jump</span>
                <span className="font-mono text-[10px] text-[#646E82]">⌘K</span>
              </button>
              <button
                type="button"
                onClick={() => openInquiry("Client Website")}
                className="inline-flex min-h-[44px] items-center gap-1.5 whitespace-nowrap px-2 text-xs font-medium text-[#60A5FA] transition-colors hover:text-[#93C5FD]"
              >
                Start a project
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="flex flex-wrap gap-x-12 gap-y-6 text-sm">
            <div className="flex flex-col gap-2.5">
              <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#646E82]">
                Navigate
              </span>
              <Link to="/work" className="text-[#9AA3B5] transition-colors hover:text-[#F4F6FA]">
                Work
              </Link>
              <Link to="/lab" className="text-[#9AA3B5] transition-colors hover:text-[#F4F6FA]">
                AI Lab
              </Link>
              <Link to="/services" className="text-[#9AA3B5] transition-colors hover:text-[#F4F6FA]">
                Services
              </Link>
              <Link to="/blog" className="text-[#9AA3B5] transition-colors hover:text-[#F4F6FA]">
                Writing
              </Link>
              <Link to="/about" className="text-[#9AA3B5] transition-colors hover:text-[#F4F6FA]">
                About
              </Link>
            </div>

            <div className="flex flex-col gap-2.5">
              <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#646E82]">
                Connect
              </span>
              <a
                href="mailto:adithyaadhi0805@gmail.com"
                className="text-[#9AA3B5] transition-colors hover:text-[#F4F6FA]"
              >
                Email
              </a>
              <a
                href="https://wa.me/918825714576?text=Hi%20Adithya%2C%20I%20would%20like%20to%20discuss%20a%20project."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#60A5FA] transition-colors hover:text-[#93C5FD]"
              >
                WhatsApp
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href="https://github.com/Adithya0805"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#9AA3B5] transition-colors hover:text-[#F4F6FA]"
              >
                GitHub
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href="https://linkedin.com/in/adithya-kuppusamy"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#9AA3B5] transition-colors hover:text-[#F4F6FA]"
              >
                LinkedIn
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-4 pt-6 text-xs text-[#646E82] sm:flex-row sm:items-center">
          <p>&copy; {currentYear} Adithya Kuppusamy. All rights reserved.</p>
          <div className="flex gap-6">
            <Link to="/privacy" className="transition-colors hover:text-[#9AA3B5]">
              Privacy Policy
            </Link>
            <Link to="/terms" className="transition-colors hover:text-[#9AA3B5]">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
