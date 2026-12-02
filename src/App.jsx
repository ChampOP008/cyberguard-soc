import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Activity,
  AlertTriangle,
  Check,
  CheckCircle2,
  Copy,
  Download,
  Eye,
  EyeOff,
  FileWarning,
  Globe,
  KeyRound,
  LayoutDashboard,
  Link2,
  Menu,
  Network,
  RefreshCw,
  Shield,
  ShieldAlert,
  ShieldCheck,
  Terminal,
  X,
} from 'lucide-react';
import {
  analyzeAuthLogs,
  analyzePassword,
  analyzePhishingUrl,
  generateStrongPassword,
  SAMPLE_AUTH_LOGS,
  SAMPLE_LAB_HEADERS,
  SAMPLE_LAB_HTML,
  SAMPLE_PACKETS,
  scanLabApp,
} from './utils/securityEngines';

const NAV_MODULES = [
  { id: 'overview', label: 'SOC Command', badge: 'LIVE', icon: LayoutDashboard },
  { id: 'password', label: 'Password Auditor', badge: '46', icon: KeyRound },
  { id: 'packets', label: 'Packet Analyzer', badge: '47', icon: Network },
  { id: 'phishing', label: 'Phishing Detector', badge: '48', icon: Link2 },
  { id: 'scanner', label: 'AppSec Scanner', badge: '49', icon: Globe },
  { id: 'siem', label: 'Log Intrusion SIEM', badge: '50', icon: Terminal },
];

const SEV_BADGE = {
  critical: 'border-rose-500/40 bg-rose-500/15 text-rose-300',
  high: 'border-orange-500/40 bg-orange-500/15 text-orange-300',
  medium: 'border-amber-500/40 bg-amber-500/15 text-amber-300',
  low: 'border-sky-500/40 bg-sky-500/15 text-sky-300',
};

