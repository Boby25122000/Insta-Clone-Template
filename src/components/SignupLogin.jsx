// import React, { useState } from 'react'
// import { useAuth } from '../context/AuthContext'
// import { isNonEmpty, isUsername, isStrongPassword } from '../utils/validators'

// export default function SignupLogin({ onClose }) {
//   const [tab, setTab] = useState('login') // 'login' | 'signup'
//   const { signup, login } = useAuth()
//   const [form, setForm] = useState({ username: '', password: '', name: '' })
//   const [err, setErr] = useState('')

//   const handleSubmit = (e) => {
//     e.preventDefault()
//     setErr('')
//     try {
//       if (tab === 'signup') {
//         if (!isUsername(form.username)) throw new Error('Username: 3-16 chars, letters/digits/_')
//         if (!isStrongPassword(form.password)) throw new Error('Password: at least 4 chars')
//         if (!isNonEmpty(form.name)) throw new Error('Name required')
//         signup(form.username, form.password, form.name)
//       } else {
//         login(form.username, form.password)
//       }
//       onClose?.()
//     } catch (e) {
//       setErr(e.message)
//     }
//   }

//   return (
//     <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4">
//       <div className="bg-white w-full max-w-sm rounded-2xl shadow-xl p-5">
//         {/* Tabs */}
//         <div className="flex gap-2 mb-4">
//           <button
//             onClick={() => setTab('login')}
//             className={`flex-1 py-2 rounded-xl ${tab === 'login' ? 'bg-neutral-900 text-white' : 'bg-neutral-100'}`}
//           >
//             Log in
//           </button>
//           <button
//             onClick={() => setTab('signup')}
//             className={`flex-1 py-2 rounded-xl ${tab === 'signup' ? 'bg-neutral-900 text-white' : 'bg-neutral-100'}`}
//           >
//             Sign up
//           </button>
//         </div>

//         {/* Form */}
//         <form className="space-y-3" onSubmit={handleSubmit}>
//           {tab === 'signup' && (
//             <input
//               className="w-full border rounded-xl px-3 py-2"
//               placeholder="Full name"
//               value={form.name}
//               onChange={e => setForm({ ...form, name: e.target.value })}
//             />
//           )}
//           <input
//             className="w-full border rounded-xl px-3 py-2"
//             placeholder="Username"
//             value={form.username}
//             onChange={e => setForm({ ...form, username: e.target.value })}
//           />
//           <input
//             type="password"
//             className="w-full border rounded-xl px-3 py-2"
//             placeholder="Password"
//             value={form.password}
//             onChange={e => setForm({ ...form, password: e.target.value })}
//           />

//           {err && <p className="text-red-600 text-sm">{err}</p>}

//           <button
//             type="submit"
//             className="w-full bg-neutral-900 text-white py-2 rounded-xl hover:bg-neutral-800"
//           >
//             {tab === 'signup' ? 'Sign up' : 'Log in'}
//           </button>
//         </form>
//       </div>
//     </div>
//   )
// }




// import React, { useState } from "react";
// import { useAuth } from "../context/AuthContext";
// import { isNonEmpty, isUsername, isStrongPassword } from "../utils/validators";

// export default function SignupLogin({ onClose }) {
//   const [tab, setTab] = useState("login"); // "login" | "signup"
//   const { signup, login } = useAuth();
//   const [form, setForm] = useState({ username: "", password: "", name: "" });
//   const [err, setErr] = useState("");

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     setErr("");
//     try {
//       if (tab === "signup") {
//         if (!isUsername(form.username))
//           throw new Error("Username: 3-16 chars, letters/digits/_");
//         if (!isStrongPassword(form.password))
//           throw new Error("Password: at least 4 chars");
//         if (!isNonEmpty(form.name)) throw new Error("Name required");
//         signup(form.username, form.password, form.name);
//       } else {
//         login(form.username, form.password);
//       }
//       onClose?.();
//     } catch (e) {
//       setErr(e.message);
//     }
//   };

