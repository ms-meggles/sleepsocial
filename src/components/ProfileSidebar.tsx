import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Flame } from "lucide-react";
import SleepScoreRing from "./SleepScoreRing";
import { currentUser } from "@/lib/mockData";

const days = ["M", "T", "W", "T", "F", "S", "S"];

const ProfileSidebar = () => (
  <aside className="space-y-5">
    {/* Profile Card */}
    <div className="rounded-lg border bg-card p-5 text-center">
      <Avatar className="h-20 w-20 mx-auto mb-3">
        <AvatarImage src={currentUser.avatar} />
        <AvatarFallback>AC</AvatarFallback>
      </Avatar>
      <h2 className="font-serif font-bold text-lg text-foreground">{currentUser.name}</h2>
      <p className="text-xs text-muted-foreground mb-3">@{currentUser.handle}</p>
      <div className="flex justify-center gap-6 text-center">
        {[
          ["Following", currentUser.following],
          ["Followers", currentUser.followers],
        ].map(([label, val]) => (
          <div key={String(label)}>
            <p className="text-sm font-bold text-foreground">{val}</p>
            <p className="text-xs text-muted-foreground">{label}</p>
          </div>
        ))}
      </div>
    </div>

    {/* Average Score */}
    <div className="rounded-lg border bg-card p-5 flex items-center gap-4">
      <SleepScoreRing score={currentUser.avgScore} size={56} />
      <div>
        <p className="text-xs text-muted-foreground">Avg Sleep Score</p>
        <p className="text-sm font-semibold text-foreground">This Week</p>
      </div>
    </div>

    {/* Streak */}
    <div className="rounded-lg border bg-card p-5">
      <div className="flex items-center gap-2 mb-3">
        <Flame className="h-4 w-4 text-sleep-fair" />
        <p className="text-sm font-semibold text-foreground">
          {currentUser.streak}-day streak
        </p>
      </div>
      <div className="grid grid-cols-7 gap-1.5">
        {days.map((d, i) => (
          <div key={i} className="text-center">
            <p className="text-[10px] text-muted-foreground mb-1">{d}</p>
            <div
              className={`h-7 w-7 mx-auto rounded-full flex items-center justify-center text-[10px] font-medium ${
                currentUser.weekScores[i] > 0
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-muted-foreground"
              }`}
            >
              {currentUser.weekScores[i] || "–"}
            </div>
          </div>
        ))}
      </div>
    </div>
  </aside>
);

export default ProfileSidebar;
