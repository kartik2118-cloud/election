import React, { useState } from 'react';
import {
  UserCheck,
  Award,
  Megaphone,
  Vote,
  BarChart3,
  ChevronDown,
  Calendar,
  FileText,
  Info,
  CheckCircle2,
  Clock,
  Lock,
  Sparkles,
  MapPin,
  ShieldCheck,
  Users,
  TrendingUp,
} from 'lucide-react';

// ─── Hardcoded Dataset ───────────────────────────────────────────────────────
const ELECTION_STEPS = [
  {
    id: 1,
    phase: 'Phase 1',
    title: 'Voter Registration',
    status: 'completed',
    dateRange: 'Jan 1 – Feb 15, 2024',
    icon: UserCheck,
    color: 'emerald',
    summary: 'Citizens enroll as eligible voters before the registration deadline to participate in the election.',
    details: {
      description:
        'Voter registration is the essential first step of the democratic process. It ensures only eligible citizens participate and helps election authorities plan for polling stations. Registration can be done online, by mail, or in person at government offices.',
      keyDates: [
        { label: 'Registration Opens', date: 'Jan 1, 2024' },
        { label: 'Online Deadline', date: 'Feb 10, 2024' },
        { label: 'In-Person Deadline', date: 'Feb 15, 2024' },
      ],
      requiredDocuments: [
        'Government-issued Photo ID (Passport / Driver\'s License)',
        'Proof of Citizenship (Birth Certificate)',
        'Proof of Residence (Utility Bill / Bank Statement)',
        'Social Security Number (last 4 digits)',
      ],
      whatHappens:
        'Election officials verify submitted documents, cross-reference citizenship databases, and add eligible citizens to the official voter roll. Each registered voter receives a Voter ID Card by mail confirming their polling station.',
      stats: [
        { icon: Users, label: 'Registered Voters', value: '158.4M' },
        { icon: MapPin, label: 'Registration Centers', value: '12,400+' },
      ],
    },
  },
  {
    id: 2,
    phase: 'Phase 2',
    title: 'Candidate Nominations',
    status: 'completed',
    dateRange: 'Feb 20 – Apr 30, 2024',
    icon: Award,
    color: 'blue',
    summary: 'Political parties hold primaries and caucuses to select their official presidential nominees.',
    details: {
      description:
        'The nomination phase determines which candidates will represent each political party in the general election. Parties conduct primaries (direct votes) or caucuses (community meetings) across all 50 states. Delegates are allocated based on results and formally nominated at party conventions.',
      keyDates: [
        { label: 'Primary Season Opens', date: 'Feb 20, 2024' },
        { label: 'Super Tuesday', date: 'Mar 5, 2024' },
        { label: 'Democratic Convention', date: 'Aug 19, 2024' },
        { label: 'Republican Convention', date: 'Jul 15, 2024' },
      ],
      requiredDocuments: [
        'Candidate Declaration of Candidacy Form',
        'Financial Disclosure Statements (FEC)',
        'Nominating Petition Signatures (varies by state)',
        'Campaign Finance Registration',
        'Background Verification Clearance',
      ],
      whatHappens:
        'Candidates campaign across states to win delegates through primaries and caucuses. At the national conventions, delegates cast votes to formally nominate the party\'s presidential and vice-presidential candidates. The ticket is then announced to the nation.',
      stats: [
        { icon: Award, label: 'Delegates (Dem.)', value: '3,979' },
        { icon: Award, label: 'Delegates (Rep.)', value: '2,429' },
      ],
    },
  },
  {
    id: 3,
    phase: 'Phase 3',
    title: 'Campaigning',
    status: 'active',
    dateRange: 'May 1 – Nov 4, 2024',
    icon: Megaphone,
    color: 'violet',
    summary: 'Nominees actively campaign nationwide through rallies, debates, advertising, and media outreach.',
    details: {
      description:
        'The campaigning phase is the most visible part of the election cycle. Candidates and their running mates travel the country, participate in televised debates, run advertisements, and mobilize voter outreach. This phase is heavily regulated by campaign finance laws.',
      keyDates: [
        { label: 'Campaign Season Opens', date: 'May 1, 2024' },
        { label: 'Presidential Debate #1', date: 'Sep 4, 2024' },
        { label: 'Presidential Debate #2', date: 'Oct 1, 2024' },
        { label: 'Final Campaign Day', date: 'Nov 4, 2024' },
      ],
      requiredDocuments: [
        'FEC Campaign Finance Reports (quarterly)',
        'Debate Eligibility Declaration',
        'Ad Disclosure Forms (TV, Radio, Digital)',
        'State-specific Ballot Access Filings',
      ],
      whatHappens:
        'Candidates attend rallies, run TV/digital ads, and participate in 3 nationally televised debates. Campaign teams conduct door-to-door canvassing, phone banking, and social media drives. PACs and Super PACs run independent expenditure campaigns. The FEC monitors and enforces spending limits.',
      stats: [
        { icon: TrendingUp, label: 'Campaign Spend (est.)', value: '$14.4B' },
        { icon: Megaphone, label: 'Scheduled Debates', value: '3' },
      ],
    },
  },
  {
    id: 4,
    phase: 'Phase 4',
    title: 'Polling Day',
    status: 'upcoming',
    dateRange: 'Nov 5, 2024',
    icon: Vote,
    color: 'orange',
    summary: 'Registered voters cast their ballots at polling stations and via early/mail-in voting.',
    details: {
      description:
        'Election Day is the culmination of the democratic process. Registered voters visit their designated polling stations to cast secret ballots. The U.S. also offers early voting (starting Oct 15) and mail-in absentee ballots for eligible voters.',
      keyDates: [
        { label: 'Early Voting Opens', date: 'Oct 15, 2024' },
        { label: 'Mail-in Ballot Deadline', date: 'Oct 29, 2024' },
        { label: 'Election Day', date: 'Nov 5, 2024' },
        { label: 'Polls Close (EST)', date: 'Nov 5, 2024 – 8:00 PM' },
      ],
      requiredDocuments: [
        'Voter ID Card (issued upon registration)',
        'Government-issued Photo ID (in states requiring it)',
        'Absentee Ballot Application (for mail-in voting)',
        'Proof of Residence (for first-time voters)',
      ],
      whatHappens:
        'Polls open at 6 AM and close at 8 PM local time. Voters present ID, check in at the roll, enter a private booth, and cast their ballot on electronic voting machines or paper ballots. Exit polls are conducted outside polling stations. Results begin to emerge once polls close on the East Coast.',
      stats: [
        { icon: MapPin, label: 'Polling Stations', value: '130,000+' },
        { icon: Users, label: 'Poll Workers', value: '775,000' },
      ],
    },
  },
  {
    id: 5,
    phase: 'Phase 5',
    title: 'Counting & Results',
    status: 'upcoming',
    dateRange: 'Nov 6, 2024 – Jan 20, 2025',
    icon: BarChart3,
    color: 'rose',
    summary: 'Votes are certified, the Electoral College convenes, and the winner is inaugurated as President.',
    details: {
      description:
        'After polls close, a multi-stage certification process begins. County officials count all ballots (including mail-in and provisional). Results are certified by each state, then sent to Congress. The Electoral College formally elects the President, confirmed by Congress on January 6.',
      keyDates: [
        { label: 'State Certification Deadline', date: 'Dec 10, 2024' },
        { label: 'Electoral College Votes', date: 'Dec 17, 2024' },
        { label: 'Congressional Certification', date: 'Jan 6, 2025' },
        { label: 'Inauguration Day', date: 'Jan 20, 2025' },
      ],
      requiredDocuments: [
        'Official State Canvass Reports',
        'Certificate of Ascertainment (each state)',
        'Certificate of Vote (Electoral College)',
        'Congressional Joint Session Records',
      ],
      whatHappens:
        'Each state\'s canvassing board audits and certifies its results. A candidate needs 270 of 538 electoral votes to win. Congress certifies the Electoral College vote in a joint session on Jan 6. The winner is inaugurated on the steps of the U.S. Capitol on January 20, beginning a new 4-year term.',
      stats: [
        { icon: ShieldCheck, label: 'Electoral Votes Needed', value: '270 / 538' },
        { icon: BarChart3, label: 'Certification Stages', value: '4' },
      ],
    },
  },
];

