import React, { useState, useEffect } from 'react';
import {
  ApprovalCard,
  ApprovalStatus,
  Badge,
  Button,
  IconArrowRight,
  IconArrowUp,
  IconCalendar,
  IconCheck,
  IconClock,
  IconDownload,
  IconFile,
  IconFolder,
  IconGrid,
  IconHeadphones,
  IconMail,
  IconMic,
  IconPaperclip,
  IconSettings,
  IconSidebar,
  IconSpark,
  IconX,
  LogoMark,
  Modal,
  SearchButton,
  Select,
  Switch,
  Tabs,
  Tile,
  Waveform,
} from '../react';

type WorkspaceView = 'start' | 'brief' | 'podcast' | 'approvals';

interface ApprovalItem {
  id: string;
  title: string;
  subtitle: string;
  to: string;
  subject: string;
  body: string;
  status: ApprovalStatus;
}

const INITIAL_APPROVALS: ApprovalItem[] = [
  {
    id: 'a1',
    title: 'Send email',
    subtitle: 'From you@example.com · Ask first',
    to: 'maya.patel@northwind.example',
    subject: 'Re: Beta timeline shift to March 9',
    body: "Hi Maya — confirming we've moved the beta launch target to March 9 so the onboarding checklist and SSO audit can finish cleanly. I'll share the updated rollout deck before Tuesday's standup.",
    status: 'pending',
  },
  {
    id: 'a2',
    title: 'Send email',
    subtitle: 'From you@example.com · Ask first',
    to: 'david.chen@acme.example',
    subject: 'Re: Q1 design review notes',
    body: 'Thanks David! Attached are the two open questions on Flat 3D tile contrast in dark mode. Everything else in the spec is approved to ship this sprint.',
    status: 'pending',
  },
];

const CONVERSATIONS = [
  { id: 'c1', title: 'Morning inbox triage & approvals', meta: '2 pending · Just now' },
  { id: 'c2', title: 'Roadmap review brief (2 PM)', meta: 'Today, 09:12 AM' },
  { id: 'c3', title: 'Launch deck outline v3', meta: 'Yesterday' },
  { id: 'c4', title: 'Weekly focus summary', meta: 'Mon, Dec 22' },
];

