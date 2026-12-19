import { useEffect, useRef, useState } from "react";
import {
  Activity,
  AlertCircle,
  AlertTriangle,
  Brain,
  Check,
  CheckCircle2,
  Code2,
  Dna,
  FileDown,
  FileText,
  Play,
  RefreshCw,
  Terminal,
  User,
} from "lucide-react";

interface PatientCase {
  id: string;
  name: string;
  severity: string;
  age: number;
  gender: string;
  symptoms: string;
  vitals: {
    bp: string;
    hr: string;
    spo2: string;
    temp: string;
    resp?: string;
  };
  medications: string[];
  allergies: string[];
}

const PATIENT_CASES: PatientCase[] = [
  {
    id: "case-a",
    name: "Adithya Kuppusamy",
    severity: "Emergency",
    age: 28,
    gender: "Male",
    symptoms:
      "Acute, crushing retrosternal chest pain radiating down left arm, sudden shortness of breath, heavy diaphoresis, and anxiety.",
    vitals: {
      bp: "90/60 mmHg",
      hr: "120 bpm",
      spo2: "88%",
      temp: "98.6°F",
      resp: "24 breaths/min",
    },
    medications: ["None"],
    allergies: ["None"],
  },
  {
    id: "case-b",
    name: "Chandru Subramaniam",
    severity: "Complex",
    age: 62,
    gender: "Male",
    symptoms:
      "Progressive productive cough with thick yellow sputum, persistent high fever, chest congestion, and mild fatigue for 3 days.",
    vitals: {
      bp: "130/80 mmHg",
      hr: "74 bpm",
      spo2: "97%",
      temp: "101.4°F",
    },
    medications: ["Warfarin 5mg daily (Active Anticoagulant)"],
    allergies: ["Penicillin", "NSAIDs (Aspirin, Ibuprofen)"],
  },
];

const AGENT_STEPS = [
  { id: "intake", label: "Intake Nurse Agent", model: "Claude 3 Haiku", desc: "Parses patient record and structured vitals" },
  { id: "symptom", label: "Symptom Chief Agent", model: "Claude 3.5 Sonnet", desc: "Evaluates timeline and emergency red flags" },
  { id: "diagnosis", label: "Diagnosis Research Agent", model: "Claude 3.5 Sonnet", desc: "Runs RAG retrieval over 50k+ medical papers" },
  { id: "drug", label: "Drug Safety Agent", model: "Claude 3 Haiku", desc: "Checks medication & allergy contraindications" },
  { id: "report", label: "Transcription Agent", model: "Claude 3.5 Sonnet", desc: "Compiles ICD-10 summary & HL7 FHIR R4 bundle" },
];

