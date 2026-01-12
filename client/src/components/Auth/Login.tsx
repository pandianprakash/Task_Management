import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Eye, EyeOff, Mail, Lock, ArrowRight, Calendar, CheckSquare, Users } from "lucide-react";
import Loader from "components/Loader/Loader";
import { LoginValues } from "@/types";
import { toast } from "react-toastify";
import { useAccountContext } from "context/AccountContext";
import { useLoginMutation } from "features/api/authApi";
import { useValidateMemberInviteMutation } from "features/api/workspaceApi";
import socket from "socket/socket";
import { useAppDispatch } from "hooks/redux";
import { setCredentials } from "features/api/authSlice";
import bgImage from "assets/to-do.jpg"
export default function Login() {
  const initialValues = { email: "", password: "" };
  const urlParams = new URLSearchParams(window.location.search);
  const token = urlParams.get("token");
  const [validateMemberInvite] = useValidateMemberInviteMutation();
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useAppDispatch();
  const { changeHasAccount, setUser } = useAccountContext();
  const [loginDetails, setLoginDetails] = useState<LoginValues>(initialValues);
  const [login, { isLoading }] = useLoginMutation();
  const [showPassword, setShowPassword] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    try {
      const payload = await login(loginDetails).unwrap();
      dispatch(
        setCredentials({
          user: { ...payload.user },
          token: payload.accessToken,
        })
      );
      socket.auth = {
        userID: payload.user.userId,
        sessionID: payload.user.userId,
      };
      socket.connect();
      if (location.pathname === "/invite") {
        await validateMemberInvite({
          token,
          userId: payload.user.userId,
        }).unwrap();
      }
      navigate("/");
      setUser({ ...payload.user, accesToken: payload.accessToken });
      setLoginDetails(initialValues);
      toast.success("Successfully Logged In.", { position: "bottom-right", autoClose: 3000 });
    } catch (error: any) {
  console.log("Login error:", error);

  if (error?.status === 401) {
    toast.error("Invalid email or password");
  } else if (error?.status === 500) {
    toast.error("Server error. Please try again later.");
  } else {
    toast.error("Unexpected error occurred.");
  }
    }
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setLoginDetails({ ...loginDetails, [e.target.name]: e.target.value });
  }

  return (
    <div className="min-h-screen flex">
      {/* Left side - Form */}
      <div className="w-full md:w-1/2 flex items-center justify-center px-6 py-12 bg-gray-50">
        <div className="w-full max-w-md">
          <div className="text-center mb-10">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome Back</h1>
            <p className="text-gray-600">Sign in to continue to TaskFlow</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                Email Address
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Mail className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="Enter your email"
                  onChange={handleChange}
                  required
                  minLength={2}
                  maxLength={320}
                  className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition"
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                  Password
                </label>
                <button
                  type="button"
                  onClick={() => navigate("/forgot-password")}
                  className="text-sm text-purple-600 hover:text-purple-700 font-medium"
                >
                  Forgot password?
                </button>
              </div>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  onChange={handleChange}
                  required
                  minLength={8}
                  maxLength={32}
                  className="w-full pl-10 pr-12 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition"
                />
                <button
                  type="button"
                  className="absolute inset-y-0 right-0 pr-3 flex items-center"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? (
                    <EyeOff className="h-5 w-5 text-gray-400" />
                  ) : (
                    <Eye className="h-5 w-5 text-gray-400" />
                  )}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white py-3 rounded-lg font-semibold transition-all duration-200 flex items-center justify-center shadow-md hover:shadow-lg disabled:opacity-70"
              disabled={isLoading}
            >
              {isLoading ? (
                <Loader />
              ) : (
                <>
                  Log in <ArrowRight className="ml-2 h-5 w-5" />
                </>
              )}
            </button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-gray-600">
              Don't have an account?{" "}
              <button
                onClick={() => navigate("/register")}
                className="font-medium text-purple-600 hover:text-purple-700 transition"
              >
                Create account
              </button>
            </p>
          </div>

          {/* Feature highlights */}
          <div className="mt-12 grid grid-cols-2 gap-4">
            <div className="flex items-center p-3 bg-purple-50 rounded-lg">
              <Calendar className="h-5 w-5 text-purple-600 mr-2" />
              <span className="text-sm text-gray-700">Task Planning</span>
            </div>
            <div className="flex items-center p-3 bg-purple-50 rounded-lg">
              <CheckSquare className="h-5 w-5 text-purple-600 mr-2" />
              <span className="text-sm text-gray-700">Project Management</span>
            </div>
            <div className="flex items-center p-3 bg-purple-50 rounded-lg">
              <Users className="h-5 w-5 text-purple-600 mr-2" />
              <span className="text-sm text-gray-700">Team Collaboration</span>
            </div>
            <div className="flex items-center p-3 bg-purple-50 rounded-lg">
              <svg className="h-5 w-5 text-purple-600 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
              <span className="text-sm text-gray-700">Secure</span>
            </div>
          </div>
        </div>
      </div>

      {/* Right side - Background image */}
      <div className="hidden md:block w-1/2 relative">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${bgImage})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-purple-900/70 to-indigo-900/70"></div>
        </div>
        <div className="absolute inset-0 flex items-center justify-center p-12">
          <div className="text-white max-w-md">
            <h2 className="text-4xl font-bold mb-6">Streamline Your Workflow</h2>
            <p className="text-xl mb-8 opacity-90">
              TaskFlow helps teams organize tasks, track progress, and collaborate efficiently in one workspace.
            </p>
            <div className="space-y-4">
              <div className="flex items-center">
                <div className="bg-purple-500 rounded-full p-2 mr-4">
                  <CheckSquare className="h-6 w-6" />
                </div>
                <span>Intuitive task management</span>
              </div>
              <div className="flex items-center">
                <div className="bg-purple-500 rounded-full p-2 mr-4">
                  <Users className="h-6 w-6" />
                </div>
                <span>Real-time collaboration</span>
              </div>
              <div className="flex items-center">
                <div className="bg-purple-500 rounded-full p-2 mr-4">
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <span>Boost productivity</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}