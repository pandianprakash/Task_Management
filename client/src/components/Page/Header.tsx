import React from "react";
import  { useState } from "react";
import { LayoutDashboard, CheckSquare, Users, Settings, LogOut, Menu, X, Search, Bell, ChevronDown } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import { useLogoutMutation } from "features/api/authApi";

const Header = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [logoutApi] = useLogoutMutation();
  const [isOpen, setIsOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  
  // Get user data from localStorage
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const menuItems = [
    { name: "Dashboard", icon: <LayoutDashboard size={18} />, path: "/dashboard" },
    { name: "Tasks", icon: <CheckSquare size={18} />, path: "/spaces" },
    { name: "Team", icon: <Users size={18} />, path: "/team" },
    { name: "Settings", icon: <Settings size={18} />, path: "/settings" },
  ];

  const handleLogout = async () => {
    try {
      await logoutApi().unwrap();
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      navigate("/login");
    } catch (err) {
      console.error("Logout failed:", err);
    }
  };

  return (
    <div className="flex flex-col bg-gray-50">
      {/* 🔹 Top Header */}
      <header className="bg-white shadow-sm px-6 py-3 flex items-center justify-between sticky top-0 z-50 border-b border-gray-100">
        {/* Logo */}
        <div 
          className="text-xl font-bold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent cursor-pointer"
          onClick={() => navigate("/dashboard")}
        >
          Task<span className="font-extrabold">IO</span>
        </div>
        {/* Right Side Items */}
        <div className="flex items-center gap-4">
          {/* Notifications */}
          <button className="relative p-2 text-gray-500 hover:text-purple-600 transition-colors">
            <Bell size={20} />
            <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>

          {/* User Profile */}
          <div className="relative">
            <button 
              className="flex items-center gap-2 p-1 rounded-lg hover:bg-gray-100 transition-colors"
              onClick={() => setIsProfileOpen(!isProfileOpen)}
            >
              <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-full flex items-center justify-center text-white text-xs font-semibold">
                {user.name ? user.name.charAt(0).toUpperCase() : "U"}
              </div>
              <div className="hidden md:block text-sm font-medium text-gray-700">
                {user.name || "User"}
              </div>
              <ChevronDown size={16} className="text-gray-500" />
            </button>

            {/* Profile Dropdown */}
            {isProfileOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-1 z-50">
                <div className="px-4 py-2 border-b border-gray-100">
                  <p className="text-sm font-medium text-gray-900">{user.name || "User"}</p>
                  <p className="text-xs text-gray-500 truncate">{user.email || "user@example.com"}</p>
                </div>
                <button 
                  className="w-full flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                  onClick={() => navigate("/profile")}
                >
                  <Settings size={16} /> Profile Settings
                </button>
                <button 
                  className="w-full flex items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-gray-50"
                  onClick={handleLogout}
                >
                  <LogOut size={16} /> Logout
                </button>
              </div>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-gray-500 hover:text-purple-600 rounded-lg hover:bg-gray-100"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      <div className="flex flex-1">
        {/* 🔹 Desktop Sidebar */}
        <aside className="hidden md:block w-64 bg-white shadow-sm border-r border-gray-100 py-6 sticky top-[60px] h-[calc(100vh-60px)]">
          <nav className="space-y-1 px-4">
            {menuItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <button
                  key={item.name}
                  onClick={() => navigate(item.path)}
                  className={`w-full flex items-center gap-3 text-sm font-medium py-3 px-4 rounded-xl transition-all
                    ${isActive 
                      ? "bg-gradient-to-r from-purple-50 to-indigo-50 text-purple-700 border-l-4 border-purple-600 font-semibold" 
                      : "text-gray-600 hover:bg-gray-50 hover:text-purple-600"}
                  `}
                >
                  <span className={isActive ? "text-purple-600" : "text-gray-400"}>{item.icon}</span>
                  {item.name}
                </button>
              );
            })}
          </nav>
        
        </aside>

        {/* 🔹 Main content */}
        <main className="flex-1 p-6 md:p-8">
          {/* Mobile Search - Only visible on mobile */}
          <div className="md:hidden mb-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
              <input
                type="text"
                placeholder="Search tasks, projects..."
                className="w-full pl-10 pr-4 py-2.5 bg-white rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 border border-gray-200"
              />
            </div>
          </div>
          
          {children}
        </main>
      </div>

      {/* 🔹 Mobile Sidebar */}
      {isOpen && (
        <div className="fixed inset-0 z-40 md:hidden">
          {/* Overlay */}
          <div className="absolute inset-0 bg-black bg-opacity-50" onClick={() => setIsOpen(false)}></div>
          
          {/* Sidebar */}
          <div className="absolute right-0 top-0 h-full w-64 bg-white shadow-lg transform transition-transform">
            <div className="p-4 border-b border-gray-100 flex items-center justify-between">
              <div className="text-lg font-bold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
                Task<span className="font-extrabold">IO</span>
              </div>
              <button onClick={() => setIsOpen(false)} className="p-1 text-gray-500">
                <X size={24} />
              </button>
            </div>
            
            <nav className="space-y-1 p-4">
              {menuItems.map((item) => {
                const isActive = location.pathname === item.path;
                return (
                  <button
                    key={item.name}
                    onClick={() => {
                      navigate(item.path);
                      setIsOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 text-sm font-medium py-3 px-4 rounded-xl
                      ${isActive 
                        ? "bg-gradient-to-r from-purple-50 to-indigo-50 text-purple-700 border-l-4 border-purple-600 font-semibold" 
                        : "text-gray-600 hover:bg-gray-50"}
                    `}
                  >
                    <span className={isActive ? "text-purple-600" : "text-gray-400"}>{item.icon}</span>
                    {item.name}
                  </button>
                );
              })}
              
              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-3 text-gray-600 hover:text-red-600 py-3 px-4 rounded-xl hover:bg-gray-50 mt-4"
              >
                <LogOut size={18} /> Logout
              </button>
            </nav>
          </div>
        </div>
      )}
    </div>
  );
};

export default Header;