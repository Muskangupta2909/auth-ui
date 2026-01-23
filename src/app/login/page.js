"use client";
import { useState } from "react";

export default function Login() {
  const [show, setShow] = useState(false);

  return (
    <div className="min-h-screen flex items-center justify-center
      bg-gradient-to-br from-[#0b1c2d] via-[#14213d] to-[#fca311]">

      {/* 📱 MOBILE CARD */}
      <div className="relative w-[340px] h-[640px]
        bg-[#1e293b] rounded-[40px] overflow-hidden shadow-2xl">

        {/* 🔵 TOP CURVE */}
        <div className="h-28 bg-gradient-to-r from-indigo-600 to-purple-600
                        rounded-b-[60px] flex items-center px-6 text-white">
          <div>
            <p className="text-sm opacity-80">Sign In</p>
            <h2 className="text-2xl font-bold">Welcome Back!</h2>
          </div>
        </div>

        {/* 🧾 FORM */}
        <div className="px-6 mt-8 space-y-4">
          <input
            placeholder="Email"
            className="auth-input"
          />

          <div className="relative">
            <input
              type={show ? "text" : "password"}
              placeholder="Password"
              className="auth-input pr-12"
            />
            <button
              onClick={() => setShow(!show)}
              className="absolute right-4 top-1/2 -translate-y-1/2
                         text-gray-400">
              👁
            </button>
          </div>

          <button className="w-full py-4 rounded-2xl
            bg-indigo-600 text-white font-bold text-lg
            active:scale-95 transition">
            Sign In
          </button>
        </div>

        {/* ➖ DIVIDER */}
        <div className="flex items-center gap-3 px-6 mt-6 text-gray-400 text-sm">
          <div className="h-px bg-gray-600 flex-1" />
          or
          <div className="h-px bg-gray-600 flex-1" />
        </div>

        {/* 🔘 SOCIAL */}
        <div className="px-6 mt-4 flex gap-4">
          <button className="social-btn">Google</button>
          <button className="social-btn">Facebook</button>
        </div>

        {/* ⚪ BOTTOM CURVE */}
        <div className="absolute bottom-0 w-full h-24
          bg-[#0f172a] rounded-t-[60px]" />
      </div>
    </div>
  );
}