export default function App() {
  const [activeMod, setActiveMod] = useState('overview');
  const [mobileNav, setMobileNav] = useState(false);

  // Module 46: Password Auditor
  const [passwordInput, setPasswordInput] = useState('AbhayCloud#2026!');
  const [showPw, setShowPw] = useState(false);
  const pwAudit = useMemo(() => analyzePassword(passwordInput), [passwordInput]);

  // Module 47: Packet Analyzer
  const [protocolFilter, setProtocolFilter] = useState('ALL');
  const [selectedPacket, setSelectedPacket] = useState(SAMPLE_PACKETS[2]);
  const filteredPackets = useMemo(
    () =>
      protocolFilter === 'ALL'
        ? SAMPLE_PACKETS
        : SAMPLE_PACKETS.filter((p) => p.protocol === protocolFilter),
    [protocolFilter]
  );

  // Module 48: Phishing URL Detector
  const [urlInput, setUrlInput] = useState('http://paypa1-secure-verify.xyz/login?id=8842');
  const urlAudit = useMemo(() => analyzePhishingUrl(urlInput), [urlInput]);

  // Module 49: Web App Security Scanner
  const [labHeaders, setLabHeaders] = useState(SAMPLE_LAB_HEADERS);
  const [labHtml, setLabHtml] = useState(SAMPLE_LAB_HTML);
  const labFindings = useMemo(() => scanLabApp(labHeaders, labHtml), [labHeaders, labHtml]);

  // Module 50: Log Intrusion Detection
  const [authLogs, setAuthLogs] = useState(SAMPLE_AUTH_LOGS);
  const siemReport = useMemo(() => analyzeAuthLogs(authLogs), [authLogs]);
  const [copiedCmds, setCopiedCmds] = useState(false);

  const packetAnomalies = useMemo(() => SAMPLE_PACKETS.filter((p) => p.anomaly).length, []);

  const exportSocReport = () => {
    const payload = {
      platform: 'CyberGuard SOC Enterprise v3.2',
      generatedAt: new Date().toISOString(),
      modules: {
        passwordAudit: { score: pwAudit.score, verdict: pwAudit.verdict, entropyBits: pwAudit.entropyBits },
        packetCapture: { totalPackets: SAMPLE_PACKETS.length, anomalies: packetAnomalies },
        phishingCheck: urlAudit.valid ? { url: urlAudit.url, probability: urlAudit.probability, verdict: urlAudit.verdict } : null,
        owaspLabScan: { totalFindings: labFindings.length, findings: labFindings },
        siemLogAnalysis: { alerts: siemReport.alerts, flaggedIps: siemReport.flaggedIps },
      },
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'cyberguard-soc-report.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const currentNav = NAV_MODULES.find((m) => m.id === activeMod) || NAV_MODULES[0];

  return (
    <div className="flex min-h-screen bg-[#05080f] text-slate-100">
      {/* Desktop Sidebar */}
      <aside className="hidden w-64 shrink-0 flex-col justify-between border-r border-white/10 bg-[#080d17] p-4 lg:flex">
        <div>
          <div className="flex items-center gap-3 px-2 py-2">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-400 to-cyan-400 text-slate-950 shadow-lg shadow-emerald-500/20">
              <Shield className="h-5 w-5" />
            </span>
            <div>
              <p className="font-display text-base font-bold tracking-tight text-white">
                CyberGuard
              </p>
              <p className="font-mono text-[10px] font-semibold text-emerald-400">
                SOC ENTERPRISE v3.2
              </p>
            </div>
          </div>

          <nav className="mt-8 space-y-1">
            {NAV_MODULES.map((item) => {
              const Icon = item.icon;
              const active = activeMod === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveMod(item.id)}
                  className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-xs font-semibold transition ${
                    active
                      ? 'bg-emerald-400/15 text-emerald-300 ring-1 ring-emerald-400/30'
                      : 'text-slate-400 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon className="h-4 w-4" />
                    {item.label}
                  </span>
                  <span className="rounded-md bg-white/5 px-1.5 py-0.5 font-mono text-[10px]">
                    {item.badge}
                  </span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="rounded-2xl border border-white/10 bg-black/30 p-3.5">
          <p className="font-mono text-[10px] text-emerald-400 uppercase">SOC Operator</p>
          <p className="mt-1 font-display text-sm font-bold text-white">Abhay Dinesh Naik</p>
          <p className="font-mono text-[10px] text-slate-400">AWS SAA · Fortinet NSE · Mumbai</p>
        </div>
      </aside>

      {/* Main Workspace */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 flex items-center justify-between gap-3 border-b border-white/10 bg-[#05080f]/90 px-4 py-3.5 backdrop-blur-xl sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileNav((v) => !v)}
              aria-label="Toggle module navigation"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white lg:hidden"
            >
              {mobileNav ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
            <div>
              <h1 className="font-display text-base font-bold text-white sm:text-lg">
                {currentNav.label}
              </h1>
              <p className="hidden font-mono text-[10px] text-emerald-400 sm:block">
                DEFENSIVE SECURITY OPERATIONS · CLIENT-SIDE TELEMETRY
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={exportSocReport}
            className="inline-flex items-center gap-2 rounded-xl border border-emerald-400/30 bg-emerald-400/10 px-3.5 py-2 font-mono text-xs font-semibold text-emerald-300 transition hover:bg-emerald-400/20"
          >
            <Download className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Export SOC Report</span>
            <span className="sm:hidden">Export</span>
          </button>
        </header>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileNav && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden border-b border-white/10 bg-[#080d17] px-4 py-3 lg:hidden"
            >
              <div className="grid grid-cols-2 gap-2">
                {NAV_MODULES.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setActiveMod(item.id);
                        setMobileNav(false);
                      }}
                      className={`flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold ${
                        activeMod === item.id
                          ? 'bg-emerald-400 text-slate-950'
                          : 'border border-white/10 bg-white/5 text-slate-300'
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" />
                      <span className="truncate">{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Module Viewport */}
        <main className="mx-auto w-full max-w-6xl flex-1 p-4 sm:p-6 lg:p-8">
          {/* OVERVIEW */}
          {activeMod === 'overview' && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                <ExecCard label="Posture Score" value="88 / 100" sub="Defensive Baseline" color="text-emerald-400" />
                <ExecCard label="Packet Anomalies" value={packetAnomalies} sub={`${SAMPLE_PACKETS.length} captured frames`} color="text-amber-300" />
                <ExecCard label="SIEM Alerts" value={siemReport.alerts.length} sub={`${siemReport.flaggedIps.length} flagged IPs`} color="text-rose-400" />
                <ExecCard label="OWASP Lab Issues" value={labFindings.length} sub="Active Lab Audit" color="text-sky-400" />
              </div>

              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {[
                  {
                    id: 'password',
                    num: '46',
                    title: 'Password Strength Checker',
                    desc: 'Entropy calculation, crack-time estimation, breach-list check & CSPRNG generator.',
                    tag: 'BEGINNER · CRYPTO',
                    icon: KeyRound,
                  },
                  {
                    id: 'packets',
                    num: '47',
                    title: 'Network Packet Analyzer',
                    desc: 'Inspect captured TLS, DNS, HTTP & SSH packets with hex payload and anomaly flags.',
                    tag: 'INTERMEDIATE · WIRESHARK',
                    icon: Network,
                  },
                  {
                    id: 'phishing',
                    num: '48',
                    title: 'Phishing URL Detector',
                    desc: 'Feature-weighted ML classifier scoring IP hosts, punycode, risky TLDs & brand spoofing.',
                    tag: 'INTERMEDIATE · ML',
                    icon: Link2,
                  },
                  {
                    id: 'scanner',
                    num: '49',
                    title: 'Web App Security Scanner',
                    desc: 'Audit lab HTTP headers & HTML for missing CSP/HSTS, CORS wildcards & DOM XSS.',
                    tag: 'ADVANCED · OWASP',
                    icon: Globe,
                  },
                  {
                    id: 'siem',
                    num: '50',
                    title: 'Log-Based Intrusion Detection',
                    desc: 'Correlate SSH & Nginx logs to flag brute-force bursts, root logins & SQLi probes.',
                    tag: 'ADVANCED · SIEM',
                    icon: Terminal,
                  },
                ].map((card) => {
                  const Icon = card.icon;
                  return (
                    <motion.button
                      key={card.id}
                      type="button"
                      whileHover={{ y: -4 }}
                      onClick={() => setActiveMod(card.id)}
                      className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0b121f] p-5 text-left transition hover:border-emerald-400/50"
                    >
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-400/15 text-emerald-400">
                            <Icon className="h-5 w-5" />
                          </span>
                          <span className="rounded-lg bg-white/5 px-2 py-1 font-mono text-[10px] font-bold text-slate-300">
                            MODULE #{card.num}
                          </span>
                        </div>
                        <h2 className="mt-4 font-display text-base font-bold text-white group-hover:text-emerald-300">
                          {card.title}
                        </h2>
                        <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{card.desc}</p>
                      </div>
                      <p className="mt-4 font-mono text-[10px] font-semibold text-emerald-400">
                        {card.tag} →
                      </p>
                    </motion.button>
                  );
                })}
              </div>
            </div>
          )}

          {/* MODULE 46: PASSWORD AUDITOR */}
          {activeMod === 'password' && (
            <div className="grid gap-6 lg:grid-cols-12">
              <div className="space-y-4 rounded-2xl border border-white/10 bg-[#0b121f] p-6 lg:col-span-6">
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-lg font-bold text-white">
                    Password Entropy &amp; Breach Check
                  </h2>
                  <button
                    type="button"
                    onClick={() => setPasswordInput(generateStrongPassword(16))}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-400 px-3 py-1.5 font-mono text-[11px] font-bold text-slate-950 hover:bg-emerald-300"
                  >
                    <RefreshCw className="h-3.5 w-3.5" /> Generate Strong
                  </button>
                </div>

                <div className="relative">
                  <input
                    type={showPw ? 'text' : 'password'}
                    value={passwordInput}
                    onChange={(e) => setPasswordInput(e.target.value)}
                    placeholder="Enter password to evaluate..."
                    className="w-full rounded-xl border border-white/15 bg-black/50 py-3 pr-11 pl-4 font-mono text-sm text-white outline-none focus:border-emerald-400"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPw((s) => !s)}
                    aria-label="Toggle password visibility"
                    className="absolute top-1/2 right-3 -translate-y-1/2 text-slate-400 hover:text-white"
                  >
                    {showPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>

                <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/10">
                  <div
                    className={`h-full transition-all duration-300 ${
                      pwAudit.score >= 85
                        ? 'bg-emerald-400'
                        : pwAudit.score >= 60
                          ? 'bg-amber-400'
                          : 'bg-rose-500'
                    }`}
                    style={{ width: `${pwAudit.score}%` }}
                  />
                </div>

                <div className="grid grid-cols-3 gap-3 pt-1 font-mono">
                  <MiniStat label="Score" value={`${pwAudit.score}/100`} />
                  <MiniStat label="Entropy" value={`${pwAudit.entropyBits} bits`} />
                  <MiniStat label="Crack Time" value={pwAudit.crackTime} />
                </div>
              </div>

              <div className="space-y-3 rounded-2xl border border-white/10 bg-[#0b121f] p-6 lg:col-span-6">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-base font-bold text-white">Policy Validation</h3>
                  <span
                    className={`rounded-full px-3 py-0.5 font-mono text-[11px] font-bold ${
                      pwAudit.score >= 85
                        ? 'bg-emerald-500/15 text-emerald-300'
                        : pwAudit.score >= 60
                          ? 'bg-amber-500/15 text-amber-300'
                          : 'bg-rose-500/15 text-rose-300'
                    }`}
                  >
                    {pwAudit.verdict}
                  </span>
                </div>
                <div className="space-y-2 pt-2">
                  {pwAudit.rules.map((r) => (
                    <div
                      key={r.label}
                      className="flex items-center gap-2.5 rounded-xl border border-white/5 bg-black/35 px-3.5 py-2.5 text-xs"
                    >
                      {r.pass ? (
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                      ) : (
                        <AlertTriangle className="h-4 w-4 shrink-0 text-rose-400" />
                      )}
                      <span className={r.pass ? 'text-slate-200' : 'text-rose-300'}>{r.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* MODULE 47: NETWORK PACKET ANALYZER */}
          {activeMod === 'packets' && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-[#0b121f] p-4">
                <div className="flex flex-wrap gap-1.5">
                  {['ALL', 'TLSv1.3', 'DNS', 'HTTP', 'SSH', 'TCP'].map((proto) => (
                    <button
                      key={proto}
                      type="button"
                      onClick={() => setProtocolFilter(proto)}
                      className={`rounded-lg px-3 py-1.5 font-mono text-xs font-semibold ${
                        protocolFilter === proto
                          ? 'bg-emerald-400 text-slate-950'
                          : 'bg-white/5 text-slate-300 hover:bg-white/10'
                      }`}
                    >
                      {proto}
                    </button>
                  ))}
                </div>
                <span className="font-mono text-xs text-slate-400">
                  Showing {filteredPackets.length} of {SAMPLE_PACKETS.length} captured frames
                </span>
              </div>

              <div className="grid gap-5 lg:grid-cols-12">
                <div className="min-w-0 overflow-x-auto rounded-2xl border border-white/10 bg-[#0b121f] lg:col-span-8">
                  <table className="w-full text-left font-mono text-xs">
                    <thead className="border-b border-white/10 bg-black/40 text-[10px] text-slate-400 uppercase">
                      <tr>
                        <th className="px-4 py-3">Time</th>
                        <th className="px-4 py-3">Source → Dest</th>
                        <th className="px-4 py-3">Proto</th>
                        <th className="px-4 py-3">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {filteredPackets.map((pkt) => (
                        <tr
                          key={pkt.id}
                          onClick={() => setSelectedPacket(pkt)}
                          className={`cursor-pointer transition ${
                            selectedPacket?.id === pkt.id
                              ? 'bg-emerald-400/10'
                              : 'hover:bg-white/5'
                          }`}
                        >
                          <td className="px-4 py-3 text-slate-400">{pkt.time}</td>
                          <td className="px-4 py-3 text-white">
                            {pkt.src} <span className="text-emerald-400">→</span> {pkt.dst}
                          </td>
                          <td className="px-4 py-3 text-sky-300">{pkt.protocol}</td>
                          <td className="px-4 py-3">
                            {pkt.anomaly ? (
                              <span className="rounded bg-rose-500/20 px-2 py-0.5 text-[10px] text-rose-300">
                                ANOMALY
                              </span>
                            ) : (
                              <span className="rounded bg-emerald-500/15 px-2 py-0.5 text-[10px] text-emerald-300">
                                CLEAN
                              </span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {selectedPacket && (
                  <div className="min-w-0 space-y-3 rounded-2xl border border-white/10 bg-[#0b121f] p-5 lg:col-span-4">
                    <p className="font-mono text-[10px] font-bold text-emerald-400 uppercase">
                      Frame #{selectedPacket.id} Inspector
                    </p>
                    <p className="text-sm font-semibold text-white">{selectedPacket.info}</p>
                    <div className="space-y-1.5 font-mono text-xs text-slate-300">
                      <p>Protocol: {selectedPacket.protocol}</p>
                      <p>TCP/UDP Flags: {selectedPacket.flags}</p>
                      <p>Length: {selectedPacket.length} bytes</p>
                    </div>
                    {selectedPacket.anomaly && (
                      <div className="rounded-xl border border-rose-500/30 bg-rose-500/15 p-3 text-xs text-rose-200">
                        {selectedPacket.anomaly}
                      </div>
                    )}
                    <div>
                      <p className="mb-1 font-mono text-[10px] text-slate-400 uppercase">
                        Hex Payload Preview
                      </p>
                      <pre className="overflow-x-auto whitespace-pre-wrap break-all rounded-xl bg-black/50 p-3 font-mono text-[11px] text-emerald-300">
                        {selectedPacket.hex}
                      </pre>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* MODULE 48: PHISHING URL DETECTOR */}
          {activeMod === 'phishing' && (
            <div className="space-y-5">
              <div className="rounded-2xl border border-white/10 bg-[#0b121f] p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="font-display text-lg font-bold text-white">
                    ML URL Feature Phishing Detector
                  </h2>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => setUrlInput('https://github.com/ChampOP008')}
                      className="rounded-lg border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-1 font-mono text-[10px] text-emerald-300"
                    >
                      Test Safe URL
                    </button>
                    <button
                      type="button"
                      onClick={() => setUrlInput('http://paypa1-secure-verify.xyz/login?id=8842')}
                      className="rounded-lg border border-rose-400/30 bg-rose-400/10 px-2.5 py-1 font-mono text-[10px] text-rose-300"
                    >
                      Test Phishing URL
                    </button>
                  </div>
                </div>

                <input
                  type="text"
                  value={urlInput}
                  onChange={(e) => setUrlInput(e.target.value)}
                  placeholder="Enter URL to evaluate..."
                  className="mt-4 w-full rounded-xl border border-white/15 bg-black/50 px-4 py-3 font-mono text-xs text-white outline-none focus:border-emerald-400"
                />
              </div>

              {urlAudit.valid ? (
                <div className="grid gap-5 lg:grid-cols-12">
                  <div className="flex flex-col justify-center rounded-2xl border border-white/10 bg-[#0b121f] p-6 text-center lg:col-span-4">
                    <p className="font-mono text-[10px] text-slate-400 uppercase">Phishing Risk Score</p>
                    <p
                      className={`mt-2 font-display text-5xl font-bold ${
                        urlAudit.probability >= 55
                          ? 'text-rose-400'
                          : urlAudit.probability >= 25
                            ? 'text-amber-300'
                            : 'text-emerald-400'
                      }`}
                    >
                      {urlAudit.probability}%
                    </p>
                    <p className="mt-2 font-mono text-xs font-bold text-white">{urlAudit.verdict}</p>
                    <p className="mt-1 truncate font-mono text-[11px] text-slate-400">
                      Host: {urlAudit.host}
                    </p>
                  </div>

                  <div className="grid gap-2.5 sm:grid-cols-2 lg:col-span-8">
                    {urlAudit.features.map((feat) => (
                      <div
                        key={feat.name}
                        className={`rounded-xl border p-3.5 ${
                          feat.triggered
                            ? 'border-rose-500/35 bg-rose-500/10'
                            : 'border-white/10 bg-[#0b121f]'
                        }`}
                      >
                        <div className="flex items-center justify-between font-mono text-xs">
                          <span className="font-bold text-white">{feat.name}</span>
                          <span className={feat.triggered ? 'text-rose-300' : 'text-emerald-400'}>
                            {feat.triggered ? `+${feat.weight} risk` : 'PASS'}
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-slate-400">{feat.detail}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <p className="font-mono text-xs text-rose-400">{urlAudit.error}</p>
              )}
            </div>
          )}

          {/* MODULE 49: WEB APP SECURITY SCANNER */}
          {activeMod === 'scanner' && (
            <div className="grid gap-6 lg:grid-cols-12">
              <div className="space-y-4 rounded-2xl border border-white/10 bg-[#0b121f] p-5 lg:col-span-6">
                <h2 className="font-display text-base font-bold text-white">
                  Lab HTTP Headers &amp; HTML Input
                </h2>
                <div>
                  <label className="mb-1 block font-mono text-[10px] text-slate-400 uppercase">
                    HTTP Response Headers
                  </label>
                  <textarea
                    rows={6}
                    value={labHeaders}
                    onChange={(e) => setLabHeaders(e.target.value)}
                    className="w-full rounded-xl border border-white/10 bg-black/50 p-3 font-mono text-xs text-sky-300 outline-none focus:border-emerald-400"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-mono text-[10px] text-slate-400 uppercase">
                    HTML / Template Snippet
                  </label>
                  <textarea
                    rows={6}
                    value={labHtml}
                    onChange={(e) => setLabHtml(e.target.value)}
                    className="w-full rounded-xl border border-white/10 bg-black/50 p-3 font-mono text-xs text-emerald-300 outline-none focus:border-emerald-400"
                  />
                </div>
              </div>

              <div className="space-y-3 rounded-2xl border border-white/10 bg-[#0b121f] p-5 lg:col-span-6">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-base font-bold text-white">
                    OWASP Lab Findings ({labFindings.length})
                  </h3>
                  <ShieldCheck className="h-4 w-4 text-emerald-400" />
                </div>
                <div className="max-h-[420px] space-y-2.5 overflow-y-auto pr-1">
                  {labFindings.length > 0 ? (
                    labFindings.map((f, idx) => (
                      <div key={idx} className="rounded-xl border border-white/10 bg-black/40 p-3.5">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-[10px] text-slate-400">{f.owasp}</span>
                          <span
                            className={`rounded-full border px-2 py-0.5 font-mono text-[10px] font-bold uppercase ${
                              SEV_BADGE[f.severity] || SEV_BADGE.medium
                            }`}
                          >
                            {f.severity}
                          </span>
                        </div>
                        <p className="mt-1 text-xs font-bold text-white">{f.title}</p>
                        <p className="mt-1 font-mono text-[11px] text-emerald-300">{f.remediation}</p>
                      </div>
                    ))
                  ) : (
                    <p className="font-mono text-xs text-emerald-400">
                      All baseline OWASP header &amp; DOM checks passed.
                    </p>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* MODULE 50: LOG-BASED INTRUSION DETECTION */}
          {activeMod === 'siem' && (
            <div className="grid gap-6 lg:grid-cols-12">
              <div className="space-y-3 rounded-2xl border border-white/10 bg-[#0b121f] p-5 lg:col-span-6">
                <h2 className="font-display text-base font-bold text-white">
                  Auth / Nginx Server Log Stream
                </h2>
                <textarea
                  rows={12}
                  value={authLogs}
                  onChange={(e) => setAuthLogs(e.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-black/50 p-3 font-mono text-[11px] text-slate-300 outline-none focus:border-emerald-400"
                />
                <p className="font-mono text-[11px] text-slate-400">
                  Correlated {siemReport.totalLines} log lines across {siemReport.uniqueIps} unique IP(s).
                </p>
              </div>

              <div className="space-y-4 rounded-2xl border border-white/10 bg-[#0b121f] p-5 lg:col-span-6">
                <div className="flex items-center justify-between">
                  <h3 className="flex items-center gap-2 font-display text-base font-bold text-white">
                    <ShieldAlert className="h-4 w-4 text-rose-400" />
                    SIEM Intrusion Alerts ({siemReport.alerts.length})
                  </h3>
                  {siemReport.blockCommands.length > 0 && (
                    <button
                      type="button"
                      onClick={() => {
                        navigator.clipboard?.writeText(siemReport.blockCommands.join('\n'));
                        setCopiedCmds(true);
                        setTimeout(() => setCopiedCmds(false), 2000);
                      }}
                      className="inline-flex items-center gap-1 rounded-lg border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-1 font-mono text-[10px] text-emerald-300"
                    >
                      {copiedCmds ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                      {copiedCmds ? 'Copied UFW' : 'Copy UFW Rules'}
                    </button>
                  )}
                </div>

                <div className="space-y-2.5">
                  {siemReport.alerts.map((alert, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl border border-rose-500/25 bg-rose-500/10 p-3.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-xs font-bold text-white">{alert.ip}</span>
                        <span
                          className={`rounded-full border px-2 py-0.5 font-mono text-[10px] font-bold uppercase ${
                            SEV_BADGE[alert.severity] || SEV_BADGE.high
                          }`}
                        >
                          {alert.severity}
                        </span>
                      </div>
                      <p className="mt-1 text-xs font-semibold text-rose-200">{alert.type}</p>
                      <p className="mt-1 text-xs text-slate-300">{alert.detail}</p>
                    </div>
                  ))}
                </div>

                {siemReport.blockCommands.length > 0 && (
                  <pre className="overflow-x-auto rounded-xl border border-white/10 bg-black/50 p-3 font-mono text-[11px] text-emerald-300">
                    {siemReport.blockCommands.join('\n')}
                  </pre>
                )}
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

function ExecCard({ label, value, sub, color }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-[#0b121f] p-4">
      <p className="font-mono text-[10px] tracking-wider text-slate-400 uppercase">{label}</p>
      <p className={`mt-1 font-display text-2xl font-bold ${color}`}>{value}</p>
      <p className="mt-0.5 font-mono text-[10px] text-slate-500">{sub}</p>
    </div>
  );
}

function MiniStat({ label, value }) {
  return (
    <div className="rounded-xl border border-white/10 bg-black/40 p-2.5">
      <p className="text-[10px] text-slate-400 uppercase">{label}</p>
      <p className="mt-0.5 text-xs font-bold text-white">{value}</p>
    </div>
  );
}
