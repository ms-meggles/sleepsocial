import { useMemo, useState } from "react";
import { Bar, BarChart, CartesianGrid, Cell, ReferenceLine, XAxis, YAxis } from "recharts";
import { BatteryLow, Lightbulb } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { Slider } from "@/components/ui/slider";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { Badge } from "@/components/ui/badge";
import { bedtimeHistory, formatTime, sleepDurationHistory, sleepStages } from "@/lib/trendData";
import {
  calculateSleepDebt,
  formatDuration,
  paybackPlan,
  sleepRecommendations,
  type DebtLevel,
  type Night,
} from "@/lib/sleepDebt";
import { cn } from "@/lib/utils";

// Join the separate demo series into one record per night.
const allNights: Night[] = sleepDurationHistory.map((d, i) => ({
  date: d.date,
  hours: d.hours,
  bedtime: bedtimeHistory[i].bedtime,
  wakeTime: bedtimeHistory[i].wakeTime,
  deep: sleepStages[i].deep,
  awake: sleepStages[i].awake,
}));

const levelStyles: Record<DebtLevel, { label: string; className: string }> = {
  none: { label: "No debt", className: "bg-sleep-excellent/15 text-sleep-excellent border-sleep-excellent/30" },
  low: { label: "Low", className: "bg-sleep-good/15 text-sleep-good border-sleep-good/30" },
  moderate: { label: "Moderate", className: "bg-sleep-fair/15 text-sleep-fair border-sleep-fair/30" },
  high: { label: "High", className: "bg-sleep-poor/15 text-sleep-poor border-sleep-poor/30" },
};

const priorityDot = {
  high: "bg-sleep-poor",
  medium: "bg-sleep-fair",
  low: "bg-sleep-good",
};

const balanceConfig = {
  balance: { label: "vs. goal (hours)", color: "hsl(var(--primary))" },
};

