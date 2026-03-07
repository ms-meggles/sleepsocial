import { Moon, Search, Bell, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { currentUser } from "@/lib/mockData";
import { Link, useLocation } from "react-router-dom";

const navItems = [
  { label: "Dashboard", path: "/" },
  { label: "Friends", path: "/friends" },
  { label: "Trends", path: "/trends" },
  { label: "Challenges", path: "/challenges" },
];

const Navbar = () => {
  const location = useLocation();
  return (
  <header className="sticky top-0 z-50 border-b bg-card/80 backdrop-blur-md">
    <div className="container flex h-14 items-center justify-between gap-4">
      <Link to="/" className="flex items-center gap-2">
        <Moon className="h-6 w-6 text-primary" />
        <span className="font-bold font-serif tracking-tight text-foreground text-xl">
          Sleep Social
        </span>
      </Link>

      <nav className="hidden md:flex items-center gap-1 text-sm font-medium">
        {navItems.map((item) =>
      <Button key={item.label} variant="ghost" size="sm" asChild
        className={location.pathname === item.path ? "text-foreground bg-muted" : "text-muted-foreground hover:text-foreground"}>
            <Link to={item.path}>{item.label}</Link>
          </Button>
      )}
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
};

export default Navbar;