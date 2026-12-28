import Navbar from "@/components/Navbar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  XAxis,
  YAxis,
} from "recharts";
import {
  sleepScoreHistory,
  sleepDurationHistory,
  bedtimeHistory,
  sleepStages,
  formatTime,
} from "@/lib/trendData";
import { currentUser } from "@/lib/mockData";
import SleepScoreRing from "@/components/SleepScoreRing";
import SleepDebtSection from "@/components/SleepDebtSection";
import { normalizeBedtime, wrapHour } from "@/lib/sleepDebt";
import { TrendingUp, TrendingDown, Moon, Sun, Clock } from "lucide-react";

const scoreConfig = {
  score: { label: "Sleep Score", color: "hsl(var(--primary))" },
};

const durationConfig = {
  hours: { label: "Hours Slept", color: "hsl(var(--sleep-good))" },
};

const bedtimeConfig = {
  bedtime: { label: "Bedtime", color: "hsl(var(--accent))" },
  wakeTime: { label: "Wake Time", color: "hsl(var(--sleep-fair))" },
};

const stagesConfig = {
  deep: { label: "Deep Sleep", color: "hsl(var(--primary))" },
  rem: { label: "REM Sleep", color: "hsl(var(--accent))" },
  light: { label: "Light Sleep", color: "hsl(var(--sleep-good))" },
  awake: { label: "Awake", color: "hsl(var(--sleep-fair))" },
};

const avgScore = Math.round(
  sleepScoreHistory.reduce((s, d) => s + d.score, 0) / sleepScoreHistory.length
);
const avgDuration = (
  sleepDurationHistory.reduce((s, d) => s + d.hours, 0) /
  sleepDurationHistory.length
).toFixed(1);
// Count after-midnight bedtimes (e.g. 0.5 = 12:30 AM) as late, not early, before averaging.
const avgBedtime = formatTime(
  wrapHour(bedtimeHistory.reduce((s, d) => s + normalizeBedtime(d.bedtime), 0) / bedtimeHistory.length)
);

const Trends = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <div className="container py-6 max-w-4xl">
      <h1 className="font-serif font-bold text-foreground text-2xl mb-6">
        Sleep Trends
      </h1>

      {/* Summary cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <Card>
          <CardContent className="p-4 flex flex-col items-center gap-2">
            <SleepScoreRing score={avgScore} size={56} />
            <span className="text-xs text-muted-foreground">Avg Score</span>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex flex-col items-center gap-2">
            <div className="flex items-center gap-1.5">
              <Clock className="h-4 w-4 text-sleep-good" />
              <span className="text-xl font-bold text-foreground">{avgDuration}h</span>
            </div>
            <span className="text-xs text-muted-foreground">Avg Duration</span>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex flex-col items-center gap-2">
            <div className="flex items-center gap-1.5">
              <Moon className="h-4 w-4 text-accent" />
              <span className="text-xl font-bold text-foreground">{avgBedtime}</span>
            </div>
            <span className="text-xs text-muted-foreground">Avg Bedtime</span>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex flex-col items-center gap-2">
            <div className="flex items-center gap-1.5">
              <TrendingUp className="h-4 w-4 text-sleep-excellent" />
              <span className="text-xl font-bold text-foreground">{currentUser.streak}d</span>
            </div>
            <span className="text-xs text-muted-foreground">Streak</span>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="score" className="space-y-4">
        <TabsList className="w-full grid grid-cols-4">
          <TabsTrigger value="score">Score</TabsTrigger>
          <TabsTrigger value="duration">Duration</TabsTrigger>
          <TabsTrigger value="bedtime">Bed / Wake</TabsTrigger>
          <TabsTrigger value="stages">Stages</TabsTrigger>
        </TabsList>

        {/* Score Chart */}
        <TabsContent value="score">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base">Sleep Score History</CardTitle>
            </CardHeader>
            <CardContent>
              <ChartContainer config={scoreConfig} className="h-[300px] w-full">
                <AreaChart data={sleepScoreHistory} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                  <defs>
                    <linearGradient id="scoreGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
                      <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                  <XAxis dataKey="date" tick={{ fontSize: 11 }} className="fill-muted-foreground" />
                  <YAxis domain={[50, 100]} tick={{ fontSize: 11 }} className="fill-muted-foreground" />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Area type="monotone" dataKey="score" stroke="hsl(var(--primary))" fill="url(#scoreGrad)" strokeWidth={2} />
                </AreaChart>
              </ChartContainer>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Duration Chart */}
        <TabsContent value="duration">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base">Sleep Duration (hours)</CardTitle>
            </CardHeader>
            <CardContent>
              <ChartContainer config={durationConfig} className="h-[300px] w-full">
                <BarChart data={sleepDurationHistory} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                  <XAxis dataKey="date" tick={{ fontSize: 11 }} className="fill-muted-foreground" />
                  <YAxis domain={[4, 10]} tick={{ fontSize: 11 }} className="fill-muted-foreground" />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar dataKey="hours" fill="hsl(var(--sleep-good))" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ChartContainer>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Bedtime / Wake Chart */}
        <TabsContent value="bedtime">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base">Bedtime & Wake Time</CardTitle>
            </CardHeader>
            <CardContent>
              <ChartContainer config={bedtimeConfig} className="h-[300px] w-full">
                <LineChart data={bedtimeHistory} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                  <XAxis dataKey="date" tick={{ fontSize: 11 }} className="fill-muted-foreground" />
                  <YAxis
                    domain={[5, 1]}
                    reversed
                    tickFormatter={(v) => formatTime(v)}
                    tick={{ fontSize: 10 }}
                    className="fill-muted-foreground"
                  />
                  <ChartTooltip
                    content={<ChartTooltipContent labelFormatter={(label) => label} formatter={(value) => formatTime(value as number)} />}
                  />
                  <Line type="monotone" dataKey="bedtime" stroke="hsl(var(--accent))" strokeWidth={2} dot={{ r: 3 }} />
                  <Line type="monotone" dataKey="wakeTime" stroke="hsl(var(--sleep-fair))" strokeWidth={2} dot={{ r: 3 }} />
                </LineChart>
              </ChartContainer>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Sleep Stages Chart */}
        <TabsContent value="stages">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base">Sleep Stages Breakdown</CardTitle>
            </CardHeader>
            <CardContent>
              <ChartContainer config={stagesConfig} className="h-[300px] w-full">
                <BarChart data={sleepStages} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                  <XAxis dataKey="date" tick={{ fontSize: 11 }} className="fill-muted-foreground" />
                  <YAxis tick={{ fontSize: 11 }} className="fill-muted-foreground" />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar dataKey="deep" stackId="a" fill="hsl(var(--primary))" />
                  <Bar dataKey="rem" stackId="a" fill="hsl(var(--accent))" />
                  <Bar dataKey="light" stackId="a" fill="hsl(var(--sleep-good))" />
                  <Bar dataKey="awake" stackId="a" fill="hsl(var(--sleep-fair))" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ChartContainer>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <SleepDebtSection />
    </div>
  </div>
);

export default Trends;
