export interface Night {
  date: string;
  hours: number;
  /** Decimal hours on a 24h clock: 22.5 = 10:30 PM, 0.5 = 12:30 AM. */
  bedtime: number;
  wakeTime: number;
  deep: number;
  awake: number;
}

/** Puts after-midnight bedtimes after evening ones (0.5 → 24.5) so they can be averaged. */
export const normalizeBedtime = (bt: number) => (bt < 12 ? bt + 24 : bt);

/** Wraps any decimal hour back onto a 0–24 clock. */
export const wrapHour = (h: number) => ((h % 24) + 24) % 24;

/** Rounds to the nearest 15 minutes so suggested times read naturally. */
const roundQuarter = (h: number) => wrapHour(Math.round(h * 4) / 4);

export const formatDuration = (hours: number) => {
  const total = Math.round(Math.abs(hours) * 60);
  const h = Math.floor(total / 60);
  const m = total % 60;
  if (h === 0) return `${m}m`;
  return m === 0 ? `${h}h` : `${h}h ${m}m`;
};

const mean = (xs: number[]) => xs.reduce((s, x) => s + x, 0) / xs.length;
const stdDev = (xs: number[]) => {
  const m = mean(xs);
  return Math.sqrt(mean(xs.map((x) => (x - m) ** 2)));
};

export type DebtLevel = "none" | "low" | "moderate" | "high";

export interface SleepDebtResult {
  /** Hours slept minus hours needed, per night (negative = short). */
  nightly: { date: string; balance: number; hours: number }[];
  /** Net hours owed over the window: missed sleep minus extra sleep, never below 0. */
  debt: number;
  nightsShort: number;
  avgHours: number;
  level: DebtLevel;
}

export function calculateSleepDebt(nights: Night[], needHours: number): SleepDebtResult {
  const nightly = nights.map((n) => ({
    date: n.date,
    hours: n.hours,
    balance: Math.round((n.hours - needHours) * 100) / 100,
  }));
  const net = -nightly.reduce((s, n) => s + n.balance, 0);
  const debt = Math.max(0, Math.round(net * 100) / 100);
  const level: DebtLevel = debt === 0 ? "none" : debt < 3 ? "low" : debt < 7 ? "moderate" : "high";
  return {
    nightly,
    debt,
    nightsShort: nightly.filter((n) => n.balance < 0).length,
    avgHours: nights.length ? mean(nights.map((n) => n.hours)) : 0,
    level,
  };
}

/** Minutes most people take to fall asleep; added to the time in bed. */
export const FALL_ASLEEP_HOURS = 0.25;

export interface PaybackPlan {
  /** Extra sleep per night while paying back, in hours. */
  extraPerNight: number;
  nights: number;
  /** Bedtime that gives the sleep need plus the extra, for the usual wake time. */
  bedtime: number;
  /** Bedtime once the debt is paid off. */
  regularBedtime: number;
}

/**
 * Pays debt back gradually: up to an hour extra a night, so it doesn't
 * wreck the sleep schedule. Bedtimes keep the person's usual wake time.
 */
export function paybackPlan(debt: number, needHours: number, avgWakeTime: number): PaybackPlan {
  const regularBedtime = roundQuarter(avgWakeTime - needHours - FALL_ASLEEP_HOURS);
  if (debt <= 0) return { extraPerNight: 0, nights: 0, bedtime: regularBedtime, regularBedtime };
  const extraPerNight = debt <= 2 ? 0.5 : debt <= 7 ? 0.75 : 1;
  return {
    extraPerNight,
    nights: Math.ceil(debt / extraPerNight),
    bedtime: roundQuarter(regularBedtime - extraPerNight),
    regularBedtime,
  };
}

export interface Recommendation {
  id: string;
  emoji: string;
  title: string;
  detail: string;
  priority: "high" | "medium" | "low";
}

export interface RecommendationInput {
  nights: Night[];
  needHours: number;
  debt: SleepDebtResult;
  plan: PaybackPlan;
  formatTime: (decimal: number) => string;
}

