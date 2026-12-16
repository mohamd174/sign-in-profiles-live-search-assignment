import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { apiRequest, fetchMe, refreshAccessToken, setAccessToken } from "./api";
import type { AuthResponse, User } from "./types";
type Credentials = { email: string; password: string };
type Registration = Credentials & { name: string; bio?: string; location?: string; skills?: string[] };
type AuthContextValue = { user: User | null; loading: boolean; login: (v: Credentials) => Promise<void>; register: (v: Registration) => Promise<void>; logout: () => Promise<void>; refreshMe: () => Promise<User | null>; };
const AuthContext = createContext<AuthContextValue | undefined>(undefined);
export function AuthProvider({ children }: { children: ReactNode }) {
 const [user,setUser]=useState<User|null>(null); const [loading,setLoading]=useState(true);
 const refreshMe=useCallback(async()=>{ try { const current=await fetchMe(); setUser(current); return current; } catch { setUser(null); setAccessToken(null); return null; } },[]);
 useEffect(()=>{ let active=true; (async()=>{ const token=await refreshAccessToken(); if(token && active) await refreshMe(); if(active) setLoading(false); })(); return ()=>{active=false;}; },[refreshMe]);
 const login=useCallback(async(v:Credentials)=>{ const result=await apiRequest<AuthResponse>("/api/auth/login",{method:"POST",body:JSON.stringify(v)},false); setAccessToken(result.accessToken); setUser(result.user); },[]);
 const register=useCallback(async(v:Registration)=>{ const result=await apiRequest<AuthResponse>("/api/auth/register",{method:"POST",body:JSON.stringify(v)},false); setAccessToken(result.accessToken); setUser(result.user); },[]);
 const logout=useCallback(async()=>{ try { if(user) await apiRequest("/api/auth/logout",{method:"POST"},false); } finally { setAccessToken(null); setUser(null); } },[user]);
 const value=useMemo(()=>({user,loading,login,register,logout,refreshMe}),[user,loading,login,register,logout,refreshMe]);
 return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
export function useAuth(){ const value=useContext(AuthContext); if(!value) throw new Error("useAuth must be used inside AuthProvider"); return value; }
