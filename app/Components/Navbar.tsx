"use client";
import { useState } from "react";

export default function Navbar() {
  // Toggle this state to true/false to test Login and Logout views
  const [isLoggedIn, setIsLoggedIn] = useState(true);

  return (
    <nav className="w-full bg-white border-b border-orange-100 px-6 py-4 flex items-center justify-between shadow-sm select-none">
      {/* 1. Logo Section with Icon */}
      <div className="flex items-center gap-2 group cursor-pointer">
        {/* Modern Modern Graduation/Tech Cap Logo Icon */}
        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center text-white shadow-md shadow-orange-500/20 group-hover:rotate-6 transition-transform">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2.5}
            stroke="currentColor"
            className="w-5 h-5"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4.26 10.174L12 6.22l7.74 3.954m-15.48 0L12 14.128l7.74-3.954m-15.48 0v4.941c0 .583.346 1.11.888 1.331l6.007 2.453c.38.155.805.155 1.186 0l6.007-2.453c.542-.221.888-.748.888-1.331v-4.941m-15.48 0L12 14.128"
            />
          </svg>
        </div>
        <span className="text-2xl font-black text-orange-600 tracking-tight">
          SkillSphere
        </span>
      </div>

      {/* 2. Navigation Links */}
      <div className="hidden md:flex items-center gap-8 text-gray-600 font-semibold text-sm">
        <a href="#" className="hover:text-orange-500 transition-colors">
          Home
        </a>
        <a href="#" className="hover:text-orange-500 transition-colors">
          Courses
        </a>
        <a href="#" className="hover:text-orange-500 transition-colors">
          My Profile
        </a>
      </div>

      {/* 3. Conditional Authentication Section */}
      <div className="flex items-center gap-4">
        {isLoggedIn ? (
          /* IF LOGGED IN: Show User Avatar & Logout Button */
          <div className="flex items-center gap-4">
            {/* Branded Text-based User Avatar */}
            <div className="w-10 h-10 rounded-full bg-orange-600 text-white font-bold flex items-center justify-center shadow-sm border border-orange-200">
              SS
            </div>
            <button
              onClick={() => setIsLoggedIn(false)}
              className="text-sm font-medium text-gray-500 hover:text-red-500 transition-colors"
            >
              Logout
            </button>
          </div>
        ) : (
          /* IF LOGGED OUT: Show Login / Register Buttons */
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsLoggedIn(true)}
              className="text-sm font-semibold text-gray-600 hover:text-orange-600 transition-colors px-3 py-2"
            >
              Login
            </button>
            <button
              onClick={() => setIsLoggedIn(true)}
              className="bg-orange-500 hover:bg-orange-600 text-white text-sm font-semibold px-4 py-2 rounded-xl shadow-sm transition-all transform active:scale-95"
            >
              Register
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}
