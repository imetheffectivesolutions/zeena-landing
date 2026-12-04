import { Wave } from './Wave';
import {
  CalendarIcon,
  ChatIcon,
  FileIcon,
  GridIcon,
  HeartIcon,
  InboxIcon,
  MailIcon,
  SendIcon,
  StarIcon,
  ClockIcon,
  PhoneIcon,
} from './Icons';

/* All names, messages and figures below are fictional and illustrative. */

const MAILS = [
  { from: 'Priya Shah', subject: 'Q4 project update', snippet: 'Could you take a look at the draft before Thursday?', time: '8:52 AM', unread: true },
  { from: 'Finance Team', subject: 'Expense reports due Friday', snippet: 'A quick reminder that this month’s reports…', time: '8:40 AM', unread: true },
  { from: 'Tom Reed', subject: 'Re: Client check-in agenda', snippet: 'Added two points from last time, see below', time: '8:31 AM', unread: true },
  { from: 'Project Atlas', subject: '5 tasks updated', snippet: 'Design review moved to Wednesday', time: '8:12 AM', unread: false },
  { from: 'Sam Ortega', subject: 'Slides for Monday', snippet: 'No rush on this one, whenever you have a moment', time: '7:58 AM', unread: true },
  { from: 'People Team', subject: 'Wellbeing week: what’s on', snippet: 'Lunchtime walks, quiet rooms and more', time: '7:30 AM', unread: false },
  { from: 'Calendar', subject: 'Today: Client check-in at 10:30', snippet: 'Room 3 · video link in invite', time: 'Yesterday', unread: false },
  { from: 'Design Review', subject: 'Feedback round 2', snippet: 'Thanks all, summary of comments attached', time: 'Yesterday', unread: true },
  { from: 'Industry Digest', subject: 'This week in operations', snippet: 'Five reads for a quieter Monday', time: 'Yesterday', unread: false },
];

const DOCK = [
  { id: 'mail', icon: MailIcon },
  { id: 'doc', icon: FileIcon },
  { id: 'sheet', icon: GridIcon },
  { id: 'chat', icon: ChatIcon },
  { id: 'cal', icon: CalendarIcon },
  { id: 'feed', icon: PhoneIcon },
];

export const TIMES = ['9:00 AM', '9:42 AM', '10:05 AM', '11:20 AM', '2:15 PM'];

function Bar({ title }: { title: string }) {
  return (
    <div className="win-bar">
      <span className="dot" />
      <span className="dot" />
      <span className="dot" />
      <span className="ml-3 font-medium text-slate-600">{title}</span>
    </div>
  );
}

