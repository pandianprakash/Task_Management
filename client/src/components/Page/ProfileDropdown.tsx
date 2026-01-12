import React, { useState, useRef, useEffect } from "react";
import { User } from "lucide-react";
import { useAppSelector } from "hooks/redux";
import { selectCurrentUser } from "features/api/authSlice";

const ProfileDropdown = () => {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);

  const user = useAppSelector(selectCurrentUser);

  useEffect(() => {
    const handler = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div className="relative flex items-center gap-2" ref={dropdownRef}>
      {/* Avatar button */}
      <button
        onClick={() => setOpen(!open)}
        className="h-10 w-10 rounded-full bg-purple-200 flex items-center justify-center hover:ring-2 hover:ring-purple-400"
        aria-haspopup="true"
        aria-expanded={open}
      >
        <User className="w-6 h-6 text-purple-700" />
      </button>

      {/* Show logged in user's name */}
      <span
        className="text-gray-700 font-medium cursor-pointer"
        onClick={() => setOpen(!open)}
      >
        {user?.name || "Guest"}
      </span>

      {/* Dropdown */}
      {open && (
        <div className="absolute right-0 mt-12 w-56 bg-white rounded-lg shadow-lg border p-2 z-50">
          <div className="px-3 py-2 text-sm text-gray-700 border-b">
            <p className="font-semibold">{user?.name || "Guest"}</p>
            <p className="text-xs text-gray-500">{user?.email || ""}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProfileDropdown;
