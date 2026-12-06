import {motion} from 'motion/react';

export function AuthMatrixDiagram({expanded = false}: {expanded?: boolean}) {
  return (
    <div
      className={`relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#09090B] text-zinc-100 ${
        expanded ? 'p-8 lg:p-10' : 'p-5'
      }`}
    >
      <div className="flex items-center justify-between font-mono text-[11px] text-zinc-400 tabular-nums">
        <span>OWASP API1:2023 · BOLA Diff Matrix</span>
        <span className="text-[#F87171]">450 req/s</span>
      </div>

      <div className="my-auto py-3">
        <svg
          viewBox="0 0 360 140"
          className="w-full overflow-visible"
          role="img"
          aria-label="Multi-role API authorization replay matrix diagram"
        >
          {/* Grid columns */}
          <rect x="16" y="16" width="96" height="108" rx="8" fill="#18181B" stroke="#27272A" strokeWidth="1" />
          <rect x="132" y="16" width="96" height="108" rx="8" fill="#18181B" stroke="#27272A" strokeWidth="1" />
          <rect x="248" y="16" width="96" height="108" rx="8" fill="#18181B" stroke="#DC2626" strokeWidth="1.25" />

          {/* Connector flow lines with animated packet pulse */}
          <path d="M 112 48 L 132 48" stroke="#71717A" strokeWidth="1.5" strokeDasharray="3 3" />
          <path d="M 228 48 L 248 48" stroke="#A1A1AA" strokeWidth="1.5" />
          <path d="M 112 92 L 132 92" stroke="#71717A" strokeWidth="1.5" strokeDasharray="3 3" />
          <path d="M 228 92 L 248 92" stroke="#EF4444" strokeWidth="1.5" />

          <motion.circle
            r="2.5"
            fill="#F87171"
            initial={{cx: 112, cy: 92, opacity: 0}}
            animate={{cx: [112, 132, 228, 248], opacity: [0, 1, 1, 0]}}
            transition={{duration: 2.4, repeat: Infinity, ease: 'linear'}}
          />
          <motion.circle
            r="2.5"
            fill="#10B981"
            initial={{cx: 112, cy: 48, opacity: 0}}
            animate={{cx: [112, 132, 228, 248], opacity: [0, 1, 1, 0]}}
            transition={{duration: 2.4, delay: 1.2, repeat: Infinity, ease: 'linear'}}
          />

          {/* Node Labels */}
          <text x="64" y="42" textAnchor="middle" fill="#FAFAFA" fontSize="10" fontFamily="monospace">
            Tenant A JWT
          </text>
          <text x="64" y="64" textAnchor="middle" fill="#A1A1AA" fontSize="9" fontFamily="monospace">
            GET /org/402
          </text>
          <text x="64" y="96" textAnchor="middle" fill="#A1A1AA" fontSize="9" fontFamily="monospace">
            PATCH /org/402
          </text>

          <text x="180" y="42" textAnchor="middle" fill="#FAFAFA" fontSize="10" fontFamily="monospace">
            Replay Proxy
          </text>
          <text x="180" y="64" textAnchor="middle" fill="#D4D4D8" fontSize="9" fontFamily="monospace">
            Swap Bearer B
          </text>
          <text x="180" y="96" textAnchor="middle" fill="#F87171" fontSize="9" fontFamily="monospace">
            Strip Scope
          </text>

          <text x="296" y="42" textAnchor="middle" fill="#FAFAFA" fontSize="10" fontFamily="monospace">
            Diff Verdict
          </text>
          <text x="296" y="64" textAnchor="middle" fill="#10B981" fontSize="9" fontFamily="monospace">
            403 Enforced
          </text>
          <text x="296" y="96" textAnchor="middle" fill="#EF4444" fontSize="9" fontFamily="monospace">
            200 BOLA Flag
          </text>
        </svg>
      </div>

      <div className="flex items-center justify-between border-t border-zinc-800 pt-2.5 font-mono text-[11px] text-zinc-400 tabular-nums">
        <span>28 Auth Vectors</span>
        <span>OpenAPI 3.1 · HAR</span>
      </div>
    </div>
  );
}

export function C3saCredentialArtwork() {
  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#09090B] p-6 text-zinc-100">
      <div className="flex items-center justify-between font-mono text-[11px] text-zinc-400 tabular-nums">
        <span>CYBERWARFARE LABS</span>
        <span className="text-[#EF4444]">VERIFIED · OCT 2026</span>
      </div>

      <div className="my-auto flex items-center gap-5 py-4">
        <motion.svg
          viewBox="0 0 80 80"
          className="h-16 w-16 shrink-0"
          aria-hidden="true"
          whileHover={{rotate: 6, scale: 1.05}}
          transition={{duration: 0.25}}
        >
          <polygon
            points="40,4 72,22 72,58 40,76 8,58 8,22"
            fill="#18181B"
            stroke="#EF4444"
            strokeWidth="2"
          />
          <polygon
            points="40,14 63,27 63,53 40,66 17,53 17,27"
            fill="none"
            stroke="#3F3F46"
            strokeWidth="1.25"
          />
          <text
            x="40"
            y="45"
            textAnchor="middle"
            fill="#FAFAFA"
            fontSize="13"
            fontWeight="700"
            fontFamily="monospace"
          >
            C3SA
          </text>
        </motion.svg>

        <div>
          <p className="font-mono text-xs text-[#F87171]">Aidan Kilasa</p>
          <p className="mt-1 font-display text-lg font-bold leading-snug text-white">
            Certified Cyber Security Analyst
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-zinc-800 pt-2.5 font-mono text-[11px] text-zinc-400 tabular-nums">
        <span>Hands-On Practical Exam</span>
        <span className="truncate max-w-[180px]">C3SA-6acea86aa8a9c04f32dc22d2</span>
      </div>
    </div>
  );
}
