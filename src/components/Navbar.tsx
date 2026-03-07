import { Moon, Search, Bell, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { currentUser } from "@/lib/mockData";

const Navbar = () => (
  <header className="sticky top-0 z-50 border-b bg-card/80 backdrop-blur-md">
    <div className="container flex h-14 items-center justify-between gap-4">
      <div className="flex items-center gap-2">
        <Moon className="h-6 w-6 text-primary" />
        <span className="text-lg font-bold font-serif tracking-tight text-foreground">
          Sleep Social
        </span>
      </div>

      <nav className="hidden md:flex items-center gap-1 text-sm font-medium">
        {["Dashboard", "Friends", "Trends", "Challenges"].map((item) => (
          <Button key={item} variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
            {item}
          </Button>
        ))}
      </nav>

      <div className="flex items-center gap-2">
        <Button variant="ghost" size="icon" className="text-muted-foreground">
          <Search className="h-4 w-4" />
        </Button>
        <Button variant="ghost" size="icon" className="text-muted-foreground">
          <Bell className="h-4 w-4" />
        </Button>
        <Button size="sm" className="gap-1">
          <Plus className="h-4 w-4" /> Log Sleep
        </Button>
        <Avatar className="h-8 w-8">
          <AvatarImage src={currentUser.avatar} />
          <AvatarFallback>AC</AvatarFallback>
        </Avatar>
      </div>
    </div>
  </header>
);

export default Navbar;