const BATTLES = [
  {
    id: "cors-blocking",
    title: "01. Edge Proxy & DNS Bypass",
    error:
      "Direct browser requests to Railway were periodically blocked by ISP DNS overrides, causing intermittent unreachable errors.",
    strategy:
      "Routed client API calls through a Vercel edge rewrite proxy under /api/v1/ forwarding cleanly to the Railway backend.",
    victory: "Eliminated CORS friction and ISP DNS timeouts across mobile and broadband clients.",
    before: `const API_URL = "https://mediguard-v2-production.up.railway.app";\nawait fetch(\`\${API_URL}/api/v1/auth/me\`);`,
    after: `{\n  "rewrites": [\n    {\n      "source": "/api/v1/:path*",\n      "destination": "https://mediguard-v2-production.up.railway.app/api/v1/:path*"\n    }\n  ]\n}`,
  },
  {
    id: "route-precedence",
    title: "02. Route Precedence Conflict",
    error:
      "Broad /api/:path* rewrites hijacked local serverless endpoints and triggered 404 responses on internal routes.",
    strategy:
      "Scoped the rewrite matcher strictly to /api/v1/:path* so local routes and external clinical engines stay isolated.",
    victory: "Clean separation between frontend edge routes and Python inference services.",
    before: `{\n  "source": "/api/:path*",\n  "destination": "https://mediguard-v2-production.up.railway.app/api/:path*"\n}`,
    after: `{\n  "source": "/api/v1/:path*",\n  "destination": "https://mediguard-v2-production.up.railway.app/api/v1/:path*"\n}`,
  },
  {
    id: "token-sync",
    title: "03. Auth Token Sync Lockout",
    error:
      "Immediate profile fetches after login threw 401 because async state persistence lagged behind the Axios interceptor read.",
    strategy:
      "Persisted JWT synchronously to localStorage before resolving login and read the fresh token directly inside the interceptor.",
    victory: "Zero race-condition lockouts on immediate post-login navigation.",
    before: `const token = useAuthStore.getState().token; // async lag\nconfig.headers.Authorization = \`Bearer \${token}\`;`,
    after: `const token = localStorage.getItem("mediguard_auth_token");\nif (token) config.headers.Authorization = \`Bearer \${token}\`;`,
  },
  {
    id: "pdf-auth",
    title: "04. PDF Tab Auth Validation",
    error:
      "Opening PDF exports in a new browser tab dropped custom Authorization headers and failed with 401.",
    strategy:
      "Updated FastAPI auth dependency to accept a transient query token when the Bearer header is absent.",
    victory: "Instant one-click clinical PDF generation inside a secure new tab.",
    before: `def verify_auth(authorization: str = Header(None)):\n  if not authorization: raise HTTPException(401)`,
    after: `def verify_auth(\n  authorization: Optional[str] = Header(None),\n  token: Optional[str] = Query(None)\n):\n  jwt_token = extract(authorization) or token`,
  },
  {
    id: "vitals-clutter",
    title: "05. Dynamic Vitals Filtering",
    error:
      "Missing optional vitals rendered repetitive 'N/A' placeholder rows across clinical PDF summaries.",
    strategy:
      "Filtered empty values dynamically inside both the React preview schema and ReportLab PDF builder.",
    victory: "Clean, patient-specific reports showing only captured clinical telemetry.",
    before: `[\`BP: \${v.bp || 'N/A'}\`, \`Resp: \${v.resp || 'N/A'}\`]`,
    after: `Object.entries(vitals)\n  .filter(([_, val]) => val && val !== "N/A")`,
  },
  {
    id: "race-condition",
    title: "06. Aborted Intake Handshake",
    error:
      "Navigating immediately on submit unmounted the form and aborted long-running pipeline trigger calls.",
    strategy:
      "Returned a fast 202 Accepted handshake in under 50ms before routing, then kicked off execution on destination mount.",
    victory: "Reliable pipeline initiation without dropped background jobs.",
    before: `api.post("/analyze", formData); // aborted\nrouter.push("/cases");`,
    after: `const res = await api.post("/initiate-triage", data);\nif (res.status === 202) router.push(\`/cases/\${res.data.caseId}\`);`,
  },
];

