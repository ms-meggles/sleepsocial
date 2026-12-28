import { useState } from "react";
import { MessageCircle, Moon, Clock, BedDouble, Sunrise } from "lucide-react";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import SleepScoreRing from "./SleepScoreRing";
import type { SleepPost } from "@/lib/mockData";

type PostComment = SleepPost["comments"][number];

/** How many comments show under a post before "View all" is clicked. */
const PREVIEW_COUNT = 2;

const CommentRow = ({ comment }: { comment: PostComment }) =>
<div className="flex gap-2 text-xs">
    <span className="font-semibold text-foreground text-sm">{comment.user}</span>
    <span className="text-foreground/80 flex-1 text-sm">{comment.text}</span>
    <span className="text-muted-foreground shrink-0">{comment.time}</span>
  </div>;

const SleepPostCard = ({ post }: {post: SleepPost;}) => {
  const [reactions, setReactions] = useState(post.reactions);
  const [showComments, setShowComments] = useState(false);
  const [newComment, setNewComment] = useState("");
  const [comments, setComments] = useState(post.comments);

  const toggleReaction = (idx: number) => {
    setReactions((prev) =>
    prev.map((r, i) =>
    i === idx ?
    { ...r, reacted: !r.reacted, count: r.reacted ? r.count - 1 : r.count + 1 } :
    r
    )
    );
  };

  const addComment = () => {
    if (!newComment.trim()) return;
    setComments((prev) => [...prev, { user: "You", text: newComment, time: "now" }]);
    setNewComment("");
  };

  return (
    <div className="rounded-lg border bg-card p-5 animate-fade-in">
      {/* Header */}
      <div className="flex items-start gap-3 mb-4">
        <Avatar className="h-10 w-10">
          <AvatarImage src={post.user.avatar} />
          <AvatarFallback>{post.user.name[0]}</AvatarFallback>
        </Avatar>
        <div className="flex-1 min-w-0">
          <p className="font-semibold text-foreground text-base">{post.user.name}</p>
          <p className="text-xs text-muted-foreground">{post.date}</p>
        </div>
        <SleepScoreRing score={post.score} size={52} />
      </div>

      {/* Note */}
      {post.note &&
      <p className="mb-4 text-foreground/90 text-base">{post.note}</p>
      }

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
        {[
        { icon: Clock, label: "Duration", value: post.duration },
        { icon: Moon, label: "Deep Sleep", value: post.deepSleep },
        { icon: BedDouble, label: "Bedtime", value: post.bedtime },
        { icon: Sunrise, label: "Wake", value: post.wakeTime }].
        map(({ icon: Icon, label, value }) =>
        <div key={label} className="rounded-md bg-secondary/60 p-2.5 text-center">
            <Icon className="h-3.5 w-3.5 mx-auto mb-1 text-muted-foreground" />
            <p className="text-xs text-muted-foreground">{label}</p>
            <p className="text-sm font-semibold text-foreground">{value}</p>
          </div>
        )}
      </div>

      {/* Reactions */}
      <div className="flex items-center gap-2 flex-wrap">
        {reactions.map((r, i) =>
        <button
          key={i}
          onClick={() => toggleReaction(i)}
          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium transition-colors ${
          r.reacted ?
          "bg-primary/10 text-primary border border-primary/30" :
          "bg-secondary text-muted-foreground hover:bg-secondary/80"}`
          }>
          
            {r.emoji} {r.count}
          </button>
        )}
        <Button
          variant="ghost"
          size="sm"
          className="text-muted-foreground text-xs gap-1 ml-auto"
          onClick={() => setShowComments(!showComments)}>
          
          <MessageCircle className="h-3.5 w-3.5" />
          {comments.length}
        </Button>
      </div>

      {/* Comment preview: the first few comments, until the full thread is opened */}
      {!showComments && comments.length > 0 &&
      <div className="mt-3 pt-3 border-t space-y-2">
          {comments.slice(0, PREVIEW_COUNT).map((c, i) => <CommentRow key={i} comment={c} />)}
          {comments.length > PREVIEW_COUNT &&
        <button
          type="button"
          onClick={() => setShowComments(true)}
          className="text-xs font-medium text-muted-foreground hover:text-foreground">
              View all {comments.length} comments
            </button>
        }
        </div>
      }

      {/* Full comments thread */}
      {showComments &&
      <div className="mt-3 pt-3 border-t space-y-2">
          {comments.map((c, i) => <CommentRow key={i} comment={c} />)}
          <div className="flex gap-2 mt-2">
            <Input
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addComment()}
            placeholder="Add a comment..."
            className="text-xs h-8" />
          
            <Button size="sm" className="h-8 text-xs" onClick={addComment}>
              Post
            </Button>
          </div>
        </div>
      }
    </div>);

};

export default SleepPostCard;