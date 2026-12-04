import type { ComponentType, SVGProps } from 'react';
import { CalendarIcon, HourglassIcon, InboxIcon, MoonIcon, PhoneIcon, ShuffleIcon, SunIcon } from './components/Icons';

type Icon = ComponentType<SVGProps<SVGSVGElement> & { size?: number }>;

export interface Pattern {
  id: string;
  name: string;
  icon: Icon;
  /** What ZeenA notices (plain language; no thresholds are promised) */
  notices: string;
  /** Example nudge wording. The final wording comes from a nudge library that is still under clinical review. */
  nudge: string[];
  /** What "Do it" does in the app */
  doIt: string;
}

/** The six work patterns, in the order the app presents them. */
export const PATTERNS: Pattern[] = [
  {
    id: 'inbox',
    name: 'Inbox Freeze',
    icon: InboxIcon,
    notices: 'Your inbox has been open for a while, but nothing seems to be moving.',
    nudge: ['Would choosing one email to start with help?'],
    doIt: 'Start small: pick one email and let the rest wait.',
  },
  {
    id: 'switching',
    name: 'Rapid Task Switching',
    icon: ShuffleIcon,
    notices: 'You have been moving quickly between several apps without settling on one.',
    nudge: ['You’ve been moving between a few tasks quickly.', 'Want to choose one to focus on?'],
    doIt: 'See your recent windows and bring one to the front. Nothing else is closed.',
  },
  {
    id: 'meeting',
    name: 'Upcoming Meeting Preparation',
    icon: CalendarIcon,
    notices: 'A meeting is coming up soon and the notes you used last time are not open yet.',
    nudge: ['Your 10:30 with “Client check-in” is in 25 minutes.', 'Would you like to open the notes from last time?'],
    doIt: 'Bring the document you already have open to the front. ZeenA never opens new files.',
  },
  {
    id: 'idle',
    name: 'Sustained Idle',
    icon: HourglassIcon,
    notices: 'A work window has been in front of you, but there has been no activity for some time.',
    nudge: ['Would a small next step help you get started again?'],
    doIt: 'Pick one small next step and ease back in.',
  },
  {
    id: 'social',
    name: 'Social Media Distraction',
    icon: PhoneIcon,
    notices: 'A quick look at a social feed has quietly turned into a longer visit during work time.',
    nudge: ['Shall we finish the pending work first and come back?'],
    doIt: 'Head back to what you were working on. The feed will still be there.',
  },
  {
    id: 'eod',
    name: 'End-of-Day Review',
    icon: MoonIcon,
    notices: 'Your working day is coming to an end and a few things are still open.',
    nudge: ['It’s coming up to end of day.', 'Would you like a 3-minute review of what’s still open and what to leave for tomorrow?'],
    doIt: 'Mark what is done and what to leave for tomorrow, in one short list.',
  },
];

export const MORNING = {
  name: 'Morning Start-up',
  icon: SunIcon,
  text: 'Optional and off by default. If you turn it on, ZeenA can show what you left for today when you start work.',
};

export const FAQ: Array<{ q: string; a: string }> = [
  {
    q: 'What does ZeenA actually look at?',
    a: 'Which app or window is in front, how long it has been there, and whether the keyboard and mouse have been idle. It never records what you type, and it never takes or keeps screen recordings.',
  },
  {
    q: 'Does any of my data leave my computer?',
    a: 'No. ZeenA does its work on your computer and does not send your activity to the internet or to any cloud service. There is no account sync and no telemetry.',
  },
  {
    q: 'What is stored, and for how long?',
    a: 'Moment-to-moment observations are held in memory for about a minute and then discarded. What ZeenA keeps, such as which nudges you saw and how you responded, is stored on your computer in a scrambled form rather than as readable window or document names.',
  },
  {
    q: 'Is there AI involved?',
    a: 'Optionally, and only on your device. When it is turned on, a small local model can personalise a few details within carefully written nudge wording, such as the name of an upcoming meeting. It never decides when to nudge you or what the nudge is about, and ZeenA works fully without it.',
  },
  {
    q: 'Can I control how often ZeenA nudges me?',
    a: 'Yes. You choose which patterns are on, how nudges are worded (Gentle, Direct or Playful), your working hours, and where on screen nudges appear. You can pause observation at any time.',
  },
  {
    q: 'What happens if I ignore a nudge?',
    a: 'Nothing bad. A nudge closes by itself if you are busy, and stays put while your pointer is on it. “Later” brings it back after a while, and “Not now” lets it rest.',
  },
  {
    q: 'Is ZeenA a medical or clinical product?',
    a: 'No. ZeenA is a supportive work tool, not a medical device, diagnosis or treatment. Its nudge wording is being reviewed by clinical specialists before release, and it is written to be calm and kind, never judgemental.',
  },
  {
    q: 'Which computers does it run on?',
    a: 'ZeenA is being built as a desktop app for Windows and macOS. It is currently in an early-access pilot rather than a public release.',
  },
];
