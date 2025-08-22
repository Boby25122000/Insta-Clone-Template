// import React from 'react'
// import { useAuth } from '../context/AuthContext'
// import PostCard from './PostCard'

// export default function Profile({ posts }) {
//   const { user } = useAuth()

//   if (!user) return <p className="text-center mt-4">Please login to see your profile.</p>

//   const myPosts = posts.filter(p => p.user === user.username)

//   return (
//     <div className="max-w-2xl mx-auto p-4">
//       <div className="flex items-center gap-4 mb-6">
//         <div className="w-16 h-16 rounded-full bg-neutral-300 flex items-center justify-center text-xl font-bold">
//           {user.username[0].toUpperCase()}
//         </div>
//         <div>
//           <h2 className="font-bold text-lg">{user.name}</h2>
//           <p className="text-neutral-600">@{user.username}</p>
//         </div>
//       </div>

//       <h3 className="font-semibold mb-3">My Posts</h3>
//       <div className="flex flex-col gap-4">
//         {myPosts.length === 0 && (
//           <p className="text-neutral-500">You haven’t posted anything yet.</p>
//         )}
//         {myPosts.map((p, idx) => <PostCard key={idx} post={p} />)}
//       </div>
//     </div>
//   )
// }




import React from "react";
import { useAuth } from "../context/AuthContext";
import { storage } from "../lib/storage";

export default function Profile({ posts }) {
  const { user } = useAuth();
  if(!user) return <p className="text-center mt-4">Login to see profile</p>;

  const myPosts = posts.filter(p=>p.authorId===user.id);

  return (
    <div className="max-w-3xl mx-auto p-4">
      <div className="flex flex-col items-center mb-6">
        <img src={user.avatar||"https://via.placeholder.com/100"} alt={user.username} className="w-24 h-24 rounded-full border-2 border-gray-300"/>
        <h2 className="font-bold text-lg mt-2">{user.username}</h2>
      </div>
      <h3 className="font-semibold mb-3">My Posts</h3>
      <div className="grid grid-cols-3 gap-2">
        {myPosts.map(p=>(
          <img key={p.id} src={p.mediaSrc} alt={p.caption} className="w-full h-32 object-cover rounded-lg"/>
        ))}
      </div>
    </div>
  );
}
