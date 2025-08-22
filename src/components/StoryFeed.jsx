import React from "react";
import Avatar from "./Avatar";
import { storage } from "../lib/storage";

export default function StoryFeed({ onSelectUser }) {
  const users = storage.getUsers();
  const posts = storage.getPosts();

  // Only users with posts
  const usersWithStories = users
    .filter((u) => posts.some((p) => p.authorId === u.id))
    .map((u) => ({ ...u, hasStory: true }));

  if (usersWithStories.length === 0) return null;

  return (
    <div className="flex gap-4 overflow-x-auto p-3 border-b bg-white shadow-sm">
      {usersWithStories.map((u) => (
        <div
          key={u.id}
          className="flex flex-col items-center min-w-[60px] cursor-pointer"
          onClick={() => onSelectUser(u.id)}
        >
          <Avatar name={u.username} size={60} hasStory={true} />
          <span className="text-xs mt-1 truncate w-16 text-center">
            {u.username}
          </span>
        </div>
      ))}
    </div>
  );
}