export function MediGuardSandbox() {
  const [activeTab, setActiveTab] = useState<"simulator" | "battles">("simulator");
  const [selectedCaseId, setSelectedCaseId] = useState<string>("case-a");
  const [simulationState, setSimulationState] = useState<"idle" | "running" | "completed">("idle");
  const [activeStepIndex, setActiveStepIndex] = useState<number>(-1);
  const [logs, setLogs] = useState<string[]>([]);
  const [activeResultTab, setActiveResultTab] = useState<"ddx" | "pdf" | "fhir">("ddx");
  const [selectedBattleId, setSelectedBattleId] = useState<string>("cors-blocking");
  const [copiedCode, setCopiedCode] = useState<boolean>(false);

  const runTokenRef = useRef(0);
  const consoleEndRef = useRef<HTMLDivElement | null>(null);

  const patient = PATIENT_CASES.find((c) => c.id === selectedCaseId) || PATIENT_CASES[0];
  const activeBattle = BATTLES.find((b) => b.id === selectedBattleId) || BATTLES[0];

  useEffect(() => {
    consoleEndRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [logs]);

  const runSimulation = () => {
    const token = ++runTokenRef.current;
    const isStale = () => runTokenRef.current !== token;
    const delay = (ms: number) => new Promise((resolve) => window.setTimeout(resolve, ms));

    setSimulationState("running");
    setActiveStepIndex(0);
    setLogs([]);

    const execute = async () => {
      const steps: { delayMs: number; step?: number; line: string }[] = [
        { delayMs: 0, line: "[SYSTEM] 0.00s — Connected via edge rewrite proxy /api/v1/sessions/initiate" },
        { delayMs: 260, line: `[INTAKE] 0.85s — Parsed record: ${patient.name}, ${patient.age}y ${patient.gender}` },
        {
          delayMs: 260,
          line: `[INTAKE] 1.30s — Vitals: ${Object.entries(patient.vitals)
            .map(([k, v]) => `${k.toUpperCase()} ${v}`)
            .join(" · ")}`,
        },
        ...(selectedCaseId === "case-b"
          ? [
              {
                delayMs: 240,
                line: "[SCHEMA] 1.60s — Respiratory rate omitted; dynamically excluded from PDF output.",
              },
            ]
          : []),
        { delayMs: 320, step: 1, line: "[SUPERVISOR] 2.10s — Routed to Symptom Chief Agent." },
        {
          delayMs: 300,
          line:
            selectedCaseId === "case-a"
              ? `[SYMPTOM] 3.20s — RED FLAG: Chest pain + SpO2 ${patient.vitals.spo2}. Emergency bypass triggered.`
              : "[SYMPTOM] 3.20s — Classified sub-acute respiratory presentation (3-day timeline).",
        },
        { delayMs: 320, step: 2, line: "[DIAGNOSIS] 4.70s — Pinecone RAG lookup across 50,000+ indexed guidelines." },
        { delayMs: 300, line: "[DIAGNOSIS] 5.50s — Retrieved 3 clinical matches above 0.92 cosine threshold." },
        { delayMs: 300, step: 3, line: `[DRUG SAFETY] 6.60s — Checking allergies: ${patient.allergies.join(", ")}` },
        {
          delayMs: 320,
          line:
            selectedCaseId === "case-b"
              ? "[DRUG SAFETY] 7.20s — CONTRAINDICATION: Warfarin + NSAID bleeding hazard; Penicillin blocked. Suggesting Azithromycin + Acetaminophen."
              : "[DRUG SAFETY] 7.20s — No conflicting medications or documented allergies detected.",
        },
        { delayMs: 320, step: 4, line: "[REPORT] 9.10s — Compiled ICD-10 summary and HL7 FHIR R4 Composition bundle." },
        { delayMs: 240, step: 5, line: "[SYSTEM] Complete — Trace persisted and ready for review." },
      ];

      for (const entry of steps) {
        if (entry.delayMs > 0) await delay(entry.delayMs);
        if (isStale()) return;
        if (typeof entry.step === "number") setActiveStepIndex(entry.step);
        setLogs((prev) => [...prev, entry.line]);
      }

      if (!isStale()) {
        setSimulationState("completed");
      }
    };

    void execute();
  };

  const resetSimulation = () => {
    runTokenRef.current += 1;
    setSimulationState("idle");
    setActiveStepIndex(-1);
    setLogs([]);
  };

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(activeBattle.after);
      setCopiedCode(true);
      window.setTimeout(() => setCopiedCode(false), 1800);
    } catch {
      setCopiedCode(false);
    }
  };

  const activeVitals = Object.entries(patient.vitals).filter(
    ([, value]) => value && value.trim() !== ""
  );

  const ddxRows =
    selectedCaseId === "case-a"
      ? [
          {
            rank: "01",
            dx: "Acute ST-Elevation Myocardial Infarction (STEMI)",
            confidence: "94%",
            support: "Crushing retrosternal chest pain radiating left, diaphoresis, hypoxia, hypotension",
            action: "Immediate 12-lead ECG, high-sensitivity troponin, emergent cath lab consult",
          },
          {
            rank: "02",
            dx: "Pulmonary Embolism (Massive / High-Risk)",
            confidence: "62%",
            support: "Acute dyspnea, SpO2 88%, tachycardia (120 bpm), hypotension (90/60)",
            action: "STAT D-dimer & CT pulmonary angiography once hemodynamically stabilized",
          },
        ]
      : [
          {
            rank: "01",
            dx: "Community-Acquired Pneumonia (CAP)",
            confidence: "89%",
            support: "Productive yellow sputum, fever 101.4°F, chest congestion over 72h",
            action: "Chest radiograph, CBC, sputum culture; non-penicillin macrolide therapy",
          },
          {
            rank: "02",
            dx: "Acute Bacterial Bronchitis",
            confidence: "54%",
            support: "Productive cough without severe hypoxia (SpO2 97%)",
            action: "Monitor fever curve, INR safety review with active Warfarin",
          },
        ];

  const fhirPayload = {
    resourceType: "Bundle",
    id: "mediguard-composition-fhir-r4",
    type: "document",
    entry: [
      {
        resource: {
          resourceType: "Composition",
          status: "final",
          subject: {
            reference: `Patient/${patient.id}`,
            display: patient.name,
          },
          date: "2026-06-01T11:58:00+05:30",
          title: "Clinical Triage Composition",
          section: [
            {
              title: "Chief Complaints",
              text: {
                status: "generated",
                div: `<div>${patient.symptoms}</div>`,
              },
            },
          ],
        },
      },
    ],
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 border-b border-white/[0.08] pb-5 sm:flex-row sm:items-center">
        <div>
          <h3 className="font-display text-xl font-semibold text-[#F4F6FA]">
            MediGuard V2 Multi-Agent Sandbox
          </h3>
          <p className="mt-1 text-sm text-[#9AA3B5]">
            Simulate the 5-agent clinical pipeline or inspect six real production bugs solved while
            shipping MediGuard V2.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="MediGuard sandbox mode"
          className="inline-flex rounded-lg border border-white/[0.08] bg-[#050608] p-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "simulator"}
            onClick={() => setActiveTab("simulator")}
            className={`min-h-[38px] whitespace-nowrap rounded-md px-3.5 text-xs font-medium transition-colors ${
              activeTab === "simulator"
                ? "bg-[#2563EB] text-[#F4F6FA]"
                : "text-[#9AA3B5] hover:text-[#F4F6FA]"
            }`}
          >
            Triage Simulator
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "battles"}
            onClick={() => setActiveTab("battles")}
            className={`min-h-[38px] whitespace-nowrap rounded-md px-3.5 text-xs font-medium transition-colors ${
              activeTab === "battles"
                ? "bg-[#2563EB] text-[#F4F6FA]"
                : "text-[#9AA3B5] hover:text-[#F4F6FA]"
            }`}
          >
            Debugging Chronicle
          </button>
        </div>
      </div>

      {activeTab === "simulator" ? (
        <div className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-12">
            {/* Case Selector */}
            <div className="space-y-3 lg:col-span-4">
              <p className="font-mono text-xs uppercase tracking-[0.08em] text-[#646E82]">
                Select Sample Case
              </p>

              {PATIENT_CASES.map((pc) => {
                const selected = selectedCaseId === pc.id;
                return (
                  <button
                    key={pc.id}
                    type="button"
                    disabled={simulationState === "running"}
                    onClick={() => {
                      setSelectedCaseId(pc.id);
                      resetSimulation();
                    }}
                    className={`w-full rounded-xl border p-4 text-left transition-colors disabled:opacity-60 ${
                      selected
                        ? "border-[#3B82F6] bg-[#2563EB]/10"
                        : "border-white/[0.08] bg-[#050608] hover:border-white/20"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#F4F6FA]">
                        <User className="h-4 w-4 text-[#60A5FA]" />
                        {pc.name}
                      </span>
                      <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#60A5FA]">
                        {pc.severity}
                      </span>
                    </div>
                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#9AA3B5]">
                      {pc.symptoms}
                    </p>
                    <p className="mt-3 border-t border-white/[0.06] pt-2 font-mono text-[11px] text-[#646E82] tabular-nums">
                      {pc.age}y · {pc.gender} · SpO2 {pc.vitals.spo2}
                    </p>
                  </button>
                );
              })}

              {simulationState === "idle" && (
                <button type="button" onClick={runSimulation} className="btn-primary w-full">
                  <Play className="h-4 w-4" />
                  Initiate Analysis
                </button>
              )}
              {simulationState === "running" && (
                <button
                  type="button"
                  disabled
                  className="btn-secondary w-full cursor-wait opacity-80"
                >
                  <RefreshCw className="h-4 w-4 animate-spin text-[#60A5FA]" />
                  Running pipeline...
                </button>
              )}
              {simulationState === "completed" && (
                <button type="button" onClick={resetSimulation} className="btn-secondary w-full">
                  <RefreshCw className="h-4 w-4" />
                  Reset Sandbox
                </button>
              )}
            </div>

            {/* Agent Graph & Console */}
            <div className="flex flex-col justify-between gap-5 rounded-xl border border-white/[0.08] bg-[#050608] p-5 lg:col-span-8">
              <div>
                <p className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.08em] text-[#60A5FA]">
                  <Brain className="h-4 w-4" />
                  Supervisor State Graph
                </p>

                <div className="mt-5 grid grid-cols-5 gap-2">
                  {AGENT_STEPS.map((step, idx) => {
                    const isActive = activeStepIndex === idx;
                    const isDone = activeStepIndex > idx || activeStepIndex === 5;
                    return (
                      <div key={step.id} className="flex flex-col items-center text-center">
                        <div
                          className={`flex h-10 w-10 items-center justify-center rounded-full border font-mono text-xs font-semibold transition-colors ${
                            isActive
                              ? "border-[#3B82F6] bg-[#2563EB] text-[#F4F6FA]"
                              : isDone
                              ? "border-[#3B82F6]/60 bg-[#2563EB]/20 text-[#93C5FD]"
                              : "border-white/10 bg-[#0B0D12] text-[#646E82]"
                          }`}
                        >
                          {isDone ? <Check className="h-4 w-4" /> : idx + 1}
                        </div>
                        <span className="mt-2 truncate w-full font-mono text-[10px] uppercase tracking-[0.06em] text-[#D0D7E3]">
                          {step.id}
                        </span>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-5 rounded-lg border border-white/[0.08] bg-[#0B0D12] p-4">
                  {activeStepIndex >= 0 && activeStepIndex < 5 ? (
                    <div className="flex items-start gap-3">
                      <span className="mt-0.5 text-[#60A5FA]">
                        {activeStepIndex === 0 && <User className="h-4 w-4" />}
                        {activeStepIndex === 1 && <Activity className="h-4 w-4" />}
                        {activeStepIndex === 2 && <Dna className="h-4 w-4" />}
                        {activeStepIndex === 3 && <AlertTriangle className="h-4 w-4" />}
                        {activeStepIndex === 4 && <FileText className="h-4 w-4" />}
                      </span>
                      <div>
                        <p className="text-sm font-medium text-[#F4F6FA]">
                          {AGENT_STEPS[activeStepIndex].label}
                        </p>
                        <p className="mt-0.5 text-xs text-[#9AA3B5]">
                          {AGENT_STEPS[activeStepIndex].desc} · {AGENT_STEPS[activeStepIndex].model}
                        </p>
                      </div>
                    </div>
                  ) : activeStepIndex === 5 ? (
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#60A5FA]" />
                      <div>
                        <p className="text-sm font-medium text-[#F4F6FA]">Pipeline Complete</p>
                        <p className="mt-0.5 text-xs text-[#9AA3B5]">
                          Review differential diagnoses, dynamic vitals report, and HL7 FHIR R4 JSON
                          output below.
                        </p>
                      </div>
                    </div>
                  ) : (
                    <p className="text-xs text-[#9AA3B5]">
                      Select a sample case and run the pipeline to watch each agent execute in order.
                    </p>
                  )}
                </div>
              </div>

              <div className="rounded-lg border border-white/[0.08] bg-[#0B0D12] p-4">
                <div className="flex items-center justify-between border-b border-white/[0.06] pb-2 font-mono text-[11px] text-[#9AA3B5]">
                  <span className="inline-flex items-center gap-1.5">
                    <Terminal className="h-3.5 w-3.5 text-[#3B82F6]" />
                    Execution Trace
                  </span>
                  <span className="text-[#646E82] tabular-nums">{logs.length} events</span>
                </div>
                <div className="mt-2 h-[140px] space-y-1.5 overflow-y-auto pr-1 font-mono text-[11px] leading-relaxed">
                  {logs.length === 0 ? (
                    <p className="py-8 text-center text-[#646E82]">
                      Waiting for pipeline start...
                    </p>
                  ) : (
                    logs.map((line, idx) => (
                      <p
                        key={`${idx}-${line.slice(0, 12)}`}
                        className={
                          line.includes("RED FLAG") || line.includes("CONTRAINDICATION")
                            ? "text-[#93C5FD]"
                            : line.includes("Complete")
                            ? "text-[#F4F6FA]"
                            : "text-[#9AA3B5]"
                        }
                      >
                        {line}
                      </p>
                    ))
                  )}
                  <div ref={consoleEndRef} />
                </div>
              </div>
            </div>
          </div>

          {simulationState === "completed" && (
            <div className="rounded-xl border border-white/[0.08] bg-[#050608] p-5">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] pb-4">
                <h4 className="font-display text-lg font-semibold text-[#F4F6FA]">
                  Generated Clinical Outputs
                </h4>
                <div className="inline-flex rounded-lg border border-white/[0.08] bg-[#0B0D12] p-0.5">
                  {[
                    { id: "ddx" as const, label: "DDx Table" },
                    { id: "pdf" as const, label: "Vitals Preview" },
                    { id: "fhir" as const, label: "FHIR R4 JSON" },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveResultTab(tab.id)}
                      className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                        activeResultTab === tab.id
                          ? "bg-[#2563EB] text-[#F4F6FA]"
                          : "text-[#9AA3B5] hover:text-[#F4F6FA]"
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              {activeResultTab === "ddx" && (
                <div className="mt-4 overflow-x-auto">
                  <table className="w-full border-collapse text-left text-sm">
                    <thead>
                      <tr className="border-b border-white/[0.08] font-mono text-[11px] uppercase tracking-[0.08em] text-[#646E82]">
                        <th className="py-3 pr-4">Rank</th>
                        <th className="py-3 pr-4">Condition</th>
                        <th className="py-3 pr-4">Score</th>
                        <th className="py-3 pr-4">Rationale</th>
                        <th className="py-3">Next Steps</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/[0.06]">
                      {ddxRows.map((row) => (
                        <tr key={row.rank}>
                          <td className="py-3 pr-4 font-mono text-xs text-[#60A5FA] tabular-nums">
                            {row.rank}
                          </td>
                          <td className="py-3 pr-4 font-medium text-[#F4F6FA]">{row.dx}</td>
                          <td className="py-3 pr-4 font-mono text-xs text-[#F4F6FA] tabular-nums">
                            {row.confidence}
                          </td>
                          <td className="py-3 pr-4 text-xs text-[#9AA3B5]">{row.support}</td>
                          <td className="py-3 text-xs text-[#CBD5E1]">{row.action}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {activeResultTab === "pdf" && (
                <div className="mt-4 rounded-lg border border-white/[0.08] bg-[#0B0D12] p-5">
                  <p className="font-mono text-xs uppercase tracking-[0.08em] text-[#60A5FA]">
                    Filtered Vitals Summary ({activeVitals.length} captured)
                  </p>
                  <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {activeVitals.map(([key, value]) => (
                      <div key={key} className="border-b border-white/[0.08] pb-2">
                        <p className="font-mono text-[11px] uppercase text-[#646E82]">{key}</p>
                        <p className="mt-1 text-base font-medium text-[#F4F6FA] tabular-nums">
                          {value}
                        </p>
                      </div>
                    ))}
                  </div>
                  <p className="mt-4 text-xs text-[#9AA3B5]">
                    Unrecorded measurements are omitted automatically instead of printing empty N/A
                    rows.
                  </p>
                </div>
              )}

              {activeResultTab === "fhir" && (
                <pre className="mt-4 max-h-[300px] overflow-auto rounded-lg border border-white/[0.08] bg-[#0B0D12] p-4 font-mono text-xs leading-relaxed text-[#CBD5E1]">
                  {JSON.stringify(fhirPayload, null, 2)}
                </pre>
              )}
            </div>
          )}
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="space-y-2 lg:col-span-4">
            {BATTLES.map((battle) => {
              const selected = selectedBattleId === battle.id;
              return (
                <button
                  key={battle.id}
                  type="button"
                  onClick={() => {
                    setSelectedBattleId(battle.id);
                    setCopiedCode(false);
                  }}
                  className={`w-full rounded-xl border p-3.5 text-left text-sm font-medium transition-colors ${
                    selected
                      ? "border-[#3B82F6] bg-[#2563EB]/10 text-[#F4F6FA]"
                      : "border-white/[0.08] bg-[#050608] text-[#9AA3B5] hover:border-white/20 hover:text-[#F4F6FA]"
                  }`}
                >
                  {battle.title}
                </button>
              );
            })}
          </div>

          <div className="space-y-4 lg:col-span-8">
            <div className="rounded-xl border border-white/[0.08] bg-[#050608] p-5">
              <p className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.08em] text-[#9AA3B5]">
                <AlertCircle className="h-4 w-4 text-[#60A5FA]" />
                Failure Mode
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#D0D7E3]">{activeBattle.error}</p>
            </div>

            <div className="rounded-xl border border-white/[0.08] bg-[#050608] p-5">
              <p className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.08em] text-[#60A5FA]">
                <CheckCircle2 className="h-4 w-4" />
                Resolution &amp; Outcome
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#D0D7E3]">{activeBattle.strategy}</p>
              <p className="mt-3 border-t border-white/[0.06] pt-3 text-xs text-[#9AA3B5]">
                {activeBattle.victory}
              </p>
            </div>

            <div className="overflow-hidden rounded-xl border border-white/[0.08] bg-[#050608]">
              <div className="flex items-center justify-between border-b border-white/[0.08] px-4 py-2.5">
                <span className="inline-flex items-center gap-2 font-mono text-xs text-[#9AA3B5]">
                  <Code2 className="h-3.5 w-3.5 text-[#3B82F6]" />
                  Diff Snapshot
                </span>
                <button
                  type="button"
                  onClick={handleCopyCode}
                  className="inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-[#0B0D12] px-2.5 py-1 text-xs text-[#D0D7E3] hover:border-[#3B82F6]"
                >
                  {copiedCode ? <Check className="h-3.5 w-3.5 text-[#60A5FA]" /> : <FileDown className="h-3.5 w-3.5" />}
                  {copiedCode ? "Copied" : "Copy Fix"}
                </button>
              </div>
              <div className="grid divide-y divide-white/[0.08] font-mono text-xs md:grid-cols-2 md:divide-x md:divide-y-0">
                <div className="p-4">
                  <p className="mb-2 text-[10px] uppercase tracking-[0.08em] text-[#646E82]">
                    Before
                  </p>
                  <pre className="whitespace-pre-wrap text-[#9AA3B5]">{activeBattle.before}</pre>
                </div>
                <div className="p-4">
                  <p className="mb-2 text-[10px] uppercase tracking-[0.08em] text-[#60A5FA]">
                    After
                  </p>
                  <pre className="whitespace-pre-wrap text-[#E2E8F0]">{activeBattle.after}</pre>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default MediGuardSandbox;