// ─── Color Config ────────────────────────────────────────────────────────────
const COLOR = {
  emerald: {
    dot: 'bg-emerald-500',
    ring: 'ring-emerald-300 dark:ring-emerald-700',
    line: 'bg-emerald-400',
    badge: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300',
    icon: 'bg-emerald-100 text-emerald-600 dark:bg-emerald-900/40 dark:text-emerald-400',
    activeBorder: 'border-emerald-300 dark:border-emerald-700',
    activeBg: 'bg-emerald-50/60 dark:bg-emerald-900/10',
    activeGlow: 'shadow-emerald-100 dark:shadow-emerald-900/20',
    tag: 'bg-emerald-50 border-emerald-200 text-emerald-700 dark:bg-emerald-900/20 dark:border-emerald-800 dark:text-emerald-300',
    stat: 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-300',
    label: 'text-emerald-600 dark:text-emerald-400',
  },
  blue: {
    dot: 'bg-blue-500',
    ring: 'ring-blue-300 dark:ring-blue-700',
    line: 'bg-blue-400',
    badge: 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300',
    icon: 'bg-blue-100 text-blue-600 dark:bg-blue-900/40 dark:text-blue-400',
    activeBorder: 'border-blue-300 dark:border-blue-700',
    activeBg: 'bg-blue-50/60 dark:bg-blue-900/10',
    activeGlow: 'shadow-blue-100 dark:shadow-blue-900/20',
    tag: 'bg-blue-50 border-blue-200 text-blue-700 dark:bg-blue-900/20 dark:border-blue-800 dark:text-blue-300',
    stat: 'bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300',
    label: 'text-blue-600 dark:text-blue-400',
  },
  violet: {
    dot: 'bg-violet-500',
    ring: 'ring-violet-300 dark:ring-violet-600',
    line: 'bg-violet-400',
    badge: 'bg-violet-100 text-violet-700 dark:bg-violet-900/40 dark:text-violet-300',
    icon: 'bg-violet-100 text-violet-600 dark:bg-violet-900/40 dark:text-violet-400',
    activeBorder: 'border-violet-400 dark:border-violet-600',
    activeBg: 'bg-violet-50/80 dark:bg-violet-900/15',
    activeGlow: 'shadow-violet-100 dark:shadow-violet-900/30',
    tag: 'bg-violet-50 border-violet-200 text-violet-700 dark:bg-violet-900/20 dark:border-violet-800 dark:text-violet-300',
    stat: 'bg-violet-50 dark:bg-violet-900/20 text-violet-700 dark:text-violet-300',
    label: 'text-violet-600 dark:text-violet-400',
  },
  orange: {
    dot: 'bg-orange-400',
    ring: 'ring-orange-200 dark:ring-orange-800',
    line: 'bg-orange-300',
    badge: 'bg-orange-100 text-orange-700 dark:bg-orange-900/40 dark:text-orange-300',
    icon: 'bg-orange-100 text-orange-600 dark:bg-orange-900/40 dark:text-orange-400',
    activeBorder: 'border-orange-300 dark:border-orange-700',
    activeBg: 'bg-orange-50/60 dark:bg-orange-900/10',
    activeGlow: 'shadow-orange-100 dark:shadow-orange-900/20',
    tag: 'bg-orange-50 border-orange-200 text-orange-700 dark:bg-orange-900/20 dark:border-orange-800 dark:text-orange-300',
    stat: 'bg-orange-50 dark:bg-orange-900/20 text-orange-700 dark:text-orange-300',
    label: 'text-orange-600 dark:text-orange-400',
  },
  rose: {
    dot: 'bg-rose-400',
    ring: 'ring-rose-200 dark:ring-rose-800',
    line: 'bg-rose-300',
    badge: 'bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-300',
    icon: 'bg-rose-100 text-rose-600 dark:bg-rose-900/40 dark:text-rose-400',
    activeBorder: 'border-rose-300 dark:border-rose-700',
    activeBg: 'bg-rose-50/60 dark:bg-rose-900/10',
    activeGlow: 'shadow-rose-100 dark:shadow-rose-900/20',
    tag: 'bg-rose-50 border-rose-200 text-rose-700 dark:bg-rose-900/20 dark:border-rose-800 dark:text-rose-300',
    stat: 'bg-rose-50 dark:bg-rose-900/20 text-rose-700 dark:text-rose-300',
    label: 'text-rose-600 dark:text-rose-400',
  },
};

