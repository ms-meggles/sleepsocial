import Navbar from "@/components/Navbar";
import ProfileSidebar from "@/components/ProfileSidebar";
import SleepPostCard from "@/components/SleepPostCard";
import RightSidebar from "@/components/RightSidebar";
import { sleepPosts } from "@/lib/mockData";

const Index = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <div className="container py-6">
      <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr_280px] gap-6">
        {/* Left Sidebar */}
        <div className="hidden lg:block">
          <ProfileSidebar />
        </div>

        {/* Feed */}
        <main className="space-y-4 min-w-0">
          <div className="flex items-center justify-between">
            <h1 className="text-xl font-serif font-bold text-foreground">Feed</h1>
            <select className="text-xs border rounded-md px-2 py-1.5 bg-card text-muted-foreground">
              <option>Following</option>
              <option>Everyone</option>
            </select>
          </div>
          {sleepPosts.map((post) => (
            <SleepPostCard key={post.id} post={post} />
          ))}
        </main>

        {/* Right Sidebar */}
        <div className="hidden lg:block">
          <RightSidebar />
        </div>
      </div>
    </div>
  </div>
);

export default Index;
