import { Moon, Search, Bell, Plus, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { currentUser } from "@/lib/mockData";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "sonner";

const navItems = [
  { label: "Dashboard", path: "/" },
  { label: "Friends", path: "/friends" },
  { label: "Trends", path: "/trends" },
  { label: "Challenges", path: "/challenges" },
];

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, loading, signOut } = useAuth();
  const displayName = user?.displayName || user?.email || "";
  const initials =
    displayName
      .split(/[\s@]+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase())
      .join("") || "?";

  const handleSignOut = async () => {
    try {
      await signOut();
      toast.success("You're signed out.");
      navigate("/");
    } catch {
      toast.error("Couldn't sign out. Please try again.");
    }
  };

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
        {user ? (
          <>
            <Button size="sm" className="gap-1">
              <Plus className="h-4 w-4" /> Log Sleep
            </Button>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-ring" aria-label="Account menu">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={user.photoURL ?? currentUser.avatar} />
                    <AvatarFallback>{initials}</AvatarFallback>
                  </Avatar>
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel className="font-normal">
                  <div className="text-sm font-medium text-foreground truncate">{user.displayName || "Signed in"}</div>
                  <div className="text-xs text-muted-foreground truncate">{user.email}</div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onSelect={handleSignOut}>
                  <LogOut className="mr-2 h-4 w-4" /> Sign out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </>
        ) : (
          !loading && (
            <>
              <Button variant="ghost" size="sm" asChild>
                <Link to="/signin">Sign in</Link>
              </Button>
              <Button size="sm" asChild>
                <Link to="/signup">Sign up</Link>
              </Button>
            </>
          )
        )}
      </div>
    </div>
   </header>
  );
};

export default Navbar;