"use client";
import { useState } from "react";

export default function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleSignup = async () => {
  setError("");

  if (!name || !email || !password) {
    setError("Please fill all fields");
    return;
  }

  if (!email.includes("@")) {
    setError("Invalid email address");
    return;
  }

  if (password.length < 6) {
    setError("Password must be at least 6 characters");
    return;
  }

  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/signup`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name,
        email,
        password,
      }),
    });

    const text = await res.text();

    if (!res.ok) {
      // ❌ backend error (duplicate email etc)
      setError(text);
      return;
    }

    // ✅ SUCCESS — yahan sab sahi
    alert("Account created successfully");

    setName("");
    setEmail("");
    setPassword("");

    // optional redirect
    // window.location.href = "/login";

  } catch (err) {
    setError("Backend not reachable");
  }
};


  return (
    <div className="min-h-screen grid grid-cols-1 md:grid-cols-2">

      {/* LEFT – SIGNUP FORM */}
      <div className="flex items-center justify-center px-6 bg-gray-50">
        <div className="w-full max-w-sm bg-white/90 backdrop-blur-xl
                        rounded-3xl p-8 shadow-2xl border border-gray-100">

          <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">
            Create your account
          </h2>
          <p className="text-gray-500 mt-2 mb-8">
            Join us and get started 🚀
          </p>

          {error && (
            <p className="text-red-500 text-sm mb-4">{error}</p>
          )}

          <input
            className="input"
            placeholder="Full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            className="input"
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          {/* PASSWORD */}
          <div className="relative mb-5">
            <input
              className="input pr-14 h-12"
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2
                         w-10 h-10 flex items-center justify-center
                         rounded-full text-gray-500
                         hover:text-indigo-600 hover:bg-indigo-100 transition"
            >
              {showPassword ? (
                /* eye-off */
                <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path d="M3 3l18 18" />
                  <path d="M10.58 10.58A2 2 0 0 0 12 14a2 2 0 0 0 1.42-.58" />
                  <path d="M9.88 5.09A9.77 9.77 0 0 1 12 5c7 0 11 7 11 7a18.3 18.3 0 0 1-4.32 5.09" />
                  <path d="M6.61 6.61A18.3 18.3 0 0 0 1 12s4 7 11 7a9.77 9.77 0 0 0 2.12-.22" />
                </svg>
              ) : (
                /* eye */
                <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7-11-7-11-7z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              )}
            </button>
          </div>

          <button
            onClick={handleSignup}
            className="w-full py-3 rounded-xl font-semibold text-white
                       bg-gradient-to-r from-indigo-600 to-purple-600
                       hover:from-indigo-700 hover:to-purple-700
                       shadow-lg hover:shadow-xl transition">
            Create account
          </button>

          <p className="text-xs text-center text-gray-400 mt-4">
            Secure signup • Encrypted credentials
          </p>

          <p className="text-sm text-gray-500 mt-6 text-center">
            Already have an account?
            <a href="/login" className="text-indigo-600 ml-1 font-medium">
              Sign in
            </a>
          </p>
        </div>
      </div>

      {/* RIGHT – IMAGE / CONTENT */}
      <div
        className="hidden md:flex items-center justify-center bg-cover bg-center relative"
        style={{
          backgroundImage:
            "url(https://images.unsplash.com/photo-1521737604893-d14cc237f11d)",
        }}
      >
        <div className="absolute inset-0 bg-black/50" />

        <div className="relative text-white max-w-md px-8">
          <h3 className="text-3xl font-bold mb-3">
            Join our platform
          </h3>
          <p className="text-gray-200">
            Create your account and manage users securely with a modern
            authentication system.
          </p>
        </div>
      </div>
    </div>
  );
}
