// import React from 'react'

// export default function Avatar({ name = '', size = 36 }) {
//   const initials = name.split(' ').map(w => w[0]).filter(Boolean).join('').slice(0,2).toUpperCase()
//   const style = { width: size, height: size }
//   return (
//     <div
//       className="rounded-full bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center text-white text-sm font-semibold"
//       style={style}
//       title={name}
//     >
//       {initials || 'U'}
//     </div>
//   )
// }

import React from "react";

export default function Avatar({ name = "", size = 48, hasStory = false }) {
  const initials = name
    .split(" ")
    .map((w) => w[0])
    .filter(Boolean)
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const style = { width: size, height: size };

  return (
    <div
      className={`rounded-full flex items-center justify-center ${
        hasStory
          ? "p-1 bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600"
          : ""
      }`}
      style={style}
      title={name}
    >
      <div className="rounded-full bg-gray-300 flex items-center justify-center w-full h-full text-white font-semibold text-sm">
        {initials || "U"}
      </div>
    </div>
  );
}
