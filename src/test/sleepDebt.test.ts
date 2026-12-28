import { describe, expect, it } from "vitest";
import { calculateSleepDebt, paybackPlan, sleepRecommendations, type Night } from "@/lib/sleepDebt";
import { challenges, checkIn, join } from "@/lib/challenges";
import { formatTime } from "@/lib/trendData";

const night = (hours: number, bedtime = 23, extra: Partial<Night> = {}): Night => ({
  date: `D${hours}`, hours, bedtime, wakeTime: 7, deep: 1.8, awake: 0.2, ...extra,
});

describe("calculateSleepDebt", () => {
  it("adds up missed sleep and lets extra sleep pay it back", () => {
    const r = calculateSleepDebt([night(6), night(7), night(9)], 8);
    expect(r.debt).toBe(2); // -2 -1 +1
    expect(r.nightsShort).toBe(2);
    expect(r.level).toBe("low");
  });

  it("never goes below zero", () => {
    expect(calculateSleepDebt([night(9), night(10)], 8).debt).toBe(0);
  });
});

describe("paybackPlan", () => {
  it("keeps the usual wake time and goes to bed earlier", () => {
    const p = paybackPlan(4, 8, 7);
    expect(p.regularBedtime).toBe(22.75); // 7am - 8h - 15min
    expect(p.extraPerNight).toBe(0.75);
    expect(p.bedtime).toBe(22);
    expect(p.nights).toBe(6);
  });
});

describe("sleepRecommendations", () => {
  it("flags late nights and an uneven bedtime", () => {
    const nights = [night(8, 22), night(6, 0.5), night(8, 22), night(6, 1)];
    const debt = calculateSleepDebt(nights, 8);
    const recs = sleepRecommendations({ nights, needHours: 8, debt, plan: paybackPlan(debt.debt, 8, 7), formatTime });
    const ids = recs.map((r) => r.id);
    expect(ids).toContain("payback");
    expect(ids).toContain("consistency");
    expect(ids).toContain("late-nights");
  });
});

describe("challenges", () => {
  it("counts one check-in per day and completes at the goal", () => {
    const c = challenges.find((x) => x.goal === 5)!;
    let p = join({}, c.id);
    for (let d = 1; d <= 5; d++) {
      p = checkIn(p, c, new Date(2026, 0, d, 8));
      p = checkIn(p, c, new Date(2026, 0, d, 9)); // same day: ignored
    }
    expect(p[c.id].checkIns).toHaveLength(5);
    expect(p[c.id].completedAt).toBeDefined();
  });
});
