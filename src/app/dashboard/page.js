"use client";
import { useEffect } from "react";

export default function Dashboard() {
  useEffect(() => {
    const loggedIn = localStorage.getItem("isLoggedIn");

    if (!loggedIn) {
      window.location.href = "/login";
    }
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-10 rounded-2xl shadow-xl text-center">
        <h1 className="text-3xl font-bold mb-4">Dashboard</h1>
        <p className="text-gray-600 mb-6">
          You are successfully logged in 🎉
        </p>

        <button
          onClick={() => {
            localStorage.removeItem("isLoggedIn");
            window.location.href = "/login";
          }}
          className="px-6 py-3 rounded-xl text-white font-semibold
                     bg-gradient-to-r from-red-500 to-pink-500
                     hover:from-red-600 hover:to-pink-600 transition"
        >
          Logout
        </button>
      </div>
    </div>
  );
}
