import { Friend } from "./mockData";

export interface FriendSleepData {
  name: string;
  avatar: string;
  handle: string;
  bedtime: number; // decimal hours (22.5 = 10:30 PM)
  wakeTime: number;
  duration: number; // hours
  deepSleep: number; // hours
  score: number;
}

export const friendsSleepData: FriendSleepData[] = [
  { name: "Alex Chen", avatar: "https://api.dicebear.com/7.x/notionists/svg?seed=alex", handle: "alexsleeps", bedtime: 22.75, wakeTime: 6.0, duration: 7.25, deepSleep: 1.4, score: 82 },
  { name: "Maya Johnson", avatar: "https://api.dicebear.com/7.x/notionists/svg?seed=maya", handle: "mayazz", bedtime: 22.5, wakeTime: 6.73, duration: 8.23, deepSleep: 1.87, score: 92 },
  { name: "Jordan Park", avatar: "https://api.dicebear.com/7.x/notionists/svg?seed=jordan", handle: "jordanp", bedtime: 0.25, wakeTime: 7.0, duration: 6.75, deepSleep: 1.17, score: 74 },
  { name: "Sam Rivera", avatar: "https://api.dicebear.com/7.x/notionists/svg?seed=sam", handle: "samriv", bedtime: 23.0, wakeTime: 6.5, duration: 7.5, deepSleep: 1.67, score: 85 },
  { name: "Taylor Kim", avatar: "https://api.dicebear.com/7.x/notionists/svg?seed=taylor", handle: "taylork", bedtime: 2.0, wakeTime: 7.33, duration: 5.33, deepSleep: 0.75, score: 58 },
  { name: "Priya Sharma", avatar: "https://api.dicebear.com/7.x/notionists/svg?seed=priya", handle: "priyasleep", bedtime: 22.0, wakeTime: 6.25, duration: 8.25, deepSleep: 2.1, score: 88 },
  { name: "Marcus Lee", avatar: "https://api.dicebear.com/7.x/notionists/svg?seed=marcus", handle: "marcusl", bedtime: 23.5, wakeTime: 6.75, duration: 7.25, deepSleep: 1.3, score: 76 },
  { name: "Emma Wilson", avatar: "https://api.dicebear.com/7.x/notionists/svg?seed=emma", handle: "emmaw", bedtime: 21.75, wakeTime: 5.75, duration: 8.0, deepSleep: 2.0, score: 91 },
];

// Normalize bedtime for sorting: values > 12 are PM (evening), values < 12 are AM (late night = later)
const normalizeBedtime = (bt: number) => (bt < 12 ? bt + 24 : bt);

export type RankingCategory = "earliestBedtime" | "latestBedtime" | "longestSleep" | "shortestSleep" | "earliestWake" | "latestWake" | "mostDeepSleep";

export interface RankingConfig {
  label: string;
  description: string;
  emoji: string;
  sort: (a: FriendSleepData, b: FriendSleepData) => number;
  format: (d: FriendSleepData) => string;
}

export const formatDecimalTime = (decimal: number): string => {
  const normalized = decimal >= 24 ? decimal - 24 : decimal;
  const hours = Math.floor(normalized);
  const minutes = Math.round((normalized - hours) * 60);
  const period = hours >= 12 && hours < 24 ? "PM" : "AM";
  const displayHours = hours > 12 ? hours - 12 : hours === 0 ? 12 : hours;
  return `${displayHours}:${minutes.toString().padStart(2, "0")} ${period}`;
};

const formatDuration = (hours: number): string => {
  const h = Math.floor(hours);
  const m = Math.round((hours - h) * 60);
  return `${h}h ${m}m`;
};

export const rankings: Record<RankingCategory, RankingConfig> = {
  earliestBedtime: {
    label: "Earliest Bedtime",
    description: "Who hit the pillow first?",
    emoji: "🌙",
    sort: (a, b) => normalizeBedtime(a.bedtime) - normalizeBedtime(b.bedtime),
    format: (d) => formatDecimalTime(d.bedtime),
  },
  latestBedtime: {
    label: "Latest Bedtime",
    description: "Night owls unite 🦉",
    emoji: "🦉",
    sort: (a, b) => normalizeBedtime(b.bedtime) - normalizeBedtime(a.bedtime),
    format: (d) => formatDecimalTime(d.bedtime),
  },
  longestSleep: {
    label: "Longest Sleep",
    description: "Who slept the most?",
    emoji: "😴",
    sort: (a, b) => b.duration - a.duration,
    format: (d) => formatDuration(d.duration),
  },
  shortestSleep: {
    label: "Shortest Sleep",
    description: "Running on fumes",
    emoji: "☕",
    sort: (a, b) => a.duration - b.duration,
    format: (d) => formatDuration(d.duration),
  },
  earliestWake: {
    label: "Earliest Wake",
    description: "Early birds get the worm 🐦",
    emoji: "🌅",
    sort: (a, b) => a.wakeTime - b.wakeTime,
    format: (d) => formatDecimalTime(d.wakeTime),
  },
  latestWake: {
    label: "Latest Wake",
    description: "Who snoozed the longest?",
    emoji: "😪",
    sort: (a, b) => b.wakeTime - a.wakeTime,
    format: (d) => formatDecimalTime(d.wakeTime),
  },
  mostDeepSleep: {
    label: "Most Deep Sleep",
    description: "Quality over quantity",
    emoji: "💎",
    sort: (a, b) => b.deepSleep - a.deepSleep,
    format: (d) => formatDuration(d.deepSleep),
  },
};
