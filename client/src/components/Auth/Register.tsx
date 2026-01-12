import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Eye, EyeOff, Mail, Lock, User, ArrowRight, Calendar, CheckSquare, Users, Shield } from "lucide-react";
import Loader from "components/Loader/Loader";
import { RegisterValues } from "@/types";
import { toast } from "react-toastify";
import { useAccountContext } from "context/AccountContext";
import { useRegisterMutation } from "features/api/authApi";
import { useValidateMemberInviteMutation } from "features/api/workspaceApi";
import socket from "socket/socket";
import { useAppDispatch } from "hooks/redux";
import { setCredentials } from "features/api/authSlice";
import registerImage from "@/assets/istockphoto.jpg";

export default function Register() {
  const initialValues = {
    email: "",
    name: "",
    password: "",
    confirmPassword: "",
  };
  const urlParams = new URLSearchParams(window.location.search);
  const token = urlParams.get("token");
  const [validateMemberInvite] = useValidateMemberInviteMutation();
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useAppDispatch();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  if (location.pathname === "/invite") {
    console.log("Invite page.");
  }

  const { changeHasAccount, setUser } = useAccountContext();
  const [registerDetails, setRegisterDetails] =
    useState<RegisterValues>(initialValues);
  const [register, { isLoading }] = useRegisterMutation();

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    
    // Check if passwords match
    if (registerDetails.password !== registerDetails.confirmPassword) {
      toast.warn("Passwords do not match!", { position: 'bottom-right', autoClose: 3000 });
      return;
    }
    
    try {
      const payload = await register(registerDetails).unwrap();
      dispatch(
        setCredentials({ user: { ...payload }, token: payload.accessToken })
      );
      socket.auth = {
        userID: payload.user.userId,
        sessionID: payload.user.userId,
      };
      socket.connect();

      if (location.pathname === "/invite") {
        const payloadInvite = await validateMemberInvite({
          token,
          userId: payload.user.userId,
        }).unwrap();

        navigate("/");
      } else {
        navigate("/");
      }
      setUser(payload.user);
      setRegisterDetails(initialValues);
      toast.success("Account created successfully!", { position: 'bottom-right', autoClose: 3000 });
    } catch (error) {
      toast.warn("An error occurred. Check credentials!", { position: 'bottom-right', autoClose: 3000 });
    }
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setRegisterDetails({ ...registerDetails, [e.target.name]: e.target.value });
  }

  return (
    <div className="min-h-screen flex">
         <div className="hidden md:block w-1/2 relative">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${registerImage})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-purple-900/70 to-indigo-900/70"></div>
        </div>
        <div className="absolute inset-0 flex items-center justify-center p-12">
          <div className="text-white max-w-md">
            <h2 className="text-4xl font-bold mb-6">Join Our Community</h2>
            <p className="text-xl mb-8 opacity-90">
              Collaborate with your team, manage projects, and boost productivity with TaskFlow.
            </p>
            <div className="space-y-4">
              <div className="flex items-center">
                <div className="bg-purple-500 rounded-full p-2 mr-4">
                  <Users className="h-6 w-6" />
                </div>
                <span>Connect with your team</span>
              </div>
              <div className="flex items-center">
                <div className="bg-purple-500 rounded-full p-2 mr-4">
                  <CheckSquare className="h-6 w-6" />
                </div>
                <span>Organize tasks efficiently</span>
              </div>
              <div className="flex items-center">
                <div className="bg-purple-500 rounded-full p-2 mr-4">
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                </div>
                <span>Track progress easily</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Left side - Form */}
      <div className="w-full md:w-1/2 flex items-center justify-center px-6 py-12 bg-gray-50">
        <div className="w-full max-w-md">
          <div className="text-center mb-10">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Create Account</h1>
            <p className="text-gray-600">Join thousands of teams using TaskFlow</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                Full Name
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <User className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Enter your full name"
                  onChange={handleChange}
                  required
                  minLength={2}
                  maxLength={20}
                  className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition"
                />
              </div>
            </div>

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
                  maxLength={320}
                  className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Create a password"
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
              <p className="text-xs text-gray-500">Must be at least 8 characters</p>
            </div>

            <div className="space-y-2">
              <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700">
                Confirm Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Confirm your password"
                  onChange={handleChange}
                  required
                  minLength={8}
                  maxLength={32}
                  className="w-full pl-10 pr-12 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition"
                />
                <button
                  type="button"
                  className="absolute inset-y-0 right-0 pr-3 flex items-center"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                >
                  {showConfirmPassword ? (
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
                  Create Account <ArrowRight className="ml-2 h-5 w-5" />
                </>
              )}
            </button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-gray-600">
              Already have an account?{" "}
              <button
                onClick={() => navigate("/login")}
                className="font-medium text-purple-600 hover:text-purple-700 transition"
              >
                Sign in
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
              <span className="text-sm text-gray-700">Project Tracking</span>
            </div>
            <div className="flex items-center p-3 bg-purple-50 rounded-lg">
              <Users className="h-5 w-5 text-purple-600 mr-2" />
              <span className="text-sm text-gray-700">Team Collaboration</span>
            </div>
            <div className="flex items-center p-3 bg-purple-50 rounded-lg">
              <Shield className="h-5 w-5 text-purple-600 mr-2" />
              <span className="text-sm text-gray-700">Secure</span>
            </div>
          </div>
        </div>
      </div>

      {/* Right side - Background image */}
   
    </div>
  );
}