//   return (
//     <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4">
//       <div className="bg-white w-full max-w-sm rounded-2xl shadow-xl p-6">
//         {/* Instagram Logo */}
//         <h1 className="text-center font-bold text-2xl mb-6">Instagram</h1>

//         {/* Form */}
//         <form className="space-y-3" onSubmit={handleSubmit}>
//           {tab === "signup" && (
//             <input
//               className="w-full border rounded-lg px-3 py-2 text-sm bg-neutral-50"
//               placeholder="Full name"
//               value={form.name}
//               onChange={(e) => setForm({ ...form, name: e.target.value })}
//             />
//           )}
//           <input
//             className="w-full border rounded-lg px-3 py-2 text-sm bg-neutral-50"
//             placeholder="Username"
//             value={form.username}
//             onChange={(e) => setForm({ ...form, username: e.target.value })}
//           />
//           <input
//             type="password"
//             className="w-full border rounded-lg px-3 py-2 text-sm bg-neutral-50"
//             placeholder="Password"
//             value={form.password}
//             onChange={(e) => setForm({ ...form, password: e.target.value })}
//           />

//           {err && <p className="text-red-600 text-sm">{err}</p>}

//           <button
//             type="submit"
//             className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 text-sm font-semibold"
//           >
//             {tab === "signup" ? "Sign up" : "Log in"}
//           </button>
//         </form>

//         {/* OR Divider */}
//         <div className="flex items-center my-4">
//           <div className="flex-1 h-px bg-gray-300"></div>
//           <span className="px-2 text-sm text-gray-500">OR</span>
//           <div className="flex-1 h-px bg-gray-300"></div>
//         </div>

//         {/* Dummy Facebook Login */}
//         <button className="w-full text-blue-700 font-medium text-sm">
//           Log in with Facebook
//         </button>

//         {/* Switch between Signup/Login */}
//         <div className="mt-6 text-center text-sm">
//           {tab === "login" ? (
//             <p>
//               Don’t have an account?{" "}
//               <button
//                 onClick={() => setTab("signup")}
//                 className="text-blue-500 font-semibold"
//               >
//                 Sign up
//               </button>
//             </p>
//           ) : (
//             <p>
//               Have an account?{" "}
//               <button
//                 onClick={() => setTab("login")}
//                 className="text-blue-500 font-semibold"
//               >
//                 Log in
//               </button>
//             </p>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }




import React, { useState } from "react"
import { useAuth } from "../context/AuthContext"

export default function SignupLogin({ onClose }) {
  const { signup, login } = useAuth()
  const [isSignup, setIsSignup] = useState(true)
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [name, setName] = useState("")
  const [error, setError] = useState("")

  const handleSubmit = (e) => {
    e.preventDefault()
    try {
      if (isSignup) {
        signup(username, password, name)
      } else {
        login(username, password)
      }
      onClose()
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
      <div className="bg-white p-6 rounded-xl w-80 shadow-xl">
        <h2 className="font-bold text-lg mb-4 text-center">
          {isSignup ? "Sign Up" : "Login"}
        </h2>
        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          {isSignup && (
            <input
              className="border p-2 rounded"
              placeholder="Full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          )}
          <input
            className="border p-2 rounded"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
          <input
            type="password"
            className="border p-2 rounded"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          {error && <p className="text-red-500 text-sm">{error}</p>}
          <button className="bg-blue-500 text-white rounded p-2 font-semibold">
            {isSignup ? "Sign Up" : "Login"}
          </button>
        </form>
        <p className="mt-4 text-sm text-center">
          {isSignup ? "Already have an account?" : "New here?"}{" "}
          <button
            className="text-blue-600"
            onClick={() => setIsSignup(!isSignup)}
          >
            {isSignup ? "Login" : "Sign Up"}
          </button>
        </p>
        <button
          onClick={onClose}
          className="mt-3 text-sm text-gray-600 w-full text-center"
        >
          Close
        </button>
      </div>
    </div>
  )
}
