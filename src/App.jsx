// import React, { useState } from 'react'
// import Feed from './components/Feed'
// import PostComposer from './components/PostComposer'

// export default function App() {
//   const [posts, setPosts] = useState([])
//   const [showComposer, setShowComposer] = useState(false)

//   const handleAddPost = (post) => {
//     setPosts([post, ...posts]) // prepend new post
//   }

//   return (
//     <div className="min-h-screen bg-neutral-100">
//       {/* Header */}
//       <header className="bg-white shadow fixed top-0 w-full z-40">
//         <div className="max-w-xl mx-auto flex justify-between items-center p-3">
//           <h1 className="text-xl font-bold">InstaClone</h1>
//           <button 
//             onClick={() => setShowComposer(true)} 
//             className="bg-black text-white px-3 py-1 rounded-lg"
//           >
//             +
//           </button>
//         </div>
//       </header>

//       {/* Feed */}
//       <main className="pt-16 max-w-xl mx-auto px-2">
//         <Feed posts={posts} />
//       </main>

//       {/* Composer Modal */}
//       {showComposer && (
//         <PostComposer 
//           onPost={handleAddPost} 
//           onClose={() => setShowComposer(false)} 
//         />
//       )}
//     </div>
//   )
// }

import React, { useState } from "react";
import { AuthProvider, useAuth } from "./context/AuthContext";
import Navbar from "./components/Navbar";
import Feed from "./components/Feed";
import PostComposer from "./components/PostComposer";
import SignupLogin from "./components/SignupLogin";

function AppContent() {
  const { user } = useAuth();
  const [posts, setPosts] = useState(JSON.parse(localStorage.getItem("posts")) || []);
  const [showComposer, setShowComposer] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);

  const refreshPosts = () => setPosts([...JSON.parse(localStorage.getItem("posts") || "[]")]);

  return (
    <div className="bg-gray-100 min-h-screen">
      <Navbar 
        onCompose={() => setShowComposer(true)} 
        onAuth={() => setShowAuthModal(true)} 
      />

      {/* Show Feed only if logged in */}
      {user ? (
        <Feed posts={posts} refreshPosts={refreshPosts} />
      ) : (
        <div className="text-center mt-20 text-gray-500">
          Please login or signup to see posts
        </div>
      )}

      {showComposer && <PostComposer onClose={() => setShowComposer(false)} refreshPosts={refreshPosts} />}
      {showAuthModal && <SignupLogin onClose={() => setShowAuthModal(false)} />}
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
