"use client";

import { useState } from "react";
import { Comment } from "@/data/articles";
import { ArrowUp, ArrowDown, MessageSquare, ChevronDown, ChevronRight } from "lucide-react";

interface CommentsSectionProps {
  initialComments: Comment[];
  articleId: string;
}

export default function CommentsSection({ initialComments, articleId }: CommentsSectionProps) {
  const [comments, setComments] = useState<Comment[]>(initialComments);
  const [newCommentText, setNewCommentText] = useState("");
  const [newCommentName, setNewCommentName] = useState("");
  const [sortBy, setSortBy] = useState<"top" | "new">("top");
  const [replyTargetId, setReplyTargetId] = useState<string | null>(null);
  const [replyText, setReplyText] = useState("");
  const [replyName, setReplyName] = useState("");
  const [collapsedComments, setCollapsedComments] = useState<Record<string, boolean>>({});

  // Flatten comments count helper
  const countTotalComments = (list: Comment[]): number => {
    let count = 0;
    list.forEach((c) => {
      count += 1;
      if (c.replies) count += countTotalComments(c.replies);
    });
    return count;
  };

  const totalComments = countTotalComments(comments);

  // Sorting
  const getSortedComments = () => {
    const listCopy = [...comments];
    if (sortBy === "top") {
      return listCopy.sort((a, b) => b.upvotes - a.upvotes);
    } else {
      // simulate sorted by ID/creation
      return listCopy.sort((a, b) => b.id.localeCompare(a.id));
    }
  };

  // Upvote/Downvote recursive helper
  const handleVote = (commentId: string, amount: number) => {
    const updateVotes = (list: Comment[]): Comment[] => {
      return list.map((c) => {
        if (c.id === commentId) {
          return { ...c, upvotes: c.upvotes + amount };
        }
        if (c.replies) {
          return { ...c, replies: updateVotes(c.replies) };
        }
        return c;
      });
    };
    setComments(updateVotes(comments));
  };

  // Post top-level comment
  const handlePostComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCommentText.trim()) return;

    const newComment: Comment = {
      id: `${articleId}-new-${Date.now()}`,
      authorName: newCommentName.trim() || "Speedy_Driver",
      avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&h=100&q=80",
      content: newCommentText,
      createdAt: "Just now",
      upvotes: 1,
      replies: []
    };

    setComments([newComment, ...comments]);
    setNewCommentText("");
    setNewCommentName("");
  };

  // Post reply recursive helper
  const handlePostReply = (e: React.FormEvent, parentId: string) => {
    e.preventDefault();
    if (!replyText.trim()) return;

    const newReply: Comment = {
      id: `${articleId}-reply-${Date.now()}`,
      authorName: replyName.trim() || "Curb_Weight",
      avatar: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=100&h=100&q=80",
      content: replyText,
      createdAt: "Just now",
      upvotes: 1,
      replies: []
    };

    const addReply = (list: Comment[]): Comment[] => {
      return list.map((c) => {
        if (c.id === parentId) {
          return { ...c, replies: [...(c.replies || []), newReply] };
        }
        if (c.replies) {
          return { ...c, replies: addReply(c.replies) };
        }
        return c;
      });
    };

    setComments(addReply(comments));
    setReplyText("");
    setReplyName("");
    setReplyTargetId(null);
  };

  const toggleCollapse = (id: string) => {
    setCollapsedComments((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  // Reddit Comment Component
  const CommentNode = ({ comment, depth = 0 }: { comment: Comment; depth: number }) => {
    const isCollapsed = collapsedComments[comment.id];
    const hasReplies = comment.replies && comment.replies.length > 0;

    return (
      <div className="flex flex-col mt-4">
        {/* Header containing name, date, and minimize toggle */}
        <div className="flex items-center gap-2">
          <button 
            onClick={() => toggleCollapse(comment.id)} 
            className="text-black/30 hover:text-[#C8102E] transition-colors p-0.5 rounded"
          >
            {isCollapsed ? <ChevronRight size={14} /> : <ChevronDown size={14} />}
          </button>
          
          <img
            src={comment.avatar}
            alt={comment.authorName}
            className="w-6 h-6 rounded-full object-cover border border-black/10"
          />

          <span className="font-mono font-bold text-[12px] text-[#1A1A1A] hover:underline cursor-pointer">
            {comment.authorName}
          </span>

          {depth === 0 && (
            <span className="bg-black/5 text-[9px] font-mono px-1.5 py-0.5 rounded text-black/50 uppercase tracking-widest font-bold">
              Enthusiast
            </span>
          )}

          <span className="text-[11px] text-black/40 font-mono">
            {comment.createdAt}
          </span>
        </div>

        {/* Comment Body & Replies container */}
        {!isCollapsed && (
          <div className="pl-6 border-l-2 border-black/5 hover:border-[#C8102E]/20 transition-colors ml-2 mt-1.5">
            <p className="font-body text-[14px] text-[#2C2C2C] leading-relaxed pr-2">
              {comment.content}
            </p>

            {/* Voting and Actions */}
            <div className="flex items-center gap-4 mt-2">
              <div className="flex items-center gap-1 bg-black/5 rounded px-2 py-0.5">
                <button
                  onClick={() => handleVote(comment.id, 1)}
                  className="text-black/50 hover:text-[#C8102E] transition-colors"
                >
                  <ArrowUp size={13} />
                </button>
                <span className="text-[12px] font-mono font-bold text-black/80 min-w-[14px] text-center">
                  {comment.upvotes}
                </span>
                <button
                  onClick={() => handleVote(comment.id, -1)}
                  className="text-black/50 hover:text-blue-600 transition-colors"
                >
                  <ArrowDown size={13} />
                </button>
              </div>

              <button
                onClick={() => setReplyTargetId(replyTargetId === comment.id ? null : comment.id)}
                className="flex items-center gap-1.5 text-black/40 hover:text-black text-[12px] font-bold uppercase tracking-wider font-mono transition-colors"
              >
                <MessageSquare size={12} /> Reply
              </button>
            </div>

            {/* Reply Input Form */}
            {replyTargetId === comment.id && (
              <form
                onSubmit={(e) => handlePostReply(e, comment.id)}
                className="mt-3 max-w-[500px] border border-black/10 p-3.5 rounded-lg bg-gray-50 flex flex-col gap-2.5"
              >
                <input
                  type="text"
                  placeholder="Your Name (Optional)"
                  value={replyName}
                  onChange={(e) => setReplyName(e.target.value)}
                  className="font-mono text-[11px] p-2 border border-black/10 rounded outline-none focus:border-[#C8102E]"
                />
                <textarea
                  placeholder="Write your threaded reply..."
                  rows={2}
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  className="font-body text-[13px] p-2 border border-black/10 rounded outline-none focus:border-[#C8102E] resize-none"
                  required
                />
                <div className="flex justify-end gap-2 text-[11px] font-mono">
                  <button
                    type="button"
                    onClick={() => setReplyTargetId(null)}
                    className="px-3 py-1.5 border border-black/10 rounded hover:bg-black/5"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-3 py-1.5 bg-black text-white rounded hover:bg-[#C8102E] transition-colors font-bold uppercase tracking-wider"
                  >
                    Submit Reply
                  </button>
                </div>
              </form>
            )}

            {/* Recursive Replies */}
            {hasReplies && (
              <div className="flex flex-col gap-1 mt-2">
                {comment.replies!.map((reply) => (
                  <CommentNode key={reply.id} comment={reply} depth={depth + 1} />
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="max-w-[720px] mx-auto border-t border-[#EBEBEB] pt-10 mt-10 px-4 sm:px-0">
      <div className="flex items-center justify-between border-b border-[#EBEBEB] pb-4 mb-6">
        <h3 className="font-display text-xl uppercase tracking-tight text-[#1A1A1A]">
          Discussion ({totalComments})
        </h3>

        {/* Sorting selection like Reddit */}
        <div className="flex items-center gap-2 text-[11px] font-mono text-black/50">
          <span>Sort By:</span>
          <button
            onClick={() => setSortBy("top")}
            className={`font-bold uppercase tracking-wider pb-0.5 border-b-2 transition-colors ${
              sortBy === "top" ? "text-[#C8102E] border-[#C8102E]" : "border-transparent hover:text-[#1A1A1A]"
            }`}
          >
            Top
          </button>
          <span className="text-black/20">|</span>
          <button
            onClick={() => setSortBy("new")}
            className={`font-bold uppercase tracking-wider pb-0.5 border-b-2 transition-colors ${
              sortBy === "new" ? "text-[#C8102E] border-[#C8102E]" : "border-transparent hover:text-[#1A1A1A]"
            }`}
          >
            New
          </button>
        </div>
      </div>

      {/* Main Comment Box */}
      <form onSubmit={handlePostComment} className="flex flex-col gap-3 mb-8 border border-black/10 p-4 rounded-xl">
        <div className="flex items-center gap-3">
          <input
            type="text"
            placeholder="Your Alias (e.g. Boosted_V8)"
            value={newCommentName}
            onChange={(e) => setNewCommentName(e.target.value)}
            className="w-full sm:w-1/2 font-mono text-[12px] px-3.5 py-2 border border-black/10 rounded-lg outline-none focus:border-[#C8102E] bg-[#F8F8F8]"
          />
        </div>
        <textarea
          rows={3}
          placeholder="What are your thoughts on this car's design and mechanical setup?"
          value={newCommentText}
          onChange={(e) => setNewCommentText(e.target.value)}
          className="w-full font-body text-[14px] p-3 border border-black/10 rounded-lg outline-none focus:border-[#C8102E] resize-none"
          required
        />
        <div className="flex justify-end">
          <button
            type="submit"
            className="px-6 py-2.5 bg-black text-white hover:bg-[#C8102E] font-body text-[12px] font-bold uppercase tracking-wider rounded-lg transition-colors"
          >
            Post Comment
          </button>
        </div>
      </form>

      {/* Comment List */}
      <div className="flex flex-col gap-4">
        {getSortedComments().map((comment) => (
          <CommentNode key={comment.id} comment={comment} depth={0} />
        ))}
      </div>
    </div>
  );
}
