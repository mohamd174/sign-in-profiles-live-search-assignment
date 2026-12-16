import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../auth/AuthProvider";
export function RequireAuth(){ const {user,loading}=useAuth(); const location=useLocation(); if(loading) return <p className="status-message">Restoring your session...</p>; return user ? <Outlet/> : <Navigate to="/login" replace state={{from:location}}/>; }
