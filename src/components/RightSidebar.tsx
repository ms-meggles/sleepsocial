import { Trophy, Users } from "lucide-react";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import SleepScoreRing from "./SleepScoreRing";
import { suggestedFriends } from "@/lib/mockData";

const RightSidebar = () => (
  <aside className="space-y-5">
    {/* Challenges */}
    <div className="rounded-lg border bg-card p-5">
      <div className="flex items-center gap-2 mb-3">
        <Trophy className="h-4 w-4 text-primary" />
        <h3 className="font-serif font-bold text-sm text-foreground">Challenges</h3>
      </div>
      <p className="text-xs text-muted-foreground mb-3">
        Join a sleep challenge to stay consistent and compete with friends.
      </p>
      <Button asChild variant="outline" size="sm" className="w-full text-xs text-primary border-primary/30 hover:bg-primary/5">
        <Link to="/challenges">View All Challenges</Link>
      </Button>
    </div>

    {/* Suggested Friends */}
    <div className="rounded-lg border bg-card p-5">
      <div className="flex items-center gap-2 mb-3">
        <Users className="h-4 w-4 text-primary" />
        <h3 className="font-serif font-bold text-sm text-foreground">Suggested Friends</h3>
      </div>
      <div className="space-y-3">
        {suggestedFriends.map((f) => (
          <div key={f.handle} className="flex items-center gap-2.5">
            <Avatar className="h-9 w-9">
              <AvatarImage src={f.avatar} />
              <AvatarFallback>{f.name[0]}</AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold text-foreground truncate">{f.name}</p>
              <p className="text-[10px] text-muted-foreground">{f.location}</p>
            </div>
            <SleepScoreRing score={f.lastScore} size={32} />
          </div>
        ))}
      </div>
      <Button variant="ghost" size="sm" className="w-full mt-3 text-xs text-primary">
        Find Friends
      </Button>
    </div>
  </aside>
);

export default RightSidebar;
