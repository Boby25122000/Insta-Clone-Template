import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { storage } from "../lib/storage";
import {
  FaHeart,
  FaRegHeart,
  FaRegComment,
  FaShare,
  FaBookmark,
  FaRegBookmark,
  FaTrash,
  FaRedo,
} from "react-icons/fa";

function formatDate(timestamp) {
  const date = new Date(timestamp);
  return date.toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function PostCard({ post, refreshPosts }) {
  const { user } = useAuth();
  const [showComments, setShowComments] = useState(false);
  const [commentText, setCommentText] = useState("");

  // DELETE (show for every post)
  const handleDelete = () => {
    if (!window.confirm("Are you sure you want to delete this post?")) return;
    const posts = storage.getPosts().filter((p) => p.id !== post.id);
    storage.setPosts(posts);
    refreshPosts?.();
  };

  // LIKE
  const handleLike = () => {
    storage.toggleLike(post.id, user.id);
    refreshPosts?.();
  };

  // SAVE
  const handleSave = () => {
    storage.toggleSave(post.id, user.id);
    refreshPosts?.();
  };

  // Repost
  const handleRepost = () => {
    storage.repost(post.id, user.id); // create new post
    refreshPosts?.(); // refresh feed so new post appears
  };

  // SHARE
  const handleShare = () => {
    const url = `${window.location.origin}/post/${post.id}`;
    navigator.clipboard.writeText(url);
    alert("Post URL copied to clipboard: " + url);
  };

  // COMMENT
  const handleAddComment = () => {
    if (!commentText) return;
    storage.addComment(post.id, user.id, commentText);
    setCommentText("");
    refreshPosts?.();
  };

  return (
    <div className="bg-white rounded-xl shadow p-3 space-y-2">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-full bg-gray-300 flex items-center justify-center text-white">
            {post.authorId[0]?.toUpperCase()}
          </div>
          <span className="font-medium">{post.authorId}</span>
        </div>

        {/* DELETE button for every post */}
        <button
          onClick={handleDelete}
          className="text-red-500 hover:text-red-700"
        >
          <FaTrash className="w-5 h-5" />
        </button>
      </div>

      {/* Media */}
      {post.mediaType === "image" && (
        <img
          src={post.mediaSrc}
          alt=""
          className="w-full object-cover rounded-lg"
        />
      )}
      {post.mediaType === "video" && (
        <video controls className="w-full rounded-lg">
          <source src={post.mediaSrc} />
        </video>
      )}

      {/* Caption */}
      {post.caption && <p className="text-sm">{post.caption}</p>}

      {/* Post date/time */}
      <p className="text-xs text-gray-400">{formatDate(post.createdAt)}</p>

      {/* Actions */}
      <div className="flex items-center gap-4 mt-2">
        {/* Like */}
        <button onClick={handleLike} className="flex items-center gap-1">
          {post.likes.includes(user?.id) ? (
            <FaHeart className="text-red-500" />
          ) : (
            <FaRegHeart className="text-gray-700" />
          )}
          <span className="text-sm">{post.likes.length}</span>
        </button>

        {/* Comment */}
        <button
          onClick={() => setShowComments(!showComments)}
          className="flex items-center gap-1"
        >
          <FaRegComment className="text-gray-700" />
          <span className="text-sm">{post.comments.length}</span>
        </button>

        {/* Repost */}
        <button onClick={handleRepost} className="flex items-center gap-1">
          <FaRedo className="text-gray-700" />
        </button>

        {/* Share */}
        <button
          onClick={handleShare}
          className="flex items-center gap-1 ml-auto"
        >
          <FaShare className="text-gray-700" />
        </button>

        {/* Save */}
        <button onClick={handleSave} className="flex items-center gap-1">
          {post.saved?.includes(user?.id) ? (
            <FaBookmark className="text-black" />
          ) : (
            <FaRegBookmark className="text-gray-700" />
          )}
        </button>
      </div>

      {/* Comment Section */}
      {showComments && (
        <div className="mt-2 border-t pt-2 space-y-2">
          {post.comments.map((c) => (
            <div key={c.id} className="text-sm">
              <span className="font-semibold">{c.authorId}: </span>
              {c.text}
            </div>
          ))}

          <div className="flex gap-2 mt-1">
            <input
              type="text"
              placeholder="Add a comment..."
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              className="flex-1 border rounded-xl px-2 py-1 text-sm"
            />
            <button
              onClick={handleAddComment}
              className="bg-blue-500 text-white px-3 py-1 rounded-xl text-sm"
            >
              Post
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
