import React, { useState } from 'react';
import { Bot, CheckCircle2, Database, ShieldCheck, ShoppingBag, Sparkles } from 'lucide-react';
import { Badge, Card } from '../react';

const OUTCOMES = [
  { id: 'ship', label: 'Faster Ship', tag: 'UI & API' },
  { id: 'tests', label: 'Verified QA', tag: 'Build' },
  { id: 'integrate', label: 'AI in Apps', tag: 'LLM' },
] as const;

export const WorkflowPipeline: React.FC = () => {
  const [mode, setMode] = useState<'review' | 'spec' | 'agentic'>('agentic');
  const [outcome, setOutcome] = useState<(typeof OUTCOMES)[number]['id']>('ship');

  const modeMeta =
    mode === 'spec'
      ? { label: 'Business Spec', desc: 'Translating user & domain needs into clear rules and schemas first.', badge: 'neutral' as const }
      : mode === 'review'
        ? { label: 'Human Review', desc: 'Every diff, ledger invariant, and business edge case reviewed.', badge: 'hot' as const }
        : { label: 'Agentic Loop', desc: 'Domain-guided AI iterates plan → code → build check under human control.', badge: 'ok' as const };

  return (
    <Card className="p-5 sm:p-8 overflow-hidden relative isolate">
      {/* Subtle architectural background grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            'linear-gradient(to right, var(--line) 1px, transparent 1px), linear-gradient(to bottom, var(--line) 1px, transparent 1px)',
          backgroundSize: '36px 36px',
        }}
      />

      {/* Ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-44 rounded-full opacity-20 blur-3xl"
        style={{ backgroundColor: 'var(--accent)' }}
      />

      <div className="relative z-10 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="metro-eyebrow inline-flex items-center gap-1.5">
              <Sparkles size={13} className="text-[var(--accent)]" />
              Domain-Driven · Agentic Workflow
            </div>
            <h3 className="text-xl sm:text-2xl font-light tracking-tight text-[var(--ink)]">
              From Business Needs to Working Systems
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {(['spec', 'agentic', 'review'] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setMode(m)}
                className={`px-2.5 py-1 text-xs font-semibold rounded-[var(--r-xs)] border cursor-pointer transition-colors ${
                  mode === m
                    ? 'bg-[var(--accent)] text-white border-[var(--accent)]'
                    : 'bg-[var(--surface)] text-[var(--ink-2)] border-[var(--line)] hover:border-[var(--line-strong)]'
                }`}
              >
                {m === 'spec' ? 'Spec First' : m === 'agentic' ? 'Agentic Loop' : 'Human Review'}
              </button>
            ))}
          </div>
        </div>

        {/* SVG Animated Data Flow Diagram */}
        <div className="w-full overflow-x-auto metro-scroll pb-1">
          <div className="min-w-[680px] relative">
            {/* Animated connection lines SVG */}
            <svg
              viewBox="0 0 800 200"
              className="w-full h-auto block"
              role="img"
              aria-label="Animated Native AI Adapter architecture flow"
            >
              <defs>
                <filter id="metroGlow" x="-40%" y="-40%" width="180%" height="180%">
                  <feGaussianBlur stdDeviation="3" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Base connecting tracks */}
              <g stroke="var(--line-strong)" strokeWidth="2" fill="none" opacity="0.55">
                <path d="M 165 60 C 215 60, 225 100, 275 100" />
                <path d="M 165 140 C 215 140, 225 100, 275 100" />
                <path d="M 425 100 L 490 100" />
                <path d="M 620 100 C 655 100, 665 45, 700 45" />
                <path d="M 620 100 L 700 100" />
                <path d="M 620 100 C 655 100, 665 155, 700 155" />
              </g>

              {/* Animated dashed pulse tracks */}
              <g
                stroke="var(--accent)"
                strokeWidth="2.5"
                fill="none"
                strokeDasharray="8 10"
                className="metro-flow-dash"
                opacity="0.9"
              >
                <path d="M 165 60 C 215 60, 225 100, 275 100" />
                <path d="M 165 140 C 215 140, 225 100, 275 100" />
                <path d="M 425 100 L 490 100" />
                {outcome === 'ship' && <path d="M 620 100 C 655 100, 665 45, 700 45" />}
                {outcome === 'tests' && <path d="M 620 100 L 700 100" />}
                {outcome === 'integrate' && <path d="M 620 100 C 655 100, 665 155, 700 155" />}
              </g>

              {/* Traveling Light Packets */}
              <circle r="4" fill="var(--accent)" filter="url(#metroGlow)">
                <animateMotion dur="2.6s" repeatCount="indefinite" path="M 165 60 C 215 60, 225 100, 275 100" />
              </circle>
              <circle r="4" fill="var(--accent)" filter="url(#metroGlow)">
                <animateMotion dur="3.1s" begin="0.8s" repeatCount="indefinite" path="M 165 140 C 215 140, 225 100, 275 100" />
              </circle>
              <circle r="4.5" fill="var(--tile-hot)" filter="url(#metroGlow)">
                <animateMotion dur="1.8s" repeatCount="indefinite" path="M 425 100 L 490 100" />
              </circle>
              <circle r="4" fill="var(--ok)" filter="url(#metroGlow)">
                <animateMotion
                  key={outcome}
                  dur="2.1s"
                  repeatCount="indefinite"
                  path={
                    outcome === 'ship'
                      ? 'M 620 100 C 655 100, 665 45, 700 45'
                      : outcome === 'tests'
                        ? 'M 620 100 L 700 100'
                        : 'M 620 100 C 655 100, 665 155, 700 155'
                  }
                />
              </circle>
            </svg>

            {/* Overlay Crisp Metro HTML Nodes — vertically centered with -translate-y-1/2 on exact SVG track Y coordinates */}
            {/* Left Source Nodes (SVG y=60/200=30%, y=140/200=70%) */}
            <div className="absolute left-0 top-[30%] -translate-y-1/2 w-[20.5%] metro-card p-2.5 flex items-center gap-2 shadow-sm">
              <span className="w-7 h-7 rounded-[2px] bg-[var(--accent-soft)] text-[var(--accent)] inline-flex items-center justify-center shrink-0">
                <ShoppingBag size={14} />
              </span>
              <div className="min-w-0">
                <div className="text-[0.72rem] font-semibold truncate">Business Needs</div>
                <div className="text-[0.62rem] text-[var(--ink-3)] truncate">User &amp; Operations</div>
              </div>
            </div>

            <div className="absolute left-0 top-[70%] -translate-y-1/2 w-[20.5%] metro-card p-2.5 flex items-center gap-2 shadow-sm">
              <span className="w-7 h-7 rounded-[2px] bg-[var(--accent-soft)] text-[var(--accent)] inline-flex items-center justify-center shrink-0">
                <Database size={14} />
              </span>
              <div className="min-w-0">
                <div className="text-[0.72rem] font-semibold truncate">Domain Knowledge</div>
                <div className="text-[0.62rem] text-[var(--ink-3)] truncate">Retail &amp; Finance</div>
              </div>
            </div>

            {/* Center Agentic Coding Node (SVG y=100/200=50%) */}
            <div className="!absolute left-[34.4%] top-[50%] -translate-y-1/2 w-[18.8%] metro-tile metro-tile-accent !p-3 items-start justify-center gap-1">
              <div className="inline-flex items-center gap-1.5 text-[0.72rem] font-semibold">
                <Bot size={15} />
                <span>Agentic Coding</span>
              </div>
              <div className="text-[0.62rem] text-white/80 leading-tight">
                AI-native plan, code &amp; iteration loop
              </div>
            </div>

            {/* Review & QA Node (SVG y=100/200=50%) */}
            <div className="!absolute left-[61.2%] top-[50%] -translate-y-1/2 w-[16.5%] metro-tile metro-tile-deep !p-3 items-start justify-center gap-1">
              <div className="inline-flex items-center gap-1.5 text-[0.72rem] font-semibold">
                <ShieldCheck size={15} className="text-[#34d399]" />
                <span>Review &amp; QA</span>
              </div>
              <div className="text-[0.62rem] text-white/80 leading-tight">
                {modeMeta.label} · Verified
              </div>
            </div>

            {/* Right Outcome Nodes (Clickable!) */}
            {OUTCOMES.map((p, i) => {
              const active = p.id === outcome;
              const topClass = i === 0 ? 'top-[22.5%]' : i === 1 ? 'top-[50%]' : 'top-[77.5%]';
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setOutcome(p.id)}
                  className={`absolute right-0 ${topClass} -translate-y-1/2 w-[12.8%] px-2.5 py-2 rounded-[var(--r-page)] border text-left cursor-pointer transition-all flex items-center justify-between gap-1 ${
                    active
                      ? 'bg-[var(--ok-bg)] border-[var(--ok)] text-[var(--ok)] font-semibold shadow-sm'
                      : 'bg-[var(--surface)] border-[var(--line)] text-[var(--ink-2)] hover:border-[var(--line-strong)]'
                  }`}
                >
                  <span className="text-[0.7rem] truncate">{p.label}</span>
                  {active && <CheckCircle2 size={12} className="shrink-0" />}
                </button>
              );
            })}
          </div>
        </div>

        {/* Footer Caption */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[var(--line)] text-xs">
          <div className="flex items-center gap-2 text-[var(--ink-2)]">
            <Badge variant={modeMeta.badge}>{modeMeta.label}</Badge>
            <span>{modeMeta.desc}</span>
          </div>
          <span className="text-[var(--ink-3)] font-mono">
            Focus: <strong className="text-[var(--ink)]">{outcome}</strong> (click node to switch)
          </span>
        </div>
      </div>
    </Card>
  );
};
