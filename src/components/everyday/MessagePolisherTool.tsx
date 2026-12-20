import { useEffect, useMemo, useState } from "react";
import { ArrowUpRight, Check, Copy, Mail, MessageCircle, RotateCcw } from "lucide-react";
import {
  MESSAGE_PRESETS,
  polishEverydayMessage,
  type MessagePurpose,
  type MessageTone,
} from "@/lib/everydayMessagePolisher";
import { useStudioModals } from "@/components/StudioModalContext";

const PURPOSES: { id: MessagePurpose; label: string }[] = [
  { id: "email", label: "Email" },
  { id: "whatsapp", label: "WhatsApp" },
  { id: "leave", label: "Leave Letter" },
  { id: "followup", label: "Follow-Up" },
  { id: "complaint", label: "Complaint" },
];

const TONES: { id: MessageTone; label: string }[] = [
  { id: "polite", label: "Polite" },
  { id: "direct", label: "Direct" },
  { id: "warm", label: "Warm" },
  { id: "formal", label: "Formal" },
];

export function MessagePolisherTool() {
  const { openInquiry } = useStudioModals();
  const defaultPreset = MESSAGE_PRESETS[0];

  const [purpose, setPurpose] = useState<MessagePurpose>(defaultPreset.purpose);
  const [tone, setTone] = useState<MessageTone>(defaultPreset.tone);
  const [recipient, setRecipient] = useState(defaultPreset.recipient);
  const [sender, setSender] = useState(defaultPreset.sender);
  const [keyDetail, setKeyDetail] = useState(defaultPreset.keyDetail);
  const [roughNotes, setRoughNotes] = useState(defaultPreset.roughNotes);
  const [editedBody, setEditedBody] = useState("");
  const [isManuallyEdited, setIsManuallyEdited] = useState(false);
  const [copied, setCopied] = useState(false);

  const polished = useMemo(
    () =>
      polishEverydayMessage({
        roughNotes,
        purpose,
        tone,
        recipient,
        sender,
        keyDetail,
      }),
    [roughNotes, purpose, tone, recipient, sender, keyDetail]
  );

  useEffect(() => {
    if (!isManuallyEdited) {
      setEditedBody(polished.body);
    }
  }, [polished.body, isManuallyEdited]);

  const applyPreset = (id: string) => {
    const preset = MESSAGE_PRESETS.find((p) => p.id === id);
    if (!preset) return;
    setPurpose(preset.purpose);
    setTone(preset.tone);
    setRecipient(preset.recipient);
    setSender(preset.sender);
    setKeyDetail(preset.keyDetail);
    setRoughNotes(preset.roughNotes);
    setIsManuallyEdited(false);
  };

  const activeOutput = isManuallyEdited ? editedBody : polished.body;

  const handleCopy = async () => {
    if (!activeOutput.trim()) return;
    const textToCopy =
      purpose === "whatsapp" ? activeOutput : `Subject: ${polished.subject}\n\n${activeOutput}`;
    try {
      await navigator.clipboard.writeText(textToCopy);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const whatsappHref = `https://wa.me/?text=${encodeURIComponent(activeOutput)}`;
  const mailtoHref = `mailto:?subject=${encodeURIComponent(polished.subject)}&body=${encodeURIComponent(
    activeOutput
  )}`;

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      {/* Left Form */}
      <div className="space-y-5 lg:col-span-6">
        <div>
          <h3 className="font-display text-xl font-semibold text-[#F4F6FA]">
            Message &amp; Email Polisher
          </h3>
          <p className="mt-1 text-sm text-[#9AA3B5]">
            Turn rough notes or casual shortcuts into clear, polite emails, WhatsApp replies, leave
            letters, or follow-ups—100% locally.
          </p>
        </div>

        <div>
          <span className="mb-2 block font-mono text-[11px] uppercase tracking-[0.08em] text-[#646E82]">
            Try a sample
          </span>
          <div className="flex flex-wrap gap-1.5">
            {MESSAGE_PRESETS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                onClick={() => applyPreset(preset.id)}
                className="min-h-[38px] whitespace-nowrap rounded-lg border border-white/[0.1] bg-[#050608] px-3 text-xs font-medium text-[#D0D7E3] transition-colors hover:border-[#3B82F6] hover:text-[#F4F6FA]"
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <span className="mb-2 block font-mono text-[11px] uppercase tracking-[0.1em] text-[#9AA3B5]">
            Message type
          </span>
          <div className="flex flex-wrap gap-1.5">
            {PURPOSES.map((opt) => (
              <button
                key={opt.id}
                type="button"
                aria-pressed={purpose === opt.id}
                onClick={() => {
                  setPurpose(opt.id);
                  setIsManuallyEdited(false);
                }}
                className={`min-h-[40px] whitespace-nowrap rounded-lg border px-3 text-xs font-medium transition-colors ${
                  purpose === opt.id
                    ? "border-[#2563EB] bg-[#2563EB] text-[#F4F6FA]"
                    : "border-white/[0.1] bg-[#050608] text-[#9AA3B5] hover:border-white/25 hover:text-[#F4F6FA]"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <span className="mb-2 block font-mono text-[11px] uppercase tracking-[0.1em] text-[#9AA3B5]">
            Tone
          </span>
          <div className="grid grid-cols-4 gap-1.5">
            {TONES.map((opt) => (
              <button
                key={opt.id}
                type="button"
                aria-pressed={tone === opt.id}
                onClick={() => {
                  setTone(opt.id);
                  setIsManuallyEdited(false);
                }}
                className={`min-h-[40px] rounded-lg border text-xs font-medium transition-colors ${
                  tone === opt.id
                    ? "border-[#3B82F6] bg-[#2563EB]/20 text-[#F4F6FA]"
                    : "border-white/[0.1] bg-[#050608] text-[#9AA3B5] hover:border-white/25 hover:text-[#F4F6FA]"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label
              htmlFor="msg-recipient"
              className="block font-mono text-[11px] uppercase tracking-[0.1em] text-[#9AA3B5]"
            >
              To
            </label>
            <input
              id="msg-recipient"
              type="text"
              value={recipient}
              onChange={(e) => {
                setRecipient(e.target.value);
                setIsManuallyEdited(false);
              }}
              placeholder="Recipient name"
              className="mt-1.5 h-11 w-full rounded-lg border border-white/[0.12] bg-[#050608] px-3 text-sm text-[#F4F6FA] placeholder:text-[#646E82] focus:border-[#3B82F6] focus:outline-none"
            />
          </div>
          <div>
            <label
              htmlFor="msg-sender"
              className="block font-mono text-[11px] uppercase tracking-[0.1em] text-[#9AA3B5]"
            >
              From
            </label>
            <input
              id="msg-sender"
              type="text"
              value={sender}
              onChange={(e) => {
                setSender(e.target.value);
                setIsManuallyEdited(false);
              }}
              placeholder="Your name"
              className="mt-1.5 h-11 w-full rounded-lg border border-white/[0.12] bg-[#050608] px-3 text-sm text-[#F4F6FA] placeholder:text-[#646E82] focus:border-[#3B82F6] focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="msg-detail"
            className="block font-mono text-[11px] uppercase tracking-[0.1em] text-[#9AA3B5]"
          >
            Key date, order ID, or subject (optional)
          </label>
          <input
            id="msg-detail"
            type="text"
            value={keyDetail}
            onChange={(e) => {
              setKeyDetail(e.target.value);
              setIsManuallyEdited(false);
            }}
            placeholder="e.g., Order #1234, Leave dates, Proposal title"
            className="mt-1.5 h-11 w-full rounded-lg border border-white/[0.12] bg-[#050608] px-3 text-sm text-[#F4F6FA] placeholder:text-[#646E82] focus:border-[#3B82F6] focus:outline-none"
          />
        </div>

        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <label
              htmlFor="msg-notes"
              className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#9AA3B5]"
            >
              Rough message / bullet notes
            </label>
            {roughNotes && (
              <button
                type="button"
                onClick={() => {
                  setRoughNotes("");
                  setIsManuallyEdited(false);
                }}
                aria-label="Clear rough notes"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.1] bg-[#050608] text-[#9AA3B5] hover:text-[#F4F6FA]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
          <textarea
            id="msg-notes"
            rows={5}
            value={roughNotes}
            onChange={(e) => {
              setRoughNotes(e.target.value);
              setIsManuallyEdited(false);
            }}
            placeholder="Type your message roughly—shortcuts like pls, thx, bcuz, or bullet notes are cleaned up automatically..."
            className="w-full resize-y rounded-xl border border-white/[0.12] bg-[#050608] p-3.5 text-sm leading-relaxed text-[#F4F6FA] placeholder:text-[#646E82] focus:border-[#3B82F6] focus:outline-none"
          />
        </div>
      </div>

      {/* Right Ready-to-Send Output */}
      <div className="flex flex-col justify-between space-y-5 border-t border-white/[0.08] pt-6 lg:col-span-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h4 className="font-mono text-xs uppercase tracking-[0.1em] text-[#60A5FA]">
              Polished Draft
            </h4>
            {polished.wordCount > 0 && (
              <span className="font-mono text-[11px] text-[#9AA3B5] tabular-nums">
                {polished.wordCount} words · ~{polished.readingSeconds}s read
              </span>
            )}
          </div>

          {purpose !== "whatsapp" && (
            <div className="rounded-lg border border-white/[0.08] bg-[#050608] px-3.5 py-2.5">
              <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#646E82]">
                Subject
              </span>
              <p className="mt-0.5 text-sm font-medium text-[#F4F6FA]">{polished.subject}</p>
            </div>
          )}

          <textarea
            aria-label="Editable polished message"
            rows={12}
            value={activeOutput}
            onChange={(e) => {
              setEditedBody(e.target.value);
              setIsManuallyEdited(true);
            }}
            placeholder="Your ready-to-send message will appear here as you type."
            className="w-full resize-y rounded-xl border border-white/[0.12] bg-[#050608] p-4 text-sm leading-relaxed text-[#F4F6FA] placeholder:text-[#646E82] focus:border-[#3B82F6] focus:outline-none"
          />

          {isManuallyEdited && (
            <button
              type="button"
              onClick={() => setIsManuallyEdited(false)}
              className="text-xs font-medium text-[#60A5FA] hover:text-[#93C5FD]"
            >
              Reset to generated draft
            </button>
          )}

          {polished.improvements.length > 0 && (
            <div className="border-t border-white/[0.06] pt-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#646E82]">
                What was cleaned up
              </p>
              <ul className="mt-2 space-y-1 text-xs text-[#9AA3B5]">
                {polished.improvements.map((note) => (
                  <li key={note}>• {note}</li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="space-y-4 border-t border-white/[0.08] pt-5">
          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={handleCopy}
              disabled={!activeOutput.trim()}
              className="btn-primary min-h-[44px] flex-1 justify-center whitespace-nowrap text-xs disabled:opacity-50"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" />
                  Copy message
                </>
              )}
            </button>
            <a
              href={activeOutput.trim() ? whatsappHref : "#"}
              target={activeOutput.trim() ? "_blank" : undefined}
              rel="noopener noreferrer"
              aria-disabled={!activeOutput.trim()}
              onClick={(e) => {
                if (!activeOutput.trim()) e.preventDefault();
              }}
              className="btn-secondary min-h-[44px] whitespace-nowrap text-xs"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp
            </a>
            <a
              href={activeOutput.trim() ? mailtoHref : "#"}
              aria-disabled={!activeOutput.trim()}
              onClick={(e) => {
                if (!activeOutput.trim()) e.preventDefault();
              }}
              className="btn-secondary min-h-[44px] whitespace-nowrap text-xs"
            >
              <Mail className="h-4 w-4" />
              Email Draft
            </a>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs text-[#9AA3B5]">
              Need automated WhatsApp or email replies for your business?
            </p>
            <button
              type="button"
              onClick={() =>
                openInquiry(
                  "AI Product",
                  `I used the Message Polisher (${purpose}, ${tone}) in your AI Lab and would like automated customer replies or email workflows built for my business.`
                )
              }
              className="inline-flex min-h-[36px] items-center gap-1 whitespace-nowrap text-xs font-medium text-[#60A5FA] hover:text-[#93C5FD]"
            >
              Build a custom version
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MessagePolisherTool;