/** Turns the sleep log into a short list of tips, most important first. */
export function sleepRecommendations({ nights, needHours, debt, plan, formatTime }: RecommendationInput): Recommendation[] {
  const recs: Recommendation[] = [];
  if (!nights.length) return recs;

  if (debt.debt > 0) {
    recs.push({
      id: "payback",
      emoji: "🛌",
      title: `Pay back ${formatDuration(debt.debt)} of sleep debt`,
      detail: `Go to bed around ${formatTime(plan.bedtime)} (${formatDuration(plan.extraPerNight)} before your regular ${formatTime(plan.regularBedtime)} bedtime) for about ${plan.nights} night${plan.nights === 1 ? "" : "s"}. Small, steady extra sleep works better than one long lie-in.`,
      priority: debt.level === "high" ? "high" : "medium",
    });
  } else {
    recs.push({
      id: "on-track",
      emoji: "✅",
      title: "No sleep debt. Nice work!",
      detail: `You're averaging ${formatDuration(debt.avgHours)} a night. Keep a bedtime around ${formatTime(plan.regularBedtime)} to stay on track.`,
      priority: "low",
    });
  }

  const bedtimes = nights.map((n) => normalizeBedtime(n.bedtime));
  const spread = stdDev(bedtimes);
  if (spread > 0.5) {
    recs.push({
      id: "consistency",
      emoji: "🎯",
      title: "Keep a steadier bedtime",
      detail: `Your bedtime varies by about ${formatDuration(spread)} night to night. Going to bed within 30 minutes of the same time, even on weekends, makes falling asleep easier.`,
      priority: spread > 0.75 ? "high" : "medium",
    });
  }

  const lateNights = nights.filter((n) => normalizeBedtime(n.bedtime) >= 24);
  if (lateNights.length) {
    recs.push({
      id: "late-nights",
      emoji: "🌙",
      title: `${lateNights.length} night${lateNights.length === 1 ? "" : "s"} past midnight`,
      detail: `On ${lateNights.map((n) => n.date).join(", ")} you slept ${formatDuration(mean(lateNights.map((n) => n.hours)))}${lateNights.length > 1 ? " on average" : ""}${
        lateNights.length < nights.length
          ? `, compared with an average of ${formatDuration(mean(nights.filter((n) => !lateNights.includes(n)).map((n) => n.hours)))} on other nights`
          : ""
      }. Set a "start winding down" alarm an hour before bed.`,
      priority: "medium",
    });
  }

  const avgDeep = mean(nights.map((n) => n.deep));
  if (avgDeep < 1.5) {
    recs.push({
      id: "deep-sleep",
      emoji: "💪",
      title: "Boost your deep sleep",
      detail: `You average ${formatDuration(avgDeep)} of deep sleep. Exercise earlier in the day and skip alcohol close to bedtime, since both affect deep sleep.`,
      priority: "medium",
    });
  }

  const avgAwake = mean(nights.map((n) => n.awake));
  if (avgAwake >= 0.45) {
    recs.push({
      id: "wakeups",
      emoji: "❄️",
      title: "Cut down on wake-ups",
      detail: `You're awake about ${formatDuration(avgAwake)} a night. A cool (around 18°C / 65°F), dark, quiet room helps you stay asleep.`,
      priority: "medium",
    });
  }

  const caffeineCutoff = wrapHour(plan.bedtime - 8);
  recs.push({
    id: "caffeine",
    emoji: "☕",
    title: `Last coffee by ${formatTime(caffeineCutoff)}`,
    detail: "Caffeine stays in your body for hours. Stopping about 8 hours before bed helps you fall asleep on time.",
    priority: "low",
  });

  recs.push({
    id: "screens",
    emoji: "📵",
    title: "Screens off 30 minutes before bed",
    detail: `Aim to put your phone away by ${formatTime(wrapHour(plan.bedtime - 0.5))}. Try the Screen-Free Wind-Down challenge to make it a habit.`,
    priority: "low",
  });

  if (needHours < 7) {
    recs.unshift({
      id: "need-low",
      emoji: "⚠️",
      title: "Most people need 7 to 9 hours",
      detail: "Your sleep goal is under 7 hours. Most adults need 7 to 9 hours, and teens need 8 to 10.",
      priority: "high",
    });
  }

  const order = { high: 0, medium: 1, low: 2 };
  return recs.sort((a, b) => order[a.priority] - order[b.priority]);
}