export function DesktopScreen() {
  return (
    <div className="absolute inset-0 overflow-hidden" style={{ background: 'linear-gradient(160deg,#f4efff 0%,#e9e1fd 45%,#f7f3ff 100%)' }}>
      <div className="absolute -left-40 top-24 h-[620px] w-[620px]" style={{ background: 'radial-gradient(closest-side, rgba(176,148,250,0.45), transparent)' }} />
      <div className="absolute -right-24 -top-32 h-[600px] w-[600px]" style={{ background: 'radial-gradient(closest-side, rgba(231,216,255,0.9), transparent)' }} />
      <Wave id="scr" className="absolute bottom-0 left-0 h-[360px] w-full opacity-80" />

      {/* Menu bar */}
      <div className="absolute left-0 right-0 top-0 z-[60] flex h-8 items-center justify-between bg-white/55 px-5 text-[13px] text-slate-700">
        <div className="flex items-center gap-5 font-medium">
          <span className="font-semibold">●</span>
          <span>File</span>
          <span>Edit</span>
          <span>View</span>
          <span>Window</span>
        </div>
        <div className="relative h-5 w-24 text-right font-medium">
          {TIMES.map((t, i) => (
            <span key={t} className={`scr-time absolute right-0 top-0 ${i === 0 ? '' : 'opacity-0'}`} data-i={i}>
              {t}
            </span>
          ))}
        </div>
      </div>

      {/* ---- Notes (already open, behind the calendar) ---- */}
      <div className="win w-notes" style={{ left: 770, top: 330, width: 430, height: 360, zIndex: 1 }}>
        <Bar title="Client check-in: notes from last time" />
        <div className="space-y-3 p-6 text-[14px] text-slate-600">
          <p className="text-[18px] font-semibold text-slate-800">Client check-in</p>
          <p>• Timeline agreed for phase two</p>
          <p>• Open question on reporting format</p>
          <p>• Follow up: share draft by Friday</p>
          <div className="h-2 w-3/4 rounded bg-slate-100" />
          <div className="h-2 w-2/3 rounded bg-slate-100" />
        </div>
      </div>

      {/* ---- Spreadsheet ---- */}
      <div className="win w-sheet" style={{ left: 250, top: 96, width: 860, height: 560, zIndex: 2 }}>
        <Bar title="Budget planning" />
        <div className="grid grid-cols-6 text-[13px]">
          {Array.from({ length: 66 }, (_, i) => (
            <div
              key={i}
              className={`h-9 border-b border-r border-slate-100 px-3 leading-9 ${i < 6 ? 'bg-slate-50 font-semibold text-slate-600' : 'text-slate-500'}`}
            >
              {i < 6 ? ['Item', 'Jan', 'Feb', 'Mar', 'Apr', 'Total'][i] : i % 6 === 0 ? ['Travel', 'Software', 'Events', 'Training', 'Supplies', 'Services', 'Hardware', 'Other', 'Contingency', 'Total'][i / 6 - 1] : `${((i * 37) % 90) + 10}.${(i * 7) % 10}k`}
            </div>
          ))}
        </div>
      </div>

      {/* ---- Chat ---- */}
      <div className="win w-chat" style={{ left: 470, top: 120, width: 560, height: 540, zIndex: 3 }}>
        <Bar title="Team chat" />
        <div className="space-y-4 p-6 text-[14px]">
          {[
            ['Alex', 'Morning! Are we still on for the review later?'],
            ['You', 'Yes, I’ll share the slides beforehand'],
            ['Jordan', 'Great, I’ve added a couple of notes to the doc'],
            ['Alex', 'Thanks both'],
          ].map(([who, text], i) => (
            <div key={i} className={`flex ${who === 'You' ? 'justify-end' : ''}`}>
              <div className={`max-w-[70%] rounded-2xl px-4 py-2.5 ${who === 'You' ? 'bg-[#7C3AED] text-white' : 'bg-slate-100 text-slate-700'}`}>
                <p className="text-[11px] font-semibold opacity-70">{who}</p>
                {text}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ---- Document ---- */}
      <div className="win w-doc" style={{ left: 170, top: 72, width: 900, height: 620, zIndex: 4 }}>
        <Bar title="Q4 project update (draft)" />
        <div className="mx-auto max-w-[620px] px-6 py-8 text-[15px] leading-7 text-slate-600">
          <p className="mb-4 text-[26px] font-semibold text-slate-800">Q4 project update</p>
          <p className="mb-3 font-semibold text-slate-700">1. Where we are</p>
          <p>Phase one is complete and the team has agreed the timeline for phase two. The next step is to confirm the reporting</p>
          <p className="mb-4">
            format with the client
            <span className="anim-blink ml-0.5 inline-block h-5 w-[2px] translate-y-1 bg-slate-800" />
          </p>
          <div className="space-y-3">
            <div className="h-2.5 w-full rounded bg-slate-100" />
            <div className="h-2.5 w-11/12 rounded bg-slate-100" />
            <div className="h-2.5 w-4/5 rounded bg-slate-100" />
          </div>
        </div>
      </div>

      {/* ---- Calendar ---- */}
      <div className="win w-cal" style={{ left: 140, top: 70, width: 760, height: 600, zIndex: 0, opacity: 0 }}>
        <Bar title="Calendar · Today" />
        <div className="relative p-6">
          {['9:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00'].map((h, i) => (
            <div key={h} className="flex h-[70px] border-t border-slate-100 text-[12px] text-slate-400" style={{ marginTop: i === 0 ? 0 : undefined }}>
              <span className="w-14 pt-1">{h}</span>
            </div>
          ))}
          <div className="absolute left-[86px] right-6 top-[24px] h-[52px] rounded-xl bg-slate-100 px-4 py-2 text-[13px] text-slate-500">Focus time</div>
          <div className="cal-event absolute left-[86px] right-6 top-[132px] h-[64px] rounded-xl border-l-4 border-[#7C3AED] bg-[#F5F3FF] px-4 py-2 text-[14px]">
            <p className="font-semibold text-slate-800">Client check-in</p>
            <p className="text-[12px] text-slate-500">10:30 to 11:00 · starts in 25 min</p>
          </div>
          <div className="absolute left-[86px] right-6 top-[340px] h-[56px] rounded-xl bg-slate-100 px-4 py-2 text-[13px] text-slate-500">Lunch</div>
          <div className="absolute left-[86px] right-6 top-[410px] h-[52px] rounded-xl bg-slate-100 px-4 py-2 text-[13px] text-slate-500">Design review</div>
        </div>
      </div>

      {/* ---- Social feed ---- */}
      <div className="win w-feed" style={{ left: 390, top: 60, width: 520, height: 640, zIndex: 0, opacity: 0 }}>
        <Bar title="Feed" />
        <div className="relative h-full overflow-hidden bg-slate-50">
          <div className="feed-list space-y-4 p-5">
            {Array.from({ length: 7 }, (_, i) => (
              <div key={i} className="rounded-2xl bg-white p-4 shadow-sm">
                <div className="mb-3 flex items-center gap-3">
                  <div className="h-9 w-9 rounded-full" style={{ background: ['#c4b5fd', '#fbcfe8', '#a5f3fc', '#fde68a', '#bbf7d0', '#ddd6fe', '#fecaca'][i] }} />
                  <div className="space-y-1.5">
                    <div className="h-2.5 w-28 rounded bg-slate-200" />
                    <div className="h-2 w-16 rounded bg-slate-100" />
                  </div>
                </div>
                <div className="h-36 rounded-xl" style={{ background: `linear-gradient(135deg, ${['#ede9fe', '#fce7f3', '#e0f2fe', '#fef3c7', '#dcfce7', '#f3e8ff', '#ffe4e6'][i]}, #fff)` }} />
                <div className="mt-3 flex gap-4 text-slate-400">
                  <HeartIcon size={18} />
                  <ChatIcon size={18} />
                  <SendIcon size={18} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ---- Mail (front at 9:00) ---- */}
      <div className="win w-mail" style={{ left: 110, top: 56, width: 1060, height: 640, zIndex: 5 }}>
        <div className="flex h-14 items-center gap-4 border-b border-slate-100 px-5">
          <span className="dot" />
          <span className="dot" />
          <span className="dot" />
          <div className="ml-4 flex items-center gap-2 text-[17px] font-semibold text-slate-700">
            <MailIcon size={22} className="text-[#7C3AED]" /> Mail
          </div>
          <div className="ml-10 h-10 flex-1 rounded-full bg-slate-100 px-5 text-[14px] leading-10 text-slate-400">Search mail</div>
        </div>
        <div className="flex h-[calc(100%-56px)]">
          <div className="w-56 shrink-0 space-y-1 p-4 text-[14px] text-slate-600">
            <div className="mb-4 inline-flex items-center gap-2 rounded-2xl bg-[#ede9fe] px-5 py-3 font-medium text-[#5B2BB8]">✎ Compose</div>
            <div className="flex items-center justify-between rounded-r-full bg-[#ede9fe] px-3 py-1.5 font-semibold text-[#3b1a8a]">
              <span className="flex items-center gap-3">
                <InboxIcon size={18} /> Inbox
              </span>
              <span>38</span>
            </div>
            <div className="flex items-center gap-3 px-3 py-1.5">
              <StarIcon size={18} /> Starred
            </div>
            <div className="flex items-center gap-3 px-3 py-1.5">
              <ClockIcon size={18} /> Snoozed
            </div>
            <div className="flex items-center gap-3 px-3 py-1.5">
              <SendIcon size={18} /> Sent
            </div>
            <div className="flex items-center justify-between px-3 py-1.5">
              <span className="flex items-center gap-3">
                <FileIcon size={18} /> Drafts
              </span>
              <span>3</span>
            </div>
          </div>
          <div className="flex-1 border-l border-slate-100">
            <div className="flex border-b border-slate-100 text-[13px] font-medium text-slate-500">
              <span className="border-b-2 border-[#7C3AED] px-6 py-3 text-[#5B2BB8]">Primary</span>
              <span className="px-6 py-3">Updates</span>
              <span className="px-6 py-3">Promotions</span>
            </div>
            {MAILS.map((m, i) => (
              <div key={i} className={`mail-row flex items-center gap-3 border-b border-slate-100 px-4 py-[11px] text-[14px] ${m.unread ? 'bg-white' : 'bg-slate-50/60'}`}>
                <span className="h-4 w-4 rounded border border-slate-300" />
                <StarIcon size={16} className="text-slate-300" />
                <span className={`w-36 truncate ${m.unread ? 'font-semibold text-slate-900' : 'text-slate-600'}`}>{m.from}</span>
                <span className="flex-1 truncate">
                  <span className={m.unread ? 'font-semibold text-slate-900' : 'text-slate-700'}>{m.subject}</span>
                  <span className="text-slate-400"> · {m.snippet}</span>
                </span>
                <span className={`w-20 text-right text-[12px] ${m.unread ? 'font-semibold text-slate-800' : 'text-slate-400'}`}>{m.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Idle dimming */}
      <div className="scr-dim pointer-events-none absolute inset-0 z-[40] bg-[#1E1E5C] opacity-0" />

      {/* Cursor */}
      <svg className="scr-cursor absolute z-[70]" style={{ left: 640, top: 300 }} width="26" height="26" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M5 3l14 7.5-6.2 1.6L10 18.5z" fill="#111827" stroke="#fff" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>

      {/* Dock */}
      <div className="absolute bottom-4 left-1/2 z-[60] flex -translate-x-1/2 items-end gap-3 rounded-[22px] border border-white/80 bg-white/60 px-4 py-2.5 shadow-[0_20px_40px_-20px_rgba(30,30,92,0.4)]">
        {DOCK.map(({ id, icon: I }) => (
          <div key={id} className="flex flex-col items-center gap-1">
            <div className="flex h-12 w-12 items-center justify-center rounded-[14px] bg-white text-[#5B2BB8] shadow-sm">
              <I size={24} />
            </div>
            <span className={`dock-dot dock-${id} h-1 w-1 rounded-full bg-[#5B2BB8] ${id === 'mail' ? '' : 'opacity-0'}`} />
          </div>
        ))}
      </div>
    </div>
  );
}
