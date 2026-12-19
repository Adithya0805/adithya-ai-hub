import { useState } from "react";
import { z } from "zod";
import { Helmet } from "react-helmet-async";
import { ArrowUpRight, CheckCircle2, Copy, Github, Linkedin, Mail, MessageCircle, Send } from "lucide-react";
import { toast } from "sonner";
import { Layout } from "@/components/Layout";

const contactSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name.").max(100),
  email: z.string().trim().email("Please enter a valid email address.").max(255),
  message: z.string().trim().min(8, "Please share a few more details (at least 8 characters).").max(2000),
});

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [formError, setFormError] = useState("");
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = contactSchema.safeParse(form);
    if (!parsed.success) {
      const msg = parsed.error.issues[0].message;
      setFormError(msg);
      toast.error(msg);
      return;
    }

    setFormError("");
    const subject = encodeURIComponent(`Inquiry from ${parsed.data.name}`);
    const body = encodeURIComponent(
      `Hi Adithya,\n\n${parsed.data.message}\n\n---\nFrom: ${parsed.data.name}\nEmail: ${parsed.data.email}`
    );

    try {
      navigator.clipboard.writeText(
        `From: ${parsed.data.name} (${parsed.data.email})\n\n${parsed.data.message}`
      );
    } catch {
      // Clipboard optional fallback
    }

    window.location.href = `mailto:adithyaadhi0805@gmail.com?subject=${subject}&body=${body}`;
    setSubmitted(true);
    toast.success("Opening your email client — message copied as backup.");
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText("adithyaadhi0805@gmail.com");
      setCopied(true);
      toast.success("Email copied to clipboard.");
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      toast.error("Could not copy automatically.");
    }
  };

  const whatsappHref = form.message.trim()
    ? `https://wa.me/918825714576?text=${encodeURIComponent(
        `Hi Adithya, my name is ${form.name || "a visitor"} (${form.email || "email"}). ${form.message}`
      )}`
    : "https://wa.me/918825714576?text=Hi%20Adithya%2C%20I%20would%20like%20to%20discuss%20an%20AI%20project%20or%20role.";

  return (
    <Layout>
      <Helmet>
        <title>Contact — Adithya Kuppusamy</title>
        <meta
          name="description"
          content="Reach Adithya Kuppusamy for AI product engineering roles, multi-agent systems, or custom web platform builds."
        />
      </Helmet>

      <section className="bg-[#050608] pb-20 pt-14 md:pb-28 md:pt-20">
        <div className="site-container">
          <div className="max-w-2xl border-b border-white/[0.08] pb-10">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#60A5FA]">
              Contact
            </p>
            <h1 className="mt-3 font-display text-4xl font-semibold tracking-[-0.03em] text-[#F4F6FA] sm:text-5xl">
              Let&apos;s build something durable
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#9AA3B5]">
              Available for full-time AI/ML product engineering roles and select client projects.
              Expect a direct response within 24 hours.
            </p>
          </div>

          <div className="mt-12 grid items-start gap-12 lg:grid-cols-12">
            {/* Direct Channels */}
            <div className="space-y-4 lg:col-span-5">
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-[#0B0D12] p-5">
                <div className="flex min-w-0 items-center gap-3">
                  <Mail className="h-5 w-5 shrink-0 text-[#3B82F6]" />
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#646E82]">
                      Email
                    </p>
                    <p className="truncate text-sm font-medium text-[#F4F6FA]">
                      adithyaadhi0805@gmail.com
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-white/10 bg-[#050608] px-3 text-xs font-medium text-[#D0D7E3] transition-colors hover:border-[#3B82F6] hover:text-[#F4F6FA]"
                >
                  {copied ? <CheckCircle2 className="h-3.5 w-3.5 text-[#60A5FA]" /> : <Copy className="h-3.5 w-3.5" />}
                  {copied ? "Copied" : "Copy"}
                </button>
              </div>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-4 rounded-xl border border-[#3B82F6]/30 bg-[#0B0D12] p-5 transition-colors hover:border-[#3B82F6]"
              >
                <div className="flex items-center gap-3">
                  <MessageCircle className="h-5 w-5 text-[#60A5FA]" />
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#646E82]">
                      Direct Chat
                    </p>
                    <p className="text-sm font-medium text-[#F4F6FA]">WhatsApp (+91 88257 14576)</p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#60A5FA]" />
              </a>

              <a
                href="https://www.linkedin.com/in/adithya-kuppusamy-76baab204/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-4 rounded-xl border border-white/[0.08] bg-[#0B0D12] p-5 transition-colors hover:border-white/25"
              >
                <div className="flex items-center gap-3">
                  <Linkedin className="h-5 w-5 text-[#9AA3B5]" />
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#646E82]">
                      Network
                    </p>
                    <p className="text-sm font-medium text-[#F4F6FA]">LinkedIn Profile</p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#646E82]" />
              </a>

              <a
                href="https://github.com/Adithya0805"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-4 rounded-xl border border-white/[0.08] bg-[#0B0D12] p-5 transition-colors hover:border-white/25"
              >
                <div className="flex items-center gap-3">
                  <Github className="h-5 w-5 text-[#9AA3B5]" />
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#646E82]">
                      Code
                    </p>
                    <p className="text-sm font-medium text-[#F4F6FA]">github.com/Adithya0805</p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#646E82]" />
              </a>

              <p className="pt-2 text-xs leading-relaxed text-[#646E82]">
                Based in Tamil Nadu, India. Open to Bengaluru, Chennai, Hyderabad, Pune, or remote
                engineering roles worldwide.
              </p>
            </div>

            {/* Inquiry Form */}
            <div className="rounded-2xl border border-white/[0.08] bg-[#0B0D12] p-6 sm:p-9 lg:col-span-7">
              <h2 className="font-display text-2xl font-semibold text-[#F4F6FA]">Send a message</h2>
              <p className="mt-1.5 text-sm text-[#9AA3B5]">
                Validates and prepares an email draft directly, or opens WhatsApp with your note.
              </p>

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-sm font-medium text-[#D0D7E3]"
                  >
                    Name or Company
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                    placeholder="e.g. Priya Raman"
                    className="min-h-[46px] w-full rounded-lg border border-white/10 bg-[#050608] px-3.5 text-sm text-[#F4F6FA] placeholder:text-[#646E82] focus:border-[#3B82F6] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-sm font-medium text-[#D0D7E3]"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                    placeholder="name@company.com"
                    className="min-h-[46px] w-full rounded-lg border border-white/10 bg-[#050608] px-3.5 text-sm text-[#F4F6FA] placeholder:text-[#646E82] focus:border-[#3B82F6] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block text-sm font-medium text-[#D0D7E3]"
                  >
                    Project or Role Details
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    required
                    value={form.message}
                    onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                    placeholder="Share the problem statement, timeline, or role context..."
                    className="w-full resize-y rounded-lg border border-white/10 bg-[#050608] px-3.5 py-3 text-sm leading-relaxed text-[#F4F6FA] placeholder:text-[#646E82] focus:border-[#3B82F6] focus:outline-none"
                  />
                </div>

                {formError && (
                  <p
                    role="alert"
                    className="rounded-lg border border-red-400/30 bg-red-500/10 px-3.5 py-2.5 text-sm text-red-200"
                  >
                    {formError}
                  </p>
                )}

                <div className="flex flex-wrap gap-3 pt-1">
                  <button type="submit" className="btn-primary flex-1 justify-center">
                    <Send className="h-4 w-4" />
                    Send via Email
                  </button>
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary flex-1 justify-center"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Continue on WhatsApp
                  </a>
                </div>

                {submitted && (
                  <p className="flex items-center gap-2 rounded-lg border border-[#3B82F6]/30 bg-[#2563EB]/10 px-3.5 py-2.5 text-sm text-[#BFDBFE]">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#60A5FA]" />
                    Email draft opened. You can also write directly to adithyaadhi0805@gmail.com.
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
