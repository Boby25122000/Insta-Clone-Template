// import React, { createContext, useContext, useEffect, useMemo, useState } from 'react'
// import { storage } from '../lib/storage'

// const AuthContext = createContext(null)

// export function AuthProvider({ children }) {
//   const [user, setUser] = useState(storage.getSessionUser())

//   useEffect(() => {
//     storage.setSessionUser(user)
//   }, [user])

//   const value = useMemo(() => ({
//     user,
//     signup: (username, password, name) => {
//       const u = storage.createUser({ username, password, name })
//       setUser(u)
//       return u
//     },
//     login: (username, password) => {
//       const u = storage.login(username, password)
//       setUser(u)
//       return u
//     },
//     logout: () => setUser(null),
//   }), [user])

//   return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
// }

// export function useAuth() {
//   return useContext(AuthContext)
// }


import React, { createContext, useContext, useMemo, useState, useEffect } from "react";
import { storage } from "../lib/storage";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(storage.getSessionUser());

  useEffect(() => { storage.setSessionUser(user); }, [user]);

  const value = useMemo(() => ({
    user,
    signup: (username, password, name, avatar) => { 
      const u = storage.createUser({ username, password, name, avatar });
      setUser(u);
      return u;
    },
    login: (username, password) => {
      const u = storage.login(username, password);
      setUser(u);
      return u;
    },
    logout: () => {
      setUser(null);
      storage.setSessionUser(null);
    }
  }), [user]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() { return useContext(AuthContext); }