export const CatchupDemo: React.FC<{ onToast: (msg: string) => void }> = ({ onToast }) => {
  const [view, setView] = useState<WorkspaceView>('approvals');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [docOpen, setDocOpen] = useState(false);
  const [docFormat, setDocFormat] = useState<'Markdown' | 'Plain text' | 'Print / PDF'>('Markdown');
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [connOpen, setConnOpen] = useState(false);
  const [promptText, setPromptText] = useState('');
  const [model, setModel] = useState('OpenRouter (ZDR)');
  const [playing, setPlaying] = useState(true);

  const [approvals, setApprovals] = useState<ApprovalItem[]>(INITIAL_APPROVALS);
  const [connections, setConnections] = useState([
    { id: 'gmail', name: 'Gmail', mode: 'Ask first', on: true },
    { id: 'calendar', name: 'Google Calendar', mode: 'Read only', on: true },
    { id: 'slack', name: 'Slack', mode: 'Ask first', on: false },
  ]);

  const pendingCount = approvals.filter((a) => a.status === 'pending').length;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const updateApproval = (id: string, status: ApprovalStatus, toastMsg: string) => {
    setApprovals((prev) => prev.map((item) => (item.id === id ? { ...item, status } : item)));
    onToast(toastMsg);
  };

  const resetApprovals = () => {
    setApprovals(INITIAL_APPROVALS);
    onToast('Approvals reset to pending preview state.');
  };

  const filteredConvos = CONVERSATIONS.filter((c) =>
    c.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleComposerSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!promptText.trim()) return;
    onToast(`Sent to ${model} (simulated preview).`);
    setPromptText('');
  };

  return (
    <div className="metro-card overflow-hidden border-[var(--line-strong)]/40 shadow-[var(--shadow-float)]">
      {/* Top dark disclaimer bar matching reference */}
      <div className="bg-[#10213c] text-[#d8e3f5] text-[0.72rem] font-medium tracking-wide text-center py-1.5 px-3">
        Fictional data · Simulated actions
      </div>

      <div className="flex min-h-[610px] max-h-[680px] relative bg-[var(--bg)]">
        {/* Left Sidebar */}
        {sidebarOpen && (
          <aside className="hidden xl:flex w-60 shrink-0 flex-col border-r border-[var(--line)] bg-[var(--surface)]/92 p-3 gap-2">
            <div className="flex items-center justify-between px-1 py-1">
              <div className="inline-flex items-center gap-2 font-semibold text-sm text-[var(--ink)]">
                <LogoMark size={20} />
                <span>Metro App</span>
              </div>
              <button
                type="button"
                className="metro-btn-icon !w-7 !h-7"
                onClick={() => setSidebarOpen(false)}
                title="Collapse sidebar"
                aria-label="Collapse sidebar"
              >
                <IconSidebar size={15} />
              </button>
            </div>

            <SearchButton onClick={() => setSearchOpen(true)} />

            <button
              type="button"
              onClick={() => setView('approvals')}
              className="w-full flex items-center justify-between px-3 py-2.5 rounded-[var(--r-page)] bg-[var(--tile-hot)] text-white text-sm font-semibold cursor-pointer hover:brightness-95 transition"
              style={{ boxShadow: 'var(--shadow-btn)' }}
            >
              <span>
                {pendingCount > 0
                  ? `${pendingCount} waiting for you`
                  : 'All caught up'}
              </span>
              <IconArrowRight size={15} />
            </button>

            <nav className="flex flex-col gap-0.5 mt-1 text-sm overflow-y-auto metro-scroll flex-1 pr-0.5">
              <button
                type="button"
                onClick={() => {
                  setView('start');
                  onToast('Opened Start screen tiles.');
                }}
                className={`flex items-center gap-2.5 px-2.5 py-2 rounded-[var(--r-page)] text-left cursor-pointer border-0 transition-colors ${
                  view === 'start'
                    ? 'bg-[var(--accent-soft)] text-[var(--accent)] font-medium'
                    : 'bg-transparent text-[var(--ink-2)] hover:bg-[var(--sunken)] hover:text-[var(--ink)]'
                }`}
              >
                <IconGrid size={16} />
                <span>Start</span>
              </button>

              <div className="metro-eyebrow px-2.5 pt-3 pb-1">Projects</div>
              <button
                type="button"
                onClick={() => setView('brief')}
                className="flex items-center gap-2.5 px-2.5 py-1.5 rounded-[var(--r-page)] bg-transparent text-[var(--ink-2)] hover:bg-[var(--sunken)] hover:text-[var(--ink)] cursor-pointer border-0 text-left"
              >
                <IconFolder size={15} />
                <span>Launch</span>
              </button>
              <button
                type="button"
                onClick={() => setView('podcast')}
                className="flex items-center gap-2.5 px-2.5 py-1.5 rounded-[var(--r-page)] bg-transparent text-[var(--ink-2)] hover:bg-[var(--sunken)] hover:text-[var(--ink)] cursor-pointer border-0 text-left"
              >
                <IconHeadphones size={15} />
                <span>Inbox podcast</span>
              </button>

              <div className="metro-eyebrow px-2.5 pt-3 pb-1">Scheduled</div>
              <button
                type="button"
                onClick={() => onToast('Showing 2 active morning routines.')}
                className="flex items-center justify-between px-2.5 py-1.5 rounded-[var(--r-page)] bg-transparent text-[var(--ink-2)] hover:bg-[var(--sunken)] hover:text-[var(--ink)] cursor-pointer border-0 text-left"
              >
                <span className="inline-flex items-center gap-2.5">
                  <IconClock size={15} />
                  <span>Scheduled tasks</span>
                </span>
                <Badge variant="neutral" className="!py-0.5 !px-1.5 !text-[0.68rem]">
                  2
                </Badge>
              </button>

              <div className="metro-eyebrow px-2.5 pt-3 pb-1">Capabilities</div>
              <button
                type="button"
                onClick={() => setConnOpen(true)}
                className="flex items-center gap-2.5 px-2.5 py-1.5 rounded-[var(--r-page)] bg-transparent text-[var(--ink-2)] hover:bg-[var(--sunken)] hover:text-[var(--ink)] cursor-pointer border-0 text-left"
              >
                <IconSettings size={15} />
                <span>Connections</span>
              </button>
              <button
                type="button"
                onClick={() => setDocOpen((o) => !o)}
                className="flex items-center gap-2.5 px-2.5 py-1.5 rounded-[var(--r-page)] bg-transparent text-[var(--ink-2)] hover:bg-[var(--sunken)] hover:text-[var(--ink)] cursor-pointer border-0 text-left"
              >
                <IconFile size={15} />
                <span>Document preview</span>
              </button>
            </nav>

            <div className="pt-2 border-t border-[var(--line)] px-2 text-xs text-[var(--ink-3)] flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[var(--ok)]" />
                Running locally
              </span>
              <button
                type="button"
                onClick={resetApprovals}
                className="text-[var(--accent)] hover:underline cursor-pointer bg-transparent border-0 text-xs font-medium"
              >
                Reset
              </button>
            </div>
          </aside>
        )}

        {/* Main Workspace */}
        <div className="flex-1 flex flex-col min-w-0 relative bg-[var(--bg)]">
          {/* Workspace Header */}
          <div className="flex items-center justify-between gap-2 px-4 sm:px-6 border-b border-[var(--line)] bg-[var(--surface)]/75 backdrop-blur-md">
            <div className="flex items-center gap-2 min-w-0 overflow-x-auto">
              {!sidebarOpen && (
                <button
                  type="button"
                  className="metro-btn-icon hidden xl:inline-flex"
                  onClick={() => setSidebarOpen(true)}
                  aria-label="Open sidebar"
                >
                  <IconSidebar size={16} />
                </button>
              )}
              <Tabs
                items={[
                  { id: 'start', label: 'start' },
                  { id: 'brief', label: 'brief' },
                  { id: 'podcast', label: 'podcast' },
                  { id: 'approvals', label: 'approvals', count: pendingCount || undefined },
                ]}
                activeId={view}
                onChange={(id) => setView(id as WorkspaceView)}
                className="!border-b-0"
                tabClassName="!text-[1.08rem] !py-3.5"
              />
            </div>

            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                className="metro-btn-icon"
                onClick={() => setConnOpen(true)}
                title="Connections & permissions"
                aria-label="Connections & permissions"
              >
                <IconSettings size={16} />
              </button>
              <button
                type="button"
                className="metro-btn-icon"
                onClick={() => setDocOpen((d) => !d)}
                title="Toggle document preview"
                aria-label="Toggle document preview"
              >
                <IconFile size={16} />
              </button>
            </div>
          </div>

          {/* Scrollable Body */}
          <div className="flex-1 flex min-h-0 overflow-hidden">
            <div className="flex-1 overflow-y-auto metro-scroll p-4 sm:p-6 pb-28 space-y-4">
              {view === 'approvals' && (
                <>
                  {/* User prompt bubble */}
                  <div className="flex justify-end">
                    <div
                      className="bg-[var(--accent)] text-white text-sm font-medium px-4 py-2.5 rounded-[var(--r-page)] max-w-md"
                      style={{ boxShadow: 'var(--shadow-btn)' }}
                    >
                      Find important emails and prepare replies for my approval.
                    </div>
                  </div>

                  {/* Completed tool step cards */}
                  <div className="space-y-2">
                    <div className="metro-card px-3.5 py-2.5 flex items-center justify-between text-sm">
                      <span className="inline-flex items-center gap-2.5 text-[var(--ink-2)]">
                        <span className="w-6 h-6 rounded-[var(--r-xs)] bg-[var(--accent-soft)] text-[var(--accent)] inline-flex items-center justify-center">
                          <IconMail size={13} />
                        </span>
                        <span>
                          <strong className="text-[var(--ink)] font-medium">Gmail</strong> · Triaged 14 overnight emails
                        </span>
                      </span>
                      <span className="text-[var(--ok)]">
                        <IconCheck size={16} />
                      </span>
                    </div>

                    <div className="metro-card px-3.5 py-2.5 flex items-center justify-between text-sm">
                      <span className="inline-flex items-center gap-2.5 text-[var(--ink-2)]">
                        <span className="w-6 h-6 rounded-[var(--r-xs)] bg-[var(--accent-soft)] text-[var(--accent)] inline-flex items-center justify-center">
                          <IconSpark size={13} />
                        </span>
                        <span>
                          <strong className="text-[var(--ink)] font-medium">Drafts</strong> · Prepared 2 concise replies (Ask first)
                        </span>
                      </span>
                      <span className="text-[var(--ok)]">
                        <IconCheck size={16} />
                      </span>
                    </div>
                  </div>

                  <p className="text-[0.95rem] leading-relaxed text-[var(--ink-2)]">
                    Out of 14 overnight messages, 2 need your reply. Both drafts are paused on{' '}
                    <strong className="text-[var(--ink)] font-medium">Ask first</strong> and waiting for your OK.
                  </p>

                  {/* Interactive Approval Cards */}
                  <div className="space-y-3">
                    {approvals.map((item) => (
                      <ApprovalCard
                        key={item.id}
                        title={item.title}
                        subtitle={item.subtitle}
                        status={item.status}
                        meta={[
                          { label: 'To', value: item.to },
                          { label: 'Subject', value: item.subject },
                        ]}
                        body={item.body}
                        onApprove={() =>
                          updateApproval(
                            item.id,
                            'approved',
                            'Approved in this example. No real email was sent.'
                          )
                        }
                        onHold={() =>
                          updateApproval(
                            item.id,
                            'held',
                            'Reply paused for edits in this example.'
                          )
                        }
                        onReject={() =>
                          updateApproval(
                            item.id,
                            'cancelled',
                            'Stopped in this example. Nothing was sent.'
                          )
                        }
                      />
                    ))}
                  </div>

                  {/* Attachment Preview Trigger */}
                  <button
                    type="button"
                    onClick={() => setDocOpen(true)}
                    className="metro-card w-full sm:w-auto px-4 py-2.5 flex items-center gap-3 text-sm hover:border-[var(--accent)] cursor-pointer transition-colors"
                  >
                    <IconFile size={16} className="text-[var(--accent)]" />
                    <span className="font-medium text-[var(--ink)]">
                      Drafts: {pendingCount} replies awaiting OK
                    </span>
                    <Badge variant="accent">Open</Badge>
                  </button>
                </>
              )}

              {view === 'start' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <Tile variant="accent" className="min-h-[190px] sm:row-span-2">
                    <div className="flex items-center justify-between text-white/85 text-xs font-medium">
                      <span className="inline-flex items-center gap-1.5">
                        <IconHeadphones size={14} /> Morning brief
                      </span>
                      <span>02:14</span>
                    </div>
                    <div className="my-4">
                      <div className="text-2xl font-light tracking-tight leading-tight">
                        Beta shifts to March 9
                      </div>
                      <Waveform playing={playing} className="mt-4 text-white" />
                    </div>
                    <button
                      type="button"
                      onClick={() => setPlaying((p) => !p)}
                      className="self-start text-xs font-semibold px-3 py-1.5 rounded-[var(--r-xs)] bg-white/15 hover:bg-white/25 text-white border-0 cursor-pointer"
                    >
                      {playing ? 'Pause brief' : 'Play brief'}
                    </button>
                  </Tile>

                  <Tile variant="deep" className="min-h-[130px]">
                    <div className="flex items-start justify-between">
                      <span className="text-3xl font-light tracking-tight">2 PM</span>
                      <IconCalendar size={18} className="text-white/75" />
                    </div>
                    <div className="text-sm text-white/85">Roadmap review · Room B</div>
                  </Tile>

                  <Tile variant="glass" className="min-h-[130px]">
                    <div className="flex items-start justify-between">
                      <span className="text-3xl font-light tracking-tight">{pendingCount}</span>
                      <IconMail size={18} className="text-[var(--ink-3)]" />
                    </div>
                    <div className="text-sm text-[var(--ink-2)]">Pending email approvals</div>
                  </Tile>

                  <Tile
                    variant="hot"
                    className="sm:col-span-2 flex-row items-center justify-between cursor-pointer"
                    onClick={() => setView('approvals')}
                  >
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-wider text-white/80">
                        Waiting for you
                      </div>
                      <div className="text-lg font-medium mt-0.5">
                        Review {pendingCount} drafted replies
                      </div>
                    </div>
                    <IconArrowRight size={20} />
                  </Tile>
                </div>
              )}

              {view === 'brief' && (
                <div className="space-y-3">
                  <div className="metro-eyebrow">2:00 PM · Roadmap review</div>
                  <h3 className="text-2xl font-light tracking-tight text-[var(--ink)]">
                    Walk in ready.
                  </h3>
                  <div className="metro-card p-4 space-y-2.5 text-sm text-[var(--ink-2)] leading-relaxed">
                    <p>
                      <strong className="text-[var(--ink)]">1. Beta launch date:</strong> Shifted from March 2 to March 9 to complete SSO audit and onboarding copy.
                    </p>
                    <p>
                      <strong className="text-[var(--ink)]">2. Design system:</strong> Flat 3D specular highlight approved for primary tiles; blur strength tuned to 14px.
                    </p>
                    <p>
                      <strong className="text-[var(--ink)]">3. Open question:</strong> Confirm whether Slack integration defaults to <em>Read only</em> or <em>Ask first</em>.
                    </p>
                  </div>
                </div>
              )}

              {view === 'podcast' && (
                <Tile variant="accent" className="p-6">
                  <div className="flex items-center justify-between text-xs font-medium text-white/80 mb-3">
                    <span className="inline-flex items-center gap-1.5">
                      <IconHeadphones size={15} /> Audio Inbox Summary
                    </span>
                    <span>Episode #42 · 2:14</span>
                  </div>
                  <h3 className="text-2xl font-light tracking-tight mb-2">
                    Your morning inbox, narrated.
                  </h3>
                  <p className="text-sm text-white/85 max-w-lg mb-5">
                    3 high-priority threads, 2 drafted replies awaiting your OK, and 1 calendar reschedule summarized into a calm two-minute audio brief.
                  </p>
                  <Waveform playing={playing} className="text-white mb-5" />
                  <button
                    type="button"
                    onClick={() => {
                      setPlaying((p) => !p);
                      onToast(playing ? 'Brief paused.' : 'Playing simulated brief.');
                    }}
                    className="self-start metro-btn bg-white text-[var(--ink)] hover:bg-white/90 !py-2 !px-4 !text-sm"
                  >
                    {playing ? 'Pause audio' : 'Resume audio'}
                  </button>
                </Tile>
              )}
            </div>

            {/* Slide-over Document Preview Pane */}
            {docOpen && (
              <aside className="hidden sm:flex w-72 shrink-0 flex-col border-l border-[var(--line)] bg-[var(--surface)]/95 backdrop-blur-md">
                <div className="flex items-center justify-between px-4 py-3 border-b border-[var(--line)]">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[var(--ink-3)]">
                    Document preview
                  </span>
                  <button
                    type="button"
                    className="metro-btn-icon !w-7 !h-7"
                    onClick={() => setDocOpen(false)}
                    aria-label="Close document preview"
                  >
                    <IconX size={15} />
                  </button>
                </div>
                <div className="px-4 py-2.5 border-b border-[var(--line)] flex items-center gap-2">
                  <Select
                    value={docFormat}
                    onChange={(e) =>
                      setDocFormat(e.target.value as 'Markdown' | 'Plain text' | 'Print / PDF')
                    }
                    className="!py-1.5 !text-xs"
                  >
                    <option value="Markdown">Markdown</option>
                    <option value="Plain text">Plain text</option>
                    <option value="Print / PDF">Print / PDF</option>
                  </Select>
                  <button
                    type="button"
                    className="metro-btn-icon shrink-0"
                    title="Download draft"
                    onClick={() => onToast(`Exported draft bundle as ${docFormat}.`)}
                  >
                    <IconDownload size={15} />
                  </button>
                </div>
                <div className="p-4 overflow-y-auto metro-scroll text-xs leading-relaxed font-mono text-[var(--ink-2)] space-y-3">
                  <div>
                    <div className="text-[var(--ink)] font-semibold mb-1"># Pending Drafts ({pendingCount})</div>
                    <p>Mode: {docFormat}</p>
                  </div>
                  {approvals.map((a) => (
                    <div key={a.id} className="border-t border-[var(--line)] pt-2.5">
                      <div className="text-[var(--ink)] font-semibold">To: {a.to}</div>
                      <div className="text-[var(--ink-3)] mb-1">Status: {a.status}</div>
                      <p>{a.body}</p>
                    </div>
                  ))}
                </div>
              </aside>
            )}
          </div>

          {/* Floating Glass Bottom Composer */}
          <form
            onSubmit={handleComposerSend}
            className="absolute left-3 right-3 bottom-3 metro-float px-3 py-2 flex items-center gap-2"
          >
            <button
              type="button"
              className="metro-btn-icon !w-8 !h-8 shrink-0"
              onClick={() => onToast('File attach is simulated in this preview.')}
              aria-label="Attach file"
            >
              <IconPaperclip size={16} />
            </button>
            <input
              type="text"
              value={promptText}
              onChange={(e) => setPromptText(e.target.value)}
              placeholder="Ask Metro anything..."
              className="flex-1 min-w-0 bg-transparent border-0 outline-none text-sm text-[var(--ink)] placeholder:text-[var(--ink-3)]"
            />
            <div className="hidden lg:block shrink-0">
              <Select
                value={model}
                onChange={(e) => setModel(e.target.value)}
                className="!w-40 !py-1.5 !px-2.5 !text-xs !bg-transparent whitespace-nowrap"
                aria-label="Model selector"
              >
                <option>OpenRouter (ZDR)</option>
                <option>Claude Sonnet 4.6</option>
                <option>Local offline model</option>
              </Select>
            </div>
            <button
              type="button"
              className="metro-btn-icon !w-8 !h-8 shrink-0 hidden sm:inline-flex"
              onClick={() => onToast('Voice input is simulated in this preview.')}
              aria-label="Voice input"
            >
              <IconMic size={16} />
            </button>
            <Button variant="primary" size="sm" type="submit" className="!p-2 shrink-0" aria-label="Send">
              <IconArrowUp size={16} />
            </Button>
          </form>
        </div>
      </div>

      {/* Search Ctrl+K Modal */}
      <Modal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        title="Find a conversation"
        subtitle="Press Esc to close"
      >
        <input
          autoFocus
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search threads, drafts, or tiles..."
          className="metro-input mb-3"
        />
        <div className="space-y-1">
          {filteredConvos.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => {
                setSearchOpen(false);
                onToast(`Opened "${c.title}".`);
              }}
              className="w-full flex items-center justify-between px-3 py-2.5 rounded-[var(--r-page)] bg-transparent hover:bg-[var(--sunken)] text-left cursor-pointer border-0"
            >
              <span className="text-sm font-medium text-[var(--ink)]">{c.title}</span>
              <span className="text-xs text-[var(--ink-3)]">{c.meta}</span>
            </button>
          ))}
        </div>
      </Modal>

      {/* Connections Modal */}
      <Modal
        open={connOpen}
        onClose={() => setConnOpen(false)}
        title="Connections"
        subtitle="Set permission levels for each connected app."
      >
        <div className="space-y-3">
          {connections.map((conn) => (
            <div
              key={conn.id}
              className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-[var(--r-page)] border border-[var(--line)] bg-[var(--sunken)]/50"
            >
              <div className="font-medium text-sm text-[var(--ink)]">{conn.name}</div>
              <div className="flex items-center gap-3">
                <Select
                  value={conn.mode}
                  onChange={(e) =>
                    setConnections((prev) =>
                      prev.map((x) => (x.id === conn.id ? { ...x, mode: e.target.value } : x))
                    )
                  }
                  className="!w-36 !py-1 !text-xs"
                >
                  <option>Read only</option>
                  <option>Ask first</option>
                  <option>Read and write</option>
                </Select>
                <Switch
                  checked={conn.on}
                  onChange={(val) =>
                    setConnections((prev) =>
                      prev.map((x) => (x.id === conn.id ? { ...x, on: val } : x))
                    )
                  }
                />
              </div>
            </div>
          ))}
        </div>
      </Modal>
    </div>
  );
};
