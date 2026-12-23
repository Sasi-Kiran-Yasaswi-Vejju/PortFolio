"use client";

import type { ProjectVisualKey } from "@/types/portfolio";

/**
 * Crisp, domain-specific SVG architectural thumbnails for every project.
 * Zero broken external assets, razor-sharp at every DPR and theme.
 */
export function ProjectVisual({
  variant,
  compact = false,
}: {
  variant: ProjectVisualKey;
  compact?: boolean;
}) {
  const heightClass = compact ? "h-48 sm:h-56" : "h-44";

  switch (variant) {
    case "drl-cloud":
      return (
        <div
          className={`relative ${heightClass} w-full overflow-hidden bg-gradient-to-br from-[#071426] via-[#0B1F3A] to-[#1A1238]`}
        >
          <svg
            viewBox="0 0 400 200"
            className="h-full w-full"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="drlLine" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#22d3ee" />
                <stop offset="100%" stopColor="#8b5cf6" />
              </linearGradient>
            </defs>
            {/* subtle grid */}
            <path
              d="M0 40H400M0 80H400M0 120H400M0 160H400M80 0V200M160 0V200M240 0V200M320 0V200"
              stroke="rgba(148,163,184,0.08)"
              strokeWidth="1"
            />
            {/* SARIMA wave */}
            <path
              d="M15 150 Q65 100 115 130 T215 95 T315 110 T385 62"
              fill="none"
              stroke="url(#drlLine)"
              strokeWidth="2.5"
              opacity="0.9"
            />
            {/* DQN & PPO nodes */}
            <line x1="88" y1="78" x2="180" y2="55" stroke="#22d3ee" strokeOpacity="0.45" strokeWidth="1.5" strokeDasharray="4 4" />
            <line x1="88" y1="78" x2="180" y2="105" stroke="#3b82f6" strokeOpacity="0.45" strokeWidth="1.5" strokeDasharray="4 4" />
            <line x1="180" y1="55" x2="295" y2="45" stroke="#22d3ee" strokeOpacity="0.55" strokeWidth="1.5" />
            <line x1="180" y1="105" x2="295" y2="95" stroke="#8b5cf6" strokeOpacity="0.55" strokeWidth="1.5" />
            <line x1="180" y1="105" x2="295" y2="145" stroke="#3b82f6" strokeOpacity="0.45" strokeWidth="1.5" />

            <rect x="28" y="58" width="90" height="40" rx="8" fill="#0f2542" stroke="#22d3ee" strokeOpacity="0.7" />
            <text x="73" y="75" textAnchor="middle" fill="#67e8f9" fontSize="9" fontFamily="monospace">AZURE V2</text>
            <text x="73" y="88" textAnchor="middle" fill="#cbd5e1" fontSize="8" fontFamily="monospace">Trace Stream</text>

            <rect x="148" y="34" width="84" height="36" rx="8" fill="#0d2b45" stroke="#22d3ee" />
            <text x="190" y="50" textAnchor="middle" fill="#22d3ee" fontSize="9" fontWeight="700" fontFamily="monospace">DQN Agent</text>
            <text x="190" y="61" textAnchor="middle" fill="#94a3b8" fontSize="7.5" fontFamily="monospace">Dispatch + Shield</text>

            <rect x="148" y="88" width="84" height="36" rx="8" fill="#1e1945" stroke="#8b5cf6" />
            <text x="190" y="104" textAnchor="middle" fill="#c4b5fd" fontSize="9" fontWeight="700" fontFamily="monospace">PPO Agent</text>
            <text x="190" y="115" textAnchor="middle" fill="#94a3b8" fontSize="7.5" fontFamily="monospace">Auto-SARIMA</text>

            {["CPU", "GPU", "STOR / IO"].map((pool, i) => (
              <g key={pool}>
                <rect x="285" y={28 + i * 48} width="84" height="32" rx="7" fill="#0b1526" stroke="#3b82f6" strokeOpacity="0.55" />
                <circle cx="299" cy={44 + i * 48} r="4" fill={i === 1 ? "#a78bfa" : "#22d3ee"} />
                <text x="334" y={47 + i * 48} textAnchor="middle" fill="#e2e8f0" fontSize="9" fontFamily="monospace">{pool}</text>
              </g>
            ))}

            <rect x="28" y="148" width="110" height="24" rx="6" fill="rgba(16,185,129,0.14)" stroke="#10b981" strokeOpacity="0.5" />
            <text x="83" y="163" textAnchor="middle" fill="#6ee7b7" fontSize="8.5" fontFamily="monospace">ADRS · ICCI 2026</text>
          </svg>
        </div>
      );

    case "cyber-sentinel":
      return (
        <div
          className={`relative ${heightClass} w-full overflow-hidden bg-gradient-to-br from-[#0A0F1F] via-[#10182E] to-[#1D1030]`}
        >
          <svg viewBox="0 0 400 200" className="h-full w-full" aria-hidden="true">
            <path d="M0 50H400M0 100H400M0 150H400M100 0V200M200 0V200M300 0V200" stroke="rgba(148,163,184,0.07)" />
            {/* State space graph edges */}
            <path d="M85 100 L175 56 L265 56 L332 100" fill="none" stroke="#22d3ee" strokeWidth="2.5" />
            <path d="M85 100 L175 144 L332 100" fill="none" stroke="#f43f5e" strokeWidth="1.5" strokeDasharray="5 5" opacity="0.65" />
            {/* Shield icon */}
            <path d="M85 72 L112 82 V106 C112 122 99 133 85 138 C71 133 58 122 58 106 V82 Z" fill="#0d233d" stroke="#22d3ee" strokeWidth="2" />
            <text x="85" y="106" textAnchor="middle" fill="#67e8f9" fontSize="9" fontWeight="700" fontFamily="monospace">IDS</text>

            {/* Nodes */}
            <circle cx="175" cy="56" r="18" fill="#0f2542" stroke="#22d3ee" strokeWidth="2" />
            <text x="175" y="59" textAnchor="middle" fill="#e2e8f0" fontSize="8" fontFamily="monospace">A* g+h</text>

            <circle cx="265" cy="56" r="18" fill="#1e1b4b" stroke="#8b5cf6" strokeWidth="2" />
            <text x="265" y="59" textAnchor="middle" fill="#c4b5fd" fontSize="8" fontFamily="monospace">BLOCK</text>

            <circle cx="175" cy="144" r="15" fill="#2c1220" stroke="#fb7185" strokeOpacity="0.8" strokeWidth="1.5" />
            <text x="175" y="147" textAnchor="middle" fill="#fda4af" fontSize="7.5" fontFamily="monospace">BFS</text>

            <circle cx="332" cy="100" r="22" fill="#062c22" stroke="#10b981" strokeWidth="2" />
            <text x="332" y="103" textAnchor="middle" fill="#6ee7b7" fontSize="8" fontWeight="700" fontFamily="monospace">SAFE</text>

            <rect x="28" y="160" width="128" height="22" rx="6" fill="rgba(34,211,238,0.12)" stroke="#22d3ee" strokeOpacity="0.4" />
            <text x="92" y="174" textAnchor="middle" fill="#67e8f9" fontSize="8" fontFamily="monospace">100% Prec · A* −16.7%</text>
          </svg>
        </div>
      );

    case "prove-once":
      return (
        <div
          className={`relative ${heightClass} w-full overflow-hidden bg-gradient-to-br from-[#0B0F26] via-[#17123A] to-[#0A1E2F]`}
        >
          <svg viewBox="0 0 400 200" className="h-full w-full" aria-hidden="true">
            {/* Merkle Tree */}
            <line x1="200" y1="42" x2="128" y2="96" stroke="#8b5cf6" strokeWidth="1.8" strokeOpacity="0.7" />
            <line x1="200" y1="42" x2="272" y2="96" stroke="#22d3ee" strokeWidth="1.8" strokeOpacity="0.7" />
            <line x1="128" y1="96" x2="88" y2="146" stroke="#8b5cf6" strokeWidth="1.4" strokeOpacity="0.45" />
            <line x1="128" y1="96" x2="168" y2="146" stroke="#8b5cf6" strokeWidth="1.4" strokeOpacity="0.45" />
            <line x1="272" y1="96" x2="232" y2="146" stroke="#22d3ee" strokeWidth="1.4" strokeOpacity="0.45" />
            <line x1="272" y1="96" x2="312" y2="146" stroke="#22d3ee" strokeWidth="1.4" strokeOpacity="0.85" />

            <rect x="148" y="22" width="104" height="32" rx="8" fill="#1e1b4b" stroke="#a78bfa" strokeWidth="2" />
            <text x="200" y="42" textAnchor="middle" fill="#e9d5ff" fontSize="9.5" fontWeight="700" fontFamily="monospace">GROTH16 ROOT</text>

            <circle cx="128" cy="96" r="16" fill="#1b153c" stroke="#8b5cf6" strokeWidth="1.6" />
            <text x="128" y="99" textAnchor="middle" fill="#c4b5fd" fontSize="8" fontFamily="monospace">H12</text>

            <circle cx="272" cy="96" r="16" fill="#0d2638" stroke="#22d3ee" strokeWidth="1.6" />
            <text x="272" y="99" textAnchor="middle" fill="#67e8f9" fontSize="8" fontFamily="monospace">H34</text>

            {[88, 168, 232, 312].map((cx, i) => (
              <g key={cx}>
                <rect
                  x={cx - 24}
                  y="134"
                  width="48"
                  height="26"
                  rx="6"
                  fill={i === 3 ? "#06332c" : "#111827"}
                  stroke={i === 3 ? "#34d399" : "#475569"}
                  strokeWidth="1.4"
                />
                <text
                  x={cx}
                  y="150"
                  textAnchor="middle"
                  fill={i === 3 ? "#6ee7b7" : "#94a3b8"}
                  fontSize="8"
                  fontFamily="monospace"
                >
                  {i === 3 ? "PROOF" : `L${i + 1}`}
                </text>
              </g>
            ))}

            <text x="200" y="182" textAnchor="middle" fill="#94a3b8" fontSize="8.5" fontFamily="monospace">
              Circom · Poseidon · Zero Personal Data Revealed
            </text>
          </svg>
        </div>
      );

    case "doc-verify":
      return (
        <div
          className={`relative ${heightClass} w-full overflow-hidden bg-gradient-to-br from-[#071821] via-[#0B1E2E] to-[#131836]`}
        >
          <svg viewBox="0 0 400 200" className="h-full w-full" aria-hidden="true">
            <rect x="64" y="34" width="98" height="128" rx="10" fill="#0f2537" stroke="#22d3ee" strokeOpacity="0.6" strokeWidth="1.8" />
            <rect x="80" y="54" width="66" height="6" rx="3" fill="#22d3ee" fillOpacity="0.45" />
            <rect x="80" y="70" width="52" height="6" rx="3" fill="#94a3b8" fillOpacity="0.3" />
            <rect x="80" y="86" width="60" height="6" rx="3" fill="#94a3b8" fillOpacity="0.3" />
            <rect x="80" y="114" width="66" height="28" rx="6" fill="rgba(34,211,238,0.12)" stroke="#22d3ee" strokeOpacity="0.4" />
            <text x="113" y="132" textAnchor="middle" fill="#67e8f9" fontSize="8.5" fontFamily="monospace">SHA-256</text>

            <path d="M168 98 H222" stroke="#3b82f6" strokeWidth="2" strokeDasharray="4 4" />
            <circle cx="195" cy="98" r="14" fill="#172554" stroke="#60a5fa" strokeWidth="1.6" />
            <text x="195" y="101" textAnchor="middle" fill="#93c5fd" fontSize="8" fontFamily="monospace">KEY</text>

            <rect x="228" y="42" width="110" height="112" rx="10" fill="#111c38" stroke="#8b5cf6" strokeOpacity="0.65" strokeWidth="1.8" />
            <text x="283" y="72" textAnchor="middle" fill="#c4b5fd" fontSize="10" fontWeight="700" fontFamily="monospace">AES-256</text>
            <text x="283" y="90" textAnchor="middle" fill="#94a3b8" fontSize="8.5" fontFamily="monospace">+ RSA Wrapped</text>
            <rect x="246" y="108" width="74" height="26" rx="13" fill="rgba(16,185,129,0.16)" stroke="#10b981" strokeOpacity="0.6" />
            <text x="283" y="124" textAnchor="middle" fill="#6ee7b7" fontSize="8.5" fontFamily="monospace">VERIFIED ✓</text>

            <text x="200" y="182" textAnchor="middle" fill="#94a3b8" fontSize="8.5" fontFamily="monospace">
              JWT · RBAC · MongoDB Encrypted Vault
            </text>
          </svg>
        </div>
      );

    case "documentor":
      return (
        <div
          className={`relative ${heightClass} w-full overflow-hidden bg-gradient-to-br from-[#0A1628] via-[#131936] to-[#0B2230]`}
        >
          <svg viewBox="0 0 400 200" className="h-full w-full" aria-hidden="true">
            <rect x="34" y="34" width="145" height="122" rx="10" fill="#0d1b30" stroke="#3b82f6" strokeOpacity="0.5" />
            <text x="50" y="56" fill="#60a5fa" fontSize="9" fontWeight="700" fontFamily="monospace">LocalRQA · RAG</text>
            <rect x="50" y="68" width="110" height="7" rx="3" fill="#475569" fillOpacity="0.55" />
            <rect x="50" y="83" width="90" height="7" rx="3" fill="#475569" fillOpacity="0.45" />
            <rect x="50" y="102" width="112" height="36" rx="7" fill="rgba(34,211,238,0.1)" stroke="#22d3ee" strokeOpacity="0.45" />
            <text x="106" y="124" textAnchor="middle" fill="#67e8f9" fontSize="8" fontFamily="monospace">PDF / TXT → Vector</text>

            <path d="M182 95 H216" stroke="#22d3ee" strokeWidth="2" />
            <polygon points="214,90 223,95 214,100" fill="#22d3ee" />

            <rect x="224" y="34" width="142" height="122" rx="10" fill="#171436" stroke="#8b5cf6" strokeOpacity="0.55" />
            <text x="240" y="56" fill="#c4b5fd" fontSize="9" fontWeight="700" fontFamily="monospace">CodeScribe · LLM</text>
            <text x="240" y="78" fill="#6ee7b7" fontSize="8.5" fontFamily="monospace"># Auto docstring</text>
            <text x="240" y="96" fill="#e2e8f0" fontSize="8.5" fontFamily="monospace">def solve(ctx):</text>
            <text x="240" y="114" fill="#94a3b8" fontSize="8" fontFamily="monospace">  return rag(ctx)</text>
            <rect x="240" y="126" width="92" height="18" rx="5" fill="rgba(16,185,129,0.14)" />
            <text x="286" y="138" textAnchor="middle" fill="#6ee7b7" fontSize="7.5" fontFamily="monospace">100% Local</text>

            <text x="200" y="182" textAnchor="middle" fill="#94a3b8" fontSize="8.5" fontFamily="monospace">
              Privacy-First Documentation &amp; Retrieval
            </text>
          </svg>
        </div>
      );

    case "robotics":
      return (
        <div
          className={`relative ${heightClass} w-full overflow-hidden bg-gradient-to-br from-[#0A1320] via-[#0F1F2E] to-[#1D1528]`}
        >
          <svg viewBox="0 0 400 200" className="h-full w-full" aria-hidden="true">
            {/* Safety zones */}
            <circle cx="250" cy="95" r="70" fill="rgba(16,185,129,0.06)" stroke="#10b981" strokeOpacity="0.35" strokeDasharray="4 4" />
            <circle cx="250" cy="95" r="44" fill="rgba(245,158,11,0.09)" stroke="#f59e0b" strokeOpacity="0.55" strokeDasharray="3 3" />
            <circle cx="250" cy="95" r="18" fill="rgba(244,63,94,0.22)" stroke="#fb7185" strokeWidth="1.5" />
            {/* Moving obstacle vector */}
            <line x1="330" y1="60" x2="270" y2="85" stroke="#fb7185" strokeWidth="1.8" strokeDasharray="4 3" />
            <text x="250" y="98" textAnchor="middle" fill="#fda4af" fontSize="7.5" fontFamily="monospace">OBS</text>

            {/* Robotic Arm */}
            <line x1="95" y1="168" x2="148" y2="108" stroke="#e2e8f0" strokeWidth="10" strokeLinecap="round" />
            <line x1="148" y1="108" x2="214" y2="95" stroke="#22d3ee" strokeWidth="8" strokeLinecap="round" />
            <rect x="68" y="160" width="54" height="16" rx="4" fill="#1e293b" stroke="#64748b" />
            <circle cx="95" cy="164" r="7" fill="#3b82f6" />
            <circle cx="148" cy="108" r="8" fill="#0ea5e9" stroke="#e0f2fe" strokeWidth="2" />
            <circle cx="214" cy="95" r="6" fill="#22d3ee" />

            <text x="42" y="42" fill="#67e8f9" fontSize="9.5" fontWeight="700" fontFamily="monospace">ABB IRB120</text>
            <text x="42" y="57" fill="#94a3b8" fontSize="8" fontFamily="monospace">6-DOF · Scenario 5</text>
            <text x="42" y="74" fill="#6ee7b7" fontSize="8" fontFamily="monospace">Min clr: 0.041 m</text>
          </svg>
        </div>
      );

    case "growth-engine":
      return (
        <div
          className={`relative ${heightClass} w-full overflow-hidden bg-gradient-to-br from-[#0A1328] via-[#131A38] to-[#0B1E33]`}
        >
          <svg viewBox="0 0 400 200" className="h-full w-full" aria-hidden="true">
            {[42, 68, 92, 118, 146].map((h, i) => (
              <rect
                key={h}
                x={48 + i * 44}
                y={162 - h * 0.7}
                width="26"
                height={h * 0.7}
                rx="5"
                fill={i === 4 ? "#22d3ee" : i === 3 ? "#3b82f6" : "#6366f1"}
                fillOpacity={0.35 + i * 0.14}
              />
            ))}
            <path d="M55 128 Q135 100 200 84 T340 44" fill="none" stroke="#22d3ee" strokeWidth="2.5" />
            <circle cx="340" cy="44" r="5" fill="#22d3ee" />
            <rect x="258" y="64" width="110" height="44" rx="8" fill="#0f213d" stroke="#3b82f6" strokeOpacity="0.55" />
            <text x="313" y="83" textAnchor="middle" fill="#67e8f9" fontSize="10" fontWeight="700" fontFamily="monospace">500 Target</text>
            <text x="313" y="98" textAnchor="middle" fill="#94a3b8" fontSize="8" fontFamily="monospace">Funnel + Referrals</text>
            <text x="48" y="34" fill="#cbd5e1" fontSize="9" fontFamily="monospace">React 19 · TS · Analytics</text>
          </svg>
        </div>
      );

    case "consensus":
      return (
        <div
          className={`relative ${heightClass} w-full overflow-hidden bg-gradient-to-br from-[#091224] via-[#111938] to-[#1A1032]`}
        >
          <svg viewBox="0 0 400 200" className="h-full w-full" aria-hidden="true">
            <polygon points="200,30 280,145 120,145" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" strokeWidth="1.8" />
            <polygon points="200,52 256,134 144,134" fill="rgba(34,211,238,0.14)" stroke="#22d3ee" strokeWidth="1.8" />
            <circle cx="200" cy="30" r="6" fill="#22d3ee" />
            <circle cx="280" cy="145" r="6" fill="#8b5cf6" />
            <circle cx="120" cy="145" r="6" fill="#3b82f6" />
            <text x="200" y="21" textAnchor="middle" fill="#67e8f9" fontSize="8.5" fontFamily="monospace">Security</text>
            <text x="302" y="158" textAnchor="middle" fill="#c4b5fd" fontSize="8.5" fontFamily="monospace">Scalability</text>
            <text x="98" y="158" textAnchor="middle" fill="#93c5fd" fontSize="8.5" fontFamily="monospace">Decentral.</text>
            <text x="200" y="182" textAnchor="middle" fill="#94a3b8" fontSize="8.5" fontFamily="monospace">
              12 Algorithms · Trilemma &amp; Simulator
            </text>
          </svg>
        </div>
      );

    case "smart-car":
      return (
        <div
          className={`relative ${heightClass} w-full overflow-hidden bg-gradient-to-br from-[#0A131E] via-[#131D2B] to-[#1F1228]`}
        >
          <svg viewBox="0 0 400 200" className="h-full w-full" aria-hidden="true">
            <rect x="135" y="54" width="130" height="90" rx="12" fill="#0f2136" stroke="#22d3ee" strokeWidth="2" />
            <text x="200" y="92" textAnchor="middle" fill="#67e8f9" fontSize="11" fontWeight="700" fontFamily="monospace">STM32F4</text>
            <text x="200" y="110" textAnchor="middle" fill="#94a3b8" fontSize="8.5" fontFamily="monospace">Bare-Metal C</text>
            <text x="200" y="126" textAnchor="middle" fill="#6ee7b7" fontSize="7.5" fontFamily="monospace">SysTick 1ms</text>
            {[
              { x: 42, y: 66, label: "MPU6050" },
              { x: 42, y: 112, label: "HC-SR04" },
              { x: 298, y: 66, label: "MQ-2 GAS" },
              { x: 298, y: 112, label: "HC-05 BT" },
            ].map((node) => (
              <g key={node.label}>
                <line
                  x1={node.x < 150 ? node.x + 62 : node.x}
                  y1={node.y + 13}
                  x2={node.x < 150 ? 135 : 265}
                  y2={node.y + 13}
                  stroke="#8b5cf6"
                  strokeOpacity="0.6"
                  strokeWidth="1.5"
                />
                <rect x={node.x} y={node.y} width="62" height="26" rx="6" fill="#171b33" stroke="#8b5cf6" strokeOpacity="0.55" />
                <text x={node.x + 31} y={node.y + 16} textAnchor="middle" fill="#cbd5e1" fontSize="7.8" fontFamily="monospace">{node.label}</text>
              </g>
            ))}
            <text x="200" y="178" textAnchor="middle" fill="#94a3b8" fontSize="8.5" fontFamily="monospace">
              Real-Time Impact &amp; Hazard Telemetry
            </text>
          </svg>
        </div>
      );
  }
}
