export interface SleepPost {
  id: string;
  user: { name: string; avatar: string; handle: string };
  date: string;
  score: number;
  duration: string;
  deepSleep: string;
  remSleep: string;
  bedtime: string;
  wakeTime: string;
  note?: string;
  reactions: { emoji: string; count: number; reacted: boolean }[];
  comments: { user: string; text: string; time: string }[];
}

export interface Friend {
  name: string;
  avatar: string;
  handle: string;
  lastScore: number;
  location?: string;
}

const avatarUrl = (seed: string) =>
  `https://api.dicebear.com/7.x/notionists/svg?seed=${seed}`;

export const currentUser = {
  name: "Alex Chen",
  avatar: avatarUrl("alex"),
  handle: "alexsleeps",
  following: 12,
  followers: 34,
  avgScore: 82,
  streak: 7,
  weekScores: [78, 85, 72, 90, 88, 0, 0],
};

export const sleepPosts: SleepPost[] = [
  {
    id: "1",
    user: { name: "Maya Johnson", avatar: avatarUrl("maya"), handle: "mayazz" },
    date: "March 7, 2026 · 7:12 AM",
    score: 92,
    duration: "8h 14m",
    deepSleep: "1h 52m",
    remSleep: "2h 05m",
    bedtime: "10:30 PM",
    wakeTime: "6:44 AM",
    note: "Best sleep in weeks! 🌙 New mattress is really paying off.",
    reactions: [
      { emoji: "😴", count: 8, reacted: false },
      { emoji: "🔥", count: 3, reacted: true },
      { emoji: "💤", count: 5, reacted: false },
    ],
    comments: [
      { user: "Jordan", text: "Which mattress did you get?", time: "2h ago" },
      { user: "Sam", text: "Jealous! I need that score 😭", time: "1h ago" },
    ],
  },
  {
    id: "2",
    user: { name: "Jordan Park", avatar: avatarUrl("jordan"), handle: "jordanp" },
    date: "March 7, 2026 · 8:01 AM",
    score: 74,
    duration: "6h 45m",
    deepSleep: "1h 10m",
    remSleep: "1h 30m",
    bedtime: "12:15 AM",
    wakeTime: "7:00 AM",
    note: "Late night coding session got me again 💻",
    reactions: [
      { emoji: "😅", count: 12, reacted: false },
      { emoji: "💤", count: 2, reacted: false },
    ],
    comments: [
      { user: "Maya", text: "Go to bed earlier! 😤", time: "45m ago" },
    ],
  },
  {
    id: "3",
    user: { name: "Sam Rivera", avatar: avatarUrl("sam"), handle: "samriv" },
    date: "March 6, 2026 · 6:30 AM",
    score: 85,
    duration: "7h 30m",
    deepSleep: "1h 40m",
    remSleep: "1h 55m",
    bedtime: "11:00 PM",
    wakeTime: "6:30 AM",
    note: "Consistent bedtime routine is working wonders ✨",
    reactions: [
      { emoji: "😴", count: 6, reacted: true },
      { emoji: "👏", count: 9, reacted: false },
    ],
    comments: [],
  },
  {
    id: "4",
    user: { name: "Taylor Kim", avatar: avatarUrl("taylor"), handle: "taylork" },
    date: "March 6, 2026 · 9:15 AM",
    score: 58,
    duration: "5h 20m",
    deepSleep: "0h 45m",
    remSleep: "1h 05m",
    bedtime: "2:00 AM",
    wakeTime: "7:20 AM",
    note: "Baby woke up 3 times 😩 send coffee",
    reactions: [
      { emoji: "😢", count: 15, reacted: false },
      { emoji: "☕", count: 20, reacted: true },
      { emoji: "💪", count: 7, reacted: false },
    ],
    comments: [
      { user: "Alex", text: "Hang in there! It gets better 🙏", time: "3h ago" },
      { user: "Jordan", text: "☕☕☕", time: "2h ago" },
    ],
  },
];

export const suggestedFriends: Friend[] = [
  { name: "Priya Sharma", avatar: avatarUrl("priya"), handle: "priyasleep", lastScore: 88, location: "San Francisco, CA" },
  { name: "Marcus Lee", avatar: avatarUrl("marcus"), handle: "marcusl", lastScore: 76, location: "Austin, TX" },
  { name: "Emma Wilson", avatar: avatarUrl("emma"), handle: "emmaw", lastScore: 91, location: "London, UK" },
];
