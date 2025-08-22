// import React from 'react'
// import { useAuth } from '../context/AuthContext'

// export default function Navbar({ onCompose, onAuth }) {
//   const { user, logout } = useAuth()

//   return (
//     <div className="flex items-center justify-between px-4 py-3 border-b bg-white">
//       <h1 className="font-bold text-xl">MyGram</h1>

//       <div className="flex gap-3 items-center">
//         {user ? (
//           <>
//             <button
//               className="px-3 py-1 rounded-lg bg-neutral-900 text-white"
//               onClick={onCompose}
//             >
//               + Post
//             </button>
//             <span className="font-medium">{user.name}</span>
//             <button
//               onClick={logout}
//               className="px-3 py-1 border rounded-lg hover:bg-neutral-100"
//             >
//               Logout
//             </button>
//           </>
//         ) : (
//           <button
//             onClick={onAuth}
//             className="px-3 py-1 rounded-lg bg-neutral-900 text-white"
//           >
//             Login / Signup
//           </button>
//         )}
//       </div>
//     </div>
//   )
// }


// import React from "react";
// import { FaInstagram, FaRegHeart, FaRegPaperPlane, FaPlusSquare } from "react-icons/fa";
// import { useAuth } from "../context/AuthContext";

// export default function Navbar({ onCompose, onAuth }) {
//   const { user, logout } = useAuth();

//   return (
//     <div className="flex items-center justify-between px-4 py-2 border-b bg-white sticky top-0 z-10">
//       {/* Left: Logo */}
//       <div className="flex items-center gap-2">
//         <FaInstagram className="text-pink-600 text-2xl" />
//         <h1 className="font-bold text-xl italic">MyGram</h1>
//       </div>

//       {/* Right: Action icons */}
//       <div className="flex items-center gap-5 text-xl">
//         <button onClick={onCompose}>
//           <FaPlusSquare />
//         </button>
//         <button>
//           <FaRegHeart />
//         </button>
//         <button>
//           <FaRegPaperPlane />
//         </button>

//         {/* Auth Section */}
//         {user ? (
//           <div className="flex items-center gap-2">
//             <span className="font-medium text-sm">{user.name}</span>
//             <button
//               onClick={logout}
//               className="px-3 py-1 text-sm border rounded-lg hover:bg-neutral-100"
//             >
//               Logout
//             </button>
//           </div>
//         ) : (
//           <button
//             onClick={onAuth}
//             className="px-3 py-1 text-sm rounded-lg bg-neutral-900 text-white"
//           >
//             Login / Signup
//           </button>
//         )}
//       </div>
//     </div>
//   );
// }


import React from "react";
import { useAuth } from "../context/AuthContext";

export default function Navbar({ onCompose, onAuth }) {
  const { user, logout } = useAuth();

  return (
    <div className="flex items-center justify-between px-4 py-3 border-b bg-white">
      <h1 className="font-bold text-xl">MyGram</h1>

      <div className="flex gap-3 items-center">
        {user ? (
          <>
            <button className="px-3 py-1 rounded-lg bg-neutral-900 text-white" onClick={onCompose}>
              + Post
            </button>
            <span className="font-medium">{user.username}</span>
            <button onClick={logout} className="px-3 py-1 border rounded-lg hover:bg-neutral-100">
              Logout
            </button>
          </>
        ) : (
          <button onClick={onAuth} className="px-3 py-1 rounded-lg bg-neutral-900 text-white">
            Login / Signup
          </button>
        )}
      </div>
    </div>
  );
}
