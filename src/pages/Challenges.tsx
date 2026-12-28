import { Link } from "react-router-dom";
import { Check, Lock, LogIn, Trophy, Users } from "lucide-react";
import { toast } from "sonner";
import Navbar from "@/components/Navbar";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useAuth } from "@/contexts/AuthContext";
import { useChallengeProgress } from "@/hooks/use-challenges";
import {
  challenges,
  checkIn,
  checkedInToday,
  join,
  leave,
  type Challenge,
  type ChallengeProgress,
} from "@/lib/challenges";
import { cn } from "@/lib/utils";

const difficultyStyles: Record<Challenge["difficulty"], string> = {
  Easy: "bg-sleep-excellent/15 text-sleep-excellent border-sleep-excellent/30",
  Medium: "bg-sleep-fair/15 text-sleep-fair border-sleep-fair/30",
  Hard: "bg-sleep-poor/15 text-sleep-poor border-sleep-poor/30",
};

interface ChallengeCardProps {
  challenge: Challenge;
  progress?: ChallengeProgress;
  signedIn: boolean;
  onJoin: () => void;
  onLeave: () => void;
  onCheckIn: () => void;
}

const ChallengeCard = ({ challenge, progress, signedIn, onJoin, onLeave, onCheckIn }: ChallengeCardProps) => {
  const joined = Boolean(progress);
  const done = Boolean(progress?.completedAt);
  const count = progress?.checkIns.length ?? 0;
  const doneToday = checkedInToday(progress);

  return (
    <Card className={cn("flex flex-col", joined && !done && "ring-1 ring-primary/30", done && "ring-1 ring-sleep-excellent/40")}>
      <CardHeader className="pb-2 pt-4 px-4 space-y-1.5">
        <div className="flex items-start justify-between gap-2">
          <CardTitle className="text-base font-semibold flex items-center gap-2">
            <span className="text-2xl" aria-hidden>{challenge.emoji}</span>
            {challenge.title}
          </CardTitle>
          <Badge variant="outline" className={cn("text-[10px] shrink-0", difficultyStyles[challenge.difficulty])}>
            {challenge.difficulty}
          </Badge>
        </div>
        <p className="text-sm text-muted-foreground">{challenge.description}</p>
      </CardHeader>

      <CardContent className="px-4 pb-3 space-y-3 flex-1">
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>
            Badge: <span className="font-medium text-foreground">{challenge.badge}</span>
          </span>
          <span className="flex items-center gap-1.5">
            <div className="flex -space-x-2">
              {challenge.friendsJoined.map((src) => (
                <Avatar key={src} className="h-5 w-5 ring-2 ring-card">
                  <AvatarImage src={src} />
                  <AvatarFallback>·</AvatarFallback>
                </Avatar>
              ))}
            </div>
            <Users className="h-3 w-3" /> {challenge.participants + (joined ? 1 : 0)}
          </span>
        </div>

        {joined && (
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs">
              <span className="text-muted-foreground">{challenge.rule}</span>
              <span className="font-semibold tabular-nums text-foreground">
                {count}/{challenge.goal} nights
              </span>
            </div>
            <Progress value={(count / challenge.goal) * 100} className="h-2" aria-label={`${challenge.title} progress`} />
          </div>
        )}
      </CardContent>

      <CardFooter className="px-4 pb-4 gap-2">
        {!signedIn ? (
          <Button asChild variant="outline" size="sm" className="w-full">
            <Link to="/signin">
              <LogIn className="mr-1.5 h-3.5 w-3.5" /> Sign in to join
            </Link>
          </Button>
        ) : done ? (
          <div className="w-full flex items-center justify-center gap-1.5 text-sm font-medium text-sleep-excellent">
            <Trophy className="h-4 w-4" /> Completed! Badge earned
          </div>
        ) : joined ? (
          <>
            <Button size="sm" className="flex-1" onClick={onCheckIn} disabled={doneToday}>
              <Check className="mr-1.5 h-3.5 w-3.5" />
              {doneToday ? "Checked in today" : "I did it last night"}
            </Button>
            <Button size="sm" variant="ghost" className="text-muted-foreground" onClick={onLeave}>
              Leave
            </Button>
          </>
        ) : (
          <Button size="sm" variant="outline" className="w-full text-primary border-primary/30 hover:bg-primary/5" onClick={onJoin}>
            Join challenge
          </Button>
        )}
      </CardFooter>
    </Card>
  );
};