const STATUS_META = {
  completed: { label: 'Completed', Icon: CheckCircle2, cls: 'text-emerald-600 dark:text-emerald-400' },
  active: { label: 'Active Now', Icon: Sparkles, cls: 'text-violet-600 dark:text-violet-400' },
  upcoming: { label: 'Upcoming', Icon: Lock, cls: 'text-gray-400 dark:text-gray-500' },
};

// ─── Step Card ───────────────────────────────────────────────────────────────
function StepCard({ step, isOpen, onToggle, isLast }) {
  const c = COLOR[step.color];
  const sm = STATUS_META[step.status];
  const StepIcon = step.icon;
  const StatusIcon = sm.Icon;
  const isActive = step.status === 'active';

  return (
    <div className="relative flex gap-4">
      {/* Connector Column */}
      <div className="flex flex-col items-center flex-shrink-0 w-10">
        {/* Dot */}
        <div className={`relative w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 z-10
          ring-4 ${c.ring} ${c.dot} shadow-md ${isActive ? 'scale-110' : ''} transition-transform duration-300`}>
          <StepIcon className="w-4.5 h-4.5 text-white" strokeWidth={2.5} />
          {isActive && (
            <span className="absolute inset-0 rounded-full animate-ping bg-violet-400 opacity-30" />
          )}
        </div>
        {/* Vertical connector line */}
        {!isLast && (
          <div className={`w-0.5 flex-1 min-h-6 mt-1
            ${step.status === 'completed' ? c.line : 'bg-gray-200 dark:bg-gray-700'}`} />
        )}
      </div>

      {/* Card */}
      <div className={`flex-1 mb-5 rounded-2xl border transition-all duration-300 overflow-hidden
        ${isOpen
          ? `${c.activeBorder} ${c.activeBg} shadow-xl ${c.activeGlow}`
          : 'bg-white dark:bg-gray-800/60 border-gray-200 dark:border-gray-700/60 hover:border-gray-300 dark:hover:border-gray-600 hover:shadow-md'
        }
        ${isActive && !isOpen ? 'border-violet-300 dark:border-violet-700 shadow-md shadow-violet-100 dark:shadow-violet-900/20' : ''}
      `}>

        {/* Header row — always visible */}
        <button
          onClick={onToggle}
          className="w-full text-left p-4 flex items-start gap-3 group"
        >
          {/* Phase + Status */}
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-1.5">
              <span className={`text-[10px] font-bold tracking-widest uppercase px-2 py-0.5 rounded-full border ${c.tag}`}>
                {step.phase}
              </span>
              <span className={`flex items-center gap-1 text-[10px] font-semibold ${sm.cls}`}>
                <StatusIcon className="w-3 h-3" />
                {sm.label}
              </span>
              {isActive && (
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-violet-600 text-white animate-pulse">
                  ● CURRENT
                </span>
              )}
            </div>

            <h3 className={`text-base font-extrabold leading-tight mb-1
              ${isActive ? 'text-violet-700 dark:text-violet-300' : 'text-gray-900 dark:text-white'}`}>
              {step.title}
            </h3>

            <div className="flex items-center gap-1.5 mb-2">
              <Calendar className="w-3 h-3 text-gray-400" />
              <span className="text-xs text-gray-500 dark:text-gray-400 font-medium">{step.dateRange}</span>
            </div>

            <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed pr-2">{step.summary}</p>
          </div>

          {/* Chevron */}
          <ChevronDown className={`w-4 h-4 flex-shrink-0 mt-1 transition-transform duration-300
            ${isOpen ? 'rotate-180 text-violet-500' : 'text-gray-400'}`} />
        </button>

        {/* Expandable Detail Panel */}
        <div
          style={{
            maxHeight: isOpen ? '900px' : '0px',
            opacity: isOpen ? 1 : 0,
            transition: 'max-height 0.45s cubic-bezier(0.4,0,0.2,1), opacity 0.3s ease',
            overflow: 'hidden',
          }}
        >
          <div className="px-4 pb-5 space-y-4">
            <div className={`h-px w-full ${step.status === 'active' ? 'bg-violet-200 dark:bg-violet-700/50' : 'bg-gray-200 dark:bg-gray-700'}`} />

            {/* Description */}
            <div className="flex gap-2.5">
              <Info className={`w-4 h-4 flex-shrink-0 mt-0.5 ${c.label}`} />
              <p className="text-xs text-gray-600 dark:text-gray-300 leading-relaxed">{step.details.description}</p>
            </div>

            {/* Stats Row */}
            <div className="grid grid-cols-2 gap-2">
              {step.details.stats.map((s, i) => {
                const SIcon = s.icon;
                return (
                  <div key={i} className={`flex items-center gap-2 px-3 py-2.5 rounded-xl ${c.stat}`}>
                    <SIcon className="w-4 h-4 opacity-70 flex-shrink-0" />
                    <div>
                      <p className="text-xs font-bold leading-tight">{s.value}</p>
                      <p className="text-[10px] opacity-70">{s.label}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Key Dates */}
            <div>
              <div className="flex items-center gap-1.5 mb-2">
                <Calendar className={`w-3.5 h-3.5 ${c.label}`} />
                <h4 className="text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider">Key Dates</h4>
              </div>
              <div className="space-y-1.5">
                {step.details.keyDates.map((kd, i) => (
                  <div key={i} className="flex items-center justify-between px-3 py-1.5 rounded-lg bg-white/70 dark:bg-gray-800/60 border border-gray-100 dark:border-gray-700/50">
                    <span className="text-xs text-gray-600 dark:text-gray-400">{kd.label}</span>
                    <span className={`text-xs font-semibold ${c.label}`}>{kd.date}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Required Documents */}
            <div>
              <div className="flex items-center gap-1.5 mb-2">
                <FileText className={`w-3.5 h-3.5 ${c.label}`} />
                <h4 className="text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider">Required Documents</h4>
              </div>
              <ul className="space-y-1">
                {step.details.requiredDocuments.map((doc, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs text-gray-600 dark:text-gray-400">
                    <span className={`mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0 ${c.dot}`} />
                    {doc}
                  </li>
                ))}
              </ul>
            </div>

            {/* What Happens */}
            <div className={`rounded-xl p-3 border ${c.activeBorder} ${c.activeBg}`}>
              <div className="flex items-center gap-1.5 mb-1.5">
                <Clock className={`w-3.5 h-3.5 ${c.label}`} />
                <h4 className="text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider">What Happens</h4>
              </div>
              <p className="text-xs text-gray-600 dark:text-gray-300 leading-relaxed">{step.details.whatHappens}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Main Component ──────────────────────────────────────────────────────────
export default function ElectionTimeline() {
  const activeStep = ELECTION_STEPS.find(s => s.status === 'active');
  const [openId, setOpenId] = useState(activeStep?.id ?? null);

  const toggle = (id) => setOpenId(prev => (prev === id ? null : id));

  const completedCount = ELECTION_STEPS.filter(s => s.status === 'completed').length;
  const progress = Math.round((completedCount / ELECTION_STEPS.length) * 100);

  return (
    <div className="flex flex-col h-full overflow-hidden bg-white dark:bg-gray-900">
      {/* ── Header ── */}
      <div className="flex-shrink-0 px-5 pt-5 pb-4 border-b border-gray-100 dark:border-gray-800">
        <div className="flex items-center gap-2 mb-0.5">
          <Vote className="w-5 h-5 text-violet-500" />
          <h2 className="text-lg font-extrabold text-gray-900 dark:text-white tracking-tight">
            Election Process
          </h2>
        </div>
        <p className="text-xs text-gray-500 dark:text-gray-400 mb-3">
          2024 U.S. Presidential Election — 5 Phases
        </p>

        {/* Progress Bar */}
        <div className="space-y-1.5">
          <div className="flex justify-between items-center">
            <span className="text-[11px] font-semibold text-gray-500 dark:text-gray-400">Overall Progress</span>
            <span className="text-[11px] font-bold text-violet-600 dark:text-violet-400">{progress}% Complete</span>
          </div>
          <div className="h-2 w-full bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-emerald-400 via-blue-500 to-violet-500 transition-all duration-700"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="flex justify-between text-[10px] text-gray-400 dark:text-gray-600">
            <span>{completedCount} of {ELECTION_STEPS.length} phases done</span>
            {activeStep && (
              <span className="text-violet-500 dark:text-violet-400 font-semibold">
                ● {activeStep.title} in progress
              </span>
            )}
          </div>
        </div>
      </div>

      {/* ── Timeline Scroll Area ── */}
      <div className="flex-1 overflow-y-auto px-5 pt-5 pb-4 scroll-smooth">
        {ELECTION_STEPS.map((step, idx) => (
          <StepCard
            key={step.id}
            step={step}
            isOpen={openId === step.id}
            onToggle={() => toggle(step.id)}
            isLast={idx === ELECTION_STEPS.length - 1}
          />
        ))}
      </div>
    </div>
  );
}
