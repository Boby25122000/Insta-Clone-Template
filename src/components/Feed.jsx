import React, { useEffect, useState } from "react";
import PostCard from "./PostCard";
import { storage } from "../lib/storage";

export default function Feed() {
  const [posts, setPosts] = useState([]);

  // Load posts from storage
  useEffect(() => {
    setPosts(storage.getPosts());
  }, []);

  const refreshPosts = () => setPosts([...storage.getPosts()]);

  return (
    <div className="space-y-5 max-w-xl mx-auto mt-5">
      {posts.length === 0 ? (
        <p className="text-center text-gray-500 mt-10">No posts yet</p>
      ) : (
        posts.map((post) => (
          <PostCard key={post.id} post={post} refreshPosts={refreshPosts} />
        ))
      )}
    </div>
  );
}
