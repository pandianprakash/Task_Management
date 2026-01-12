import React from "react";
import { Routes, Route, useLocation, Navigate } from "react-router-dom";
import {
  ProtectedRoute,
  Nav,
  Login,
  Register,
  Invite,
  ForgotPassword,
  ResetPassword,
  PersistAuth,
  Spaces,
  WorkSpace,
} from "@/components";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useAppSelector } from "hooks/redux";
import { selectCurrentToken } from "features/api/authSlice";
import Dashboard from "@/components/Page/Dashboard";
import  Team  from "@/components/Page/Team";
import Mainpage from "@/components/Page/MainPage";

export default function App() {
  const location = useLocation();
  const token = useAppSelector(selectCurrentToken);

  return (
    <div className="bg-fade-blue min-h-screen">
      {/* Show Nav only if token exists */}
      {token && (location.pathname === "/" || location.pathname === "/invite") && <Nav />}

      <Routes>
        {/* Public routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/invite" element={<Invite />} />
        <Route path="/team" element={<Team />} />
        <Route path="/mainpage" element={<Mainpage />} />
        {/* Protected routes */}
        <Route element={<PersistAuth />}>
          {/* Default redirect after login */}
          <Route path="/" element={<Navigate to="/dashboard" replace />} />

          <Route
            path="/spaces/:space"
            element={
              <ProtectedRoute redirectPath={"/login"}>
                <WorkSpace />
              </ProtectedRoute>
            }
          />

          <Route
            path="/dashboard"
            element={
              <ProtectedRoute redirectPath={"/login"}>
                <Dashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/spaces"
            element={
              <ProtectedRoute redirectPath={"/login"}>
                <Spaces />
              </ProtectedRoute>
            }
          />
         </Route>

        {/* Fallback */}
        <Route path="*" element={<p className="p-10 text-center">404 - Page Not Found</p>} />
      </Routes>

      <ToastContainer />
    </div>
  );
}