const SleepDebtSection = () => {
  const [need, setNeed] = useState(8);
  const [windowSize, setWindowSize] = useState("7");

  const nights = useMemo(() => allNights.slice(-Number(windowSize)), [windowSize]);
  const debt = useMemo(() => calculateSleepDebt(nights, need), [nights, need]);
  const avgWake = nights.reduce((s, n) => s + n.wakeTime, 0) / nights.length;
  const plan = paybackPlan(debt.debt, need, avgWake);
  const recs = sleepRecommendations({ nights, needHours: need, debt, plan, formatTime });
  const level = levelStyles[debt.level];

  return (
    <section className="mt-8 space-y-4" aria-labelledby="sleep-debt-heading">
      <div>
        <h2 id="sleep-debt-heading" className="font-serif font-bold text-foreground text-xl">
          Sleep Debt &amp; Recommendations
        </h2>
        <p className="text-sm text-muted-foreground mt-1">
          Sleep debt is the sleep you missed compared with what your body needs. Extra sleep on other nights pays it back.
        </p>
      </div>

      <Card>
        <CardHeader className="pb-3">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
            <div className="space-y-1">
              <CardTitle className="text-base flex items-center gap-2">
                <BatteryLow className="h-4 w-4 text-primary" /> Your sleep debt
              </CardTitle>
              <CardDescription>Based on your last {windowSize} nights</CardDescription>
            </div>
            <ToggleGroup
              type="single"
              size="sm"
              variant="outline"
              value={windowSize}
              onValueChange={(v) => v && setWindowSize(v)}
              aria-label="How many nights to count"
            >
              <ToggleGroupItem value="7" className="text-xs px-3">7 nights</ToggleGroupItem>
              <ToggleGroupItem value="14" className="text-xs px-3">14 nights</ToggleGroupItem>
            </ToggleGroup>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="rounded-lg border p-4 flex flex-col items-center justify-center gap-1.5 text-center">
              <span className="text-xs text-muted-foreground">Total sleep debt</span>
              <span className="text-3xl font-bold text-foreground tabular-nums" data-testid="sleep-debt-total">
                {debt.debt === 0 ? "0h" : formatDuration(debt.debt)}
              </span>
              <Badge variant="outline" className={cn("text-[10px]", level.className)}>{level.label}</Badge>
            </div>
            <div className="rounded-lg border p-4 flex flex-col items-center justify-center gap-1 text-center">
              <span className="text-xs text-muted-foreground">Nights under goal</span>
              <span className="text-3xl font-bold text-foreground tabular-nums">
                {debt.nightsShort}
                <span className="text-base font-medium text-muted-foreground">/{nights.length}</span>
              </span>
              <span className="text-xs text-muted-foreground">avg {formatDuration(debt.avgHours)} a night</span>
            </div>
            <div className="rounded-lg border p-4 space-y-3">
              <div className="flex items-center justify-between">
                <label htmlFor="sleep-need" className="text-xs text-muted-foreground">Your sleep goal</label>
                <span className="text-sm font-semibold text-foreground tabular-nums">{formatDuration(need)}</span>
              </div>
              <Slider
                id="sleep-need"
                min={6}
                max={10}
                step={0.25}
                value={[need]}
                onValueChange={([v]) => setNeed(v)}
                aria-label="Sleep goal in hours"
              />
              <p className="text-[11px] text-muted-foreground leading-snug">
                Most adults need 7 to 9 hours; teens need 8 to 10.
              </p>
            </div>
          </div>

          <div>
            <p className="text-xs text-muted-foreground mb-2">
              Each night compared with your {formatDuration(need)} goal: <span className="text-sleep-excellent font-medium">above</span> pays
              debt back, <span className="text-sleep-poor font-medium">below</span> adds to it.
            </p>
            <ChartContainer config={balanceConfig} className="h-[220px] w-full">
              <BarChart data={debt.nightly} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                <XAxis dataKey="date" tick={{ fontSize: 11 }} className="fill-muted-foreground" />
                <YAxis tick={{ fontSize: 11 }} className="fill-muted-foreground" tickFormatter={(v) => `${v > 0 ? "+" : ""}${v}h`} />
                <ReferenceLine y={0} className="stroke-muted-foreground" />
                <ChartTooltip
                  content={
                    <ChartTooltipContent
                      formatter={(value) => {
                        const v = value as number;
                        return `${v >= 0 ? "+" : "−"}${formatDuration(v)} ${v >= 0 ? "over" : "under"} goal`;
                      }}
                    />
                  }
                />
                <Bar dataKey="balance" radius={[3, 3, 3, 3]}>
                  {debt.nightly.map((n) => (
                    <Cell key={n.date} fill={n.balance >= 0 ? "hsl(var(--sleep-excellent))" : "hsl(var(--sleep-poor))"} />
                  ))}
                </Bar>
              </BarChart>
            </ChartContainer>
          </div>

          {debt.debt > 0 && (
            <div className="rounded-lg bg-primary/5 border border-primary/20 p-4 grid grid-cols-1 sm:grid-cols-3 gap-3 text-center">
              <div>
                <p className="text-xs text-muted-foreground">Payback bedtime</p>
                <p className="text-lg font-semibold text-foreground">{formatTime(plan.bedtime)}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Extra sleep a night</p>
                <p className="text-lg font-semibold text-foreground">+{formatDuration(plan.extraPerNight)}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Debt-free in</p>
                <p className="text-lg font-semibold text-foreground">
                  {plan.nights} night{plan.nights === 1 ? "" : "s"}
                </p>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base flex items-center gap-2">
            <Lightbulb className="h-4 w-4 text-primary" /> Recommendations for you
          </CardTitle>
          <CardDescription>Based on your bedtimes, sleep length and sleep stages</CardDescription>
        </CardHeader>
        <CardContent>
          <ul className="divide-y">
            {recs.map((r) => (
              <li key={r.id} className="flex gap-3 py-3 first:pt-1">
                <span className="text-xl leading-none mt-0.5" aria-hidden>{r.emoji}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground flex items-center gap-2">
                    <span className={cn("h-1.5 w-1.5 rounded-full shrink-0", priorityDot[r.priority])} aria-hidden />
                    {r.title}
                  </p>
                  <p className="text-sm text-muted-foreground mt-0.5">{r.detail}</p>
                </div>
              </li>
            ))}
          </ul>
          <p className="text-[11px] text-muted-foreground mt-3">
            These are general wellness tips, not medical advice. If you're always tired even after enough sleep, talk to a doctor.
          </p>
        </CardContent>
      </Card>
    </section>
  );
};

export default SleepDebtSection;
