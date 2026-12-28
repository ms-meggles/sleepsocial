export interface Challenge {
  id: string;
  title: string;
  description: string;
  /** What counts as a successful night, shown on the check-in button's card. */
  rule: string;
  /** Number of successful nights needed to earn the badge. */
  goal: number;
  emoji: string;
  badge: string;
  difficulty: "Easy" | "Medium" | "Hard";
  /** Demo numbers until challenges are stored on a server. */
  participants: number;
  friendsJoined: string[];
}

const avatarUrl = (seed: string) => `https://api.dicebear.com/7.x/notionists/svg?seed=${seed}`;

export const challenges: Challenge[] = [
  {
    id: "early-bird",
    title: "Early Bird Week",
    description: "Get to bed before 11 PM every night for a week.",
    rule: "In bed before 11:00 PM",
    goal: 7,
    emoji: "🌅",
    badge: "Early Bird",
    difficulty: "Medium",
    participants: 128,
    friendsJoined: [avatarUrl("maya"), avatarUrl("priya"), avatarUrl("emma")],
  },
  {
    id: "eight-is-great",
    title: "Eight Is Great",
    description: "Sleep a full 8 hours on 5 nights.",
    rule: "8+ hours of sleep",
    goal: 5,
    emoji: "😴",
    badge: "Well Rested",
    difficulty: "Medium",
    participants: 214,
    friendsJoined: [avatarUrl("maya"), avatarUrl("sam")],
  },
  {
    id: "steady-sleeper",
    title: "Steady Sleeper",
    description: "Go to bed within 30 minutes of the same time for 7 nights.",
    rule: "Bedtime within 30 min of your usual time",
    goal: 7,
    emoji: "🎯",
    badge: "Steady Sleeper",
    difficulty: "Hard",
    participants: 87,
    friendsJoined: [avatarUrl("emma")],
  },
  {
    id: "unplugged",
    title: "Screen-Free Wind-Down",
    description: "Put your phone away 30 minutes before bed on 5 nights.",
    rule: "No screens 30 min before bed",
    goal: 5,
    emoji: "📵",
    badge: "Unplugged",
    difficulty: "Easy",
    participants: 301,
    friendsJoined: [avatarUrl("priya"), avatarUrl("marcus"), avatarUrl("jordan")],
  },
  {
    id: "no-snooze",
    title: "No Snooze",
    description: "Get up with your first alarm for 5 mornings.",
    rule: "Up on the first alarm",
    goal: 5,
    emoji: "⏰",
    badge: "Rise & Shine",
    difficulty: "Easy",
    participants: 176,
    friendsJoined: [avatarUrl("sam"), avatarUrl("taylor")],
  },
  {
    id: "debt-slayer",
    title: "Sleep Debt Slayer",
    description: "Sleep at least 7 hours on 14 nights to pay off your sleep debt.",
    rule: "7+ hours of sleep",
    goal: 14,
    emoji: "🛡️",
    badge: "Debt Slayer",
    difficulty: "Hard",
    participants: 64,
    friendsJoined: [avatarUrl("priya")],
  },
];

export interface ChallengeProgress {
  joinedAt: string;
  /** Local dates (YYYY-MM-DD) the user checked in a successful night. */
  checkIns: string[];
  completedAt?: string;
}

export type ProgressMap = Record<string, ChallengeProgress>;

/** Today's date in the user's time zone as YYYY-MM-DD. */
export const localDate = (d = new Date()) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

export const join = (progress: ProgressMap, id: string, now = new Date()): ProgressMap =>
  progress[id] ? progress : { ...progress, [id]: { joinedAt: now.toISOString(), checkIns: [] } };

export const leave = (progress: ProgressMap, id: string): ProgressMap => {
  const next = { ...progress };
  delete next[id];
  return next;
};

/** Records one successful night. Only one check-in per day counts. */
export const checkIn = (progress: ProgressMap, challenge: Challenge, now = new Date()): ProgressMap => {
  const p = progress[challenge.id];
  if (!p || p.completedAt) return progress;
  const today = localDate(now);
  if (p.checkIns.includes(today)) return progress;
  const checkIns = [...p.checkIns, today];
  return {
    ...progress,
    [challenge.id]: {
      ...p,
      checkIns,
      completedAt: checkIns.length >= challenge.goal ? now.toISOString() : undefined,
    },
  };
};

export const checkedInToday = (p: ChallengeProgress | undefined, now = new Date()) =>
  Boolean(p?.checkIns.includes(localDate(now)));
