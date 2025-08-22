// import React, { useState } from 'react'
// import { useAuth } from '../context/AuthContext'

// export default function PostComposer({ onPost, onClose }) {
//   const { user } = useAuth()
//   const [caption, setCaption] = useState('')
//   const [file, setFile] = useState(null)

//   const handleSubmit = (e) => {
//     e.preventDefault()
//     if (!file && !caption.trim()) return

//     const url = file ? URL.createObjectURL(file) : null
//     const type = file
//       ? file.type.startsWith('video')
//         ? 'video'
//         : 'image'
//       : 'text'

//     const newPost = {
//       user: user?.username || 'Guest',
//       url,
//       type,
//       caption,
//       createdAt: new Date()
//     }

//     onPost(newPost)

//     if (url) {
//       // revoke the object URL later to avoid memory leaks
//       setTimeout(() => URL.revokeObjectURL(url), 1000)
//     }

//     // reset fields
//     setCaption('')
//     setFile(null)
//     onClose?.()
//   }

//   return (
//     <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50">
//       <div className="bg-white rounded-2xl shadow-xl p-5 w-full max-w-md">
//         <h2 className="text-lg font-bold mb-3">Create Post</h2>

//         <form className="space-y-3" onSubmit={handleSubmit}>
//           <input
//             type="file"
//             accept="image/*,video/*"
//             onChange={e => setFile(e.target.files[0])}
//             className="w-full border p-2 rounded-lg"
//           />
//           <textarea
//             placeholder="Write a caption..."
//             value={caption}
//             onChange={e => setCaption(e.target.value)}
//             className="w-full border rounded-lg p-2"
//           />
//           <div className="flex justify-end gap-2">
//             <button
//               type="button"
//               onClick={onClose}
//               className="px-3 py-1 border rounded-lg"
//             >
//               Cancel
//             </button>
//             <button
//               type="submit"
//               className="px-3 py-1 bg-neutral-900 text-white rounded-lg"
//             >
//               Post
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   )
// }


// import React, { useState } from 'react'
// import { useAuth } from '../context/AuthContext'

// export default function PostComposer({ onPost, onClose }) {
//   const { user } = useAuth() || { user: { username: "Guest" } }
//   const [caption, setCaption] = useState('')
//   const [file, setFile] = useState(null)

//   const handleSubmit = (e) => {
//     e.preventDefault()
//     if (!file) return
//     const url = URL.createObjectURL(file)
//     const type = file.type.startsWith('video') ? 'video' : 'image'
//     onPost({ user: user?.username, url, type, caption })
//     onClose?.()
//   }

//   return (
//     <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50">
//       <div className="bg-white rounded-2xl shadow-xl p-5 w-full max-w-md">
//         <h2 className="text-lg font-bold mb-3">Create Post</h2>

//         <form className="space-y-3" onSubmit={handleSubmit}>
//           <input
//             type="file"
//             accept="image/*,video/*"
//             onChange={e => setFile(e.target.files[0])}
//             className="w-full border p-2 rounded-lg"
//           />
//           <textarea
//             placeholder="Write a caption..."
//             value={caption}
//             onChange={e => setCaption(e.target.value)}
//             className="w-full border rounded-lg p-2"
//           />
//           <div className="flex justify-end gap-2">
//             <button type="button" onClick={onClose} className="px-3 py-1 border rounded-lg">
//               Cancel
//             </button>
//             <button type="submit" className="px-3 py-1 bg-black text-white rounded-lg">
//               Post
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   )
// }



import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { storage } from "../lib/storage";

export default function PostComposer({ onClose, refreshPosts }) {
  const { user } = useAuth();
  const [caption, setCaption] = useState("");
  const [file, setFile] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!file) return alert("Select an image or video");

    const type = file.type.startsWith("video") ? "video" : "image";
    const url = URL.createObjectURL(file);

    storage.createPost({ authorId: user.id, caption, mediaType: type, mediaSrc: url });
    refreshPosts?.();
    setCaption(""); setFile(null);
    onClose?.();
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl shadow-xl p-5 w-full max-w-md">
        <h2 className="text-lg font-bold mb-3">Create Post</h2>
        <form onSubmit={handleSubmit} className="space-y-3">
          <input type="file" accept="image/*,video/*" onChange={e=>setFile(e.target.files[0])} className="w-full border p-2 rounded-lg" />
          <textarea placeholder="Write a caption..." value={caption} onChange={e=>setCaption(e.target.value)} className="w-full border rounded-lg p-2" />
          <div className="flex justify-end gap-2">
            <button type="button" onClick={onClose} className="px-3 py-1 border rounded-lg">Cancel</button>
            <button type="submit" className="px-3 py-1 bg-black text-white rounded-lg">Post</button>
          </div>
        </form>
      </div>
    </div>
  );
}
