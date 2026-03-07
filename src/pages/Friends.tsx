import Navbar from "@/components/Navbar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  friendsSleepData,
  rankings,
  RankingCategory,
  FriendSleepData,
} from "@/lib/friendsData";

const medalColors = [
  "bg-yellow-400/20 text-yellow-600 border-yellow-400/40",
  "bg-gray-300/20 text-gray-500 border-gray-400/40",
  "bg-amber-600/20 text-amber-700 border-amber-600/40",
];

const RankingRow = ({
  person,
  rank,
  value,
  isCurrentUser,
}: {
  person: FriendSleepData;
  rank: number;
  value: string;
  isCurrentUser: boolean;
}) => (
  <div
    className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${
      isCurrentUser ? "bg-primary/5 ring-1 ring-primary/20" : "hover:bg-muted/50"
    }`}
  >
    <span
      className={`w-7 h-7 flex items-center justify-center rounded-full text-xs font-bold shrink-0 ${
        rank <= 3 ? medalColors[rank - 1] + " border" : "text-muted-foreground"
      }`}
    >
      {rank <= 3 ? ["🥇", "🥈", "🥉"][rank - 1] : rank}
    </span>
    <Avatar className="h-8 w-8 shrink-0">
      <AvatarImage src={person.avatar} />
      <AvatarFallback>{person.name[0]}</AvatarFallback>
    </Avatar>
    <div className="flex-1 min-w-0">
      <p className="text-sm font-medium text-foreground truncate">
        {person.name}
        {isCurrentUser && (
          <span className="text-xs text-muted-foreground ml-1">(you)</span>
        )}
      </p>
    </div>
    <span className="text-sm font-semibold text-foreground tabular-nums">{value}</span>
  </div>
);

const RankingCard = ({ category }: { category: RankingCategory }) => {
  const config = rankings[category];
  const sorted = [...friendsSleepData].sort(config.sort);

  return (
    <Card>
      <CardHeader className="pb-2 pt-4 px-4">
        <CardTitle className="text-sm font-semibold flex items-center gap-2">
          <span className="text-lg">{config.emoji}</span>
          {config.label}
        </CardTitle>
        <p className="text-xs text-muted-foreground">{config.description}</p>
      </CardHeader>
      <CardContent className="px-2 pb-3 space-y-0.5">
        {sorted.map((person, i) => (
          <RankingRow
            key={person.handle}
            person={person}
            rank={i + 1}
            value={config.format(person)}
            isCurrentUser={person.handle === "alexsleeps"}
          />
        ))}
      </CardContent>
    </Card>
  );
};

const categories: RankingCategory[] = [
  "earliestBedtime",
  "latestBedtime",
  "longestSleep",
  "shortestSleep",
  "earliestWake",
  "latestWake",
  "mostDeepSleep",
];

const Friends = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <div className="container py-6 max-w-4xl">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-serif font-bold text-foreground text-2xl">
            Friend Rankings
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Today's leaderboards — March 7, 2026
          </p>
        </div>
        <Badge variant="secondary" className="text-xs">
          {friendsSleepData.length} friends
        </Badge>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {categories.map((cat) => (
          <RankingCard key={cat} category={cat} />
        ))}
      </div>
    </div>
  </div>
);

export default Friends;
