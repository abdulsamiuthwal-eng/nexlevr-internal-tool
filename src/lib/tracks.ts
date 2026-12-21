export type TrackLevel = 'Beginner' | 'Intermediate' | 'Advanced';

export const TRACK_LEVELS: TrackLevel[] = [
  'Beginner',
  'Intermediate',
  'Advanced',
];

export interface TrackGroup {
  category: string;
  tracks: string[];
}

export const NEXLEVR_TRACK_GROUPS: TrackGroup[] = [
  {
    category: 'AI, Engineering & Automation',
    tracks: [
      'AI Adoption',
      'AI Systems Analyst',
      'Agentic AI Developer',
      'AI Integration',
      'AI Knowledge Systems',
      'AI-Native Full Stack',
      'AI Product',
      'AI Critical Review',
      'Prompt Engineering',
      'Autonomous Systems & Robotics',
      'Workflow Automation (No-Code)',
    ],
  },
  {
    category: 'Security, Cyber & Forensics',
    tracks: [
      'AI Application Security',
      'AI Red Team',
      'Social Engineering Research',
      'SOC & Threat Hunting',
      'Security Awareness',
      'Quantum Readiness Research',
      'OSINT Investigator',
      'Cloud Security',
      'Misinformation Research',
      'Deepfake Verification Analyst',
      'Fraud Intelligence',
      'Digital Forensics',
    ],
  },
  {
    category: 'Policy, Law, Privacy & Ethics',
    tracks: [
      'AI Policy Research',
      'Tech Ethics Research',
      'Cyber Law & DPDP',
      'Privacy Engineering',
    ],
  },
  {
    category: 'Human Factors & Research',
    tracks: [
      'Human Factors',
      'Behavioural Research',
      'Digital Wellbeing Program',
      'Victim Support & Outreach',
    ],
  },
  {
    category: 'Design, Data & Media',
    tracks: [
      'UX Design',
      'Data Analyst',
      'AI Filmmaking & Video Editing',
      'Learning Design',
      'Content & Story Telling',
      'AI Digital Marketing',
    ],
  },
  {
    category: 'Cloud, DevOps, Strategy & Leadership',
    tracks: [
      'Network & IT Fundamentals',
      'Cloud & DevOps',
      'Data Engineering & MLOps',
      'Strategy & Operations',
      'Partnership & Outreach',
      'Global Communications',
      'Leadership & Community Building',
    ],
  },
];

export const ALL_NEXLEVR_TRACKS: string[] = NEXLEVR_TRACK_GROUPS.flatMap(
  (group) => group.tracks
);

export const DEFAULT_TRACK_NAME = 'AI-Native Full Stack';
export const DEFAULT_TRACK_LEVEL: TrackLevel = 'Advanced';

export function formatTrackLabel(name: string, level: TrackLevel): string {
  return `${name} (${level})`;
}

export function parseTrackLabel(raw: string): {
  name: string;
  level: TrackLevel;
} {
  const match = raw.match(/^(.*)\s+\((Beginner|Intermediate|Advanced)\)$/);
  if (match && ALL_NEXLEVR_TRACKS.includes(match[1].trim())) {
    return {
      name: match[1].trim(),
      level: match[2] as TrackLevel,
    };
  }
  if (ALL_NEXLEVR_TRACKS.includes(raw.trim())) {
    return { name: raw.trim(), level: DEFAULT_TRACK_LEVEL };
  }
  return { name: DEFAULT_TRACK_NAME, level: DEFAULT_TRACK_LEVEL };
}

export function getTrackCategory(trackName: string): string {
  const group = NEXLEVR_TRACK_GROUPS.find((g) => g.tracks.includes(trackName));
  return group ? group.category : 'AI, Engineering & Automation';
}

export const TRACK_LEVEL_COPY: Record<
  TrackLevel,
  { subtitle: string; segments: number }
> = {
  Beginner: {
    subtitle:
      'Start strong. Guided foundations you build, test, and ship step by step.',
    segments: 1,
  },
  Intermediate: {
    subtitle:
      'Level up fast. Practical multi-part systems you architect and deploy.',
    segments: 2,
  },
  Advanced: {
    subtitle:
      'Own it end to end. Bigger projects you design, run and present like a professional.',
    segments: 3,
  },
};