const BadgeShelf = ({ earned }: { earned: Set<string> }) => (
  <Card className="mb-6">
    <CardHeader className="pb-2 pt-4 px-4">
      <CardTitle className="text-sm font-semibold flex items-center gap-2">
        <Trophy className="h-4 w-4 text-primary" /> Your badges
        <span className="text-xs font-normal text-muted-foreground">
          {earned.size} of {challenges.length} earned
        </span>
      </CardTitle>
    </CardHeader>
    <CardContent className="px-4 pb-4">
      <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
        {challenges.map((c) => {
          const has = earned.has(c.id);
          return (
            <div
              key={c.id}
              className="flex flex-col items-center gap-1.5 text-center"
              title={has ? `${c.badge}: earned` : `${c.badge}: complete "${c.title}" to earn it`}
            >
              <div
                className={cn(
                  "relative h-14 w-14 rounded-full flex items-center justify-center text-2xl border-2",
                  has
                    ? "bg-gradient-to-br from-primary/15 to-accent/25 border-primary/50 shadow-sm"
                    : "bg-muted border-dashed border-muted-foreground/30 grayscale opacity-50",
                )}
              >
                <span aria-hidden>{c.emoji}</span>
                {!has && <Lock className="absolute -bottom-1 -right-1 h-4 w-4 rounded-full bg-card p-0.5 text-muted-foreground" />}
              </div>
              <span className={cn("text-[11px] leading-tight", has ? "font-medium text-foreground" : "text-muted-foreground")}>
                {c.badge}
              </span>
            </div>
          );
        })}
      </div>
    </CardContent>
  </Card>
);

const Challenges = () => {
  const { user } = useAuth();
  const [progress, update] = useChallengeProgress(user?.uid);

  const earned = new Set(Object.entries(progress).filter(([, p]) => p.completedAt).map(([id]) => id));
  const active = challenges.filter((c) => progress[c.id] && !progress[c.id].completedAt);
  const others = challenges.filter((c) => !progress[c.id] || progress[c.id].completedAt);

  const handleCheckIn = (c: Challenge) => {
    const next = checkIn(progress, c);
    const after = next[c.id];
    if (!after || after === progress[c.id]) return;
    update(() => next);
    if (after.completedAt) {
      toast.success(`${c.emoji} Badge earned: ${c.badge}!`, { description: `You finished "${c.title}".` });
    } else {
      const left = c.goal - after.checkIns.length;
      toast(`Nice! ${left} more night${left === 1 ? "" : "s"} to go.`);
    }
  };

  const renderCard = (c: Challenge) => (
    <ChallengeCard
      key={c.id}
      challenge={c}
      progress={progress[c.id]}
      signedIn={Boolean(user)}
      onJoin={() => {
        update((prev) => join(prev, c.id));
        toast.success(`You joined "${c.title}"`, { description: "Check in each morning after a successful night." });
      }}
      onLeave={() => {
        update((prev) => leave(prev, c.id));
        toast(`You left "${c.title}".`);
      }}
      onCheckIn={() => handleCheckIn(c)}
    />
  );

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container py-6 max-w-4xl">
        <div className="mb-6">
          <h1 className="font-serif font-bold text-foreground text-2xl">Challenges</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Join a challenge, check in each morning you hit the goal, and earn a badge when you finish.
          </p>
        </div>

        {!user && (
          <Card className="mb-6 border-primary/30 bg-primary/5">
            <CardContent className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <p className="text-sm text-foreground">Create a free account to join challenges and collect badges.</p>
              <div className="flex gap-2 shrink-0">
                <Button asChild size="sm" variant="ghost">
                  <Link to="/signin">Sign in</Link>
                </Button>
                <Button asChild size="sm">
                  <Link to="/signup">Sign up</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {user && <BadgeShelf earned={earned} />}

        {active.length > 0 && (
          <section className="mb-8">
            <h2 className="font-serif font-semibold text-lg text-foreground mb-3">Your active challenges</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">{active.map(renderCard)}</div>
          </section>
        )}

        <section>
          <h2 className="font-serif font-semibold text-lg text-foreground mb-3">
            {active.length > 0 ? "More challenges" : "Browse challenges"}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">{others.map(renderCard)}</div>
        </section>
      </div>
    </div>
  );
};

export default Challenges;
