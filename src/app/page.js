"use client";

export default function Home() {
  return (
    <div className="min-h-screen grid grid-cols-1 md:grid-cols-2 bg-gray-50 dark:bg-gray-900">

      {/* LEFT – CARD */}
      <div className="flex items-center justify-center px-6">
        <div className="w-full max-w-sm bg-white/90 dark:bg-gray-800
                        backdrop-blur-xl rounded-3xl p-8
                        shadow-2xl border border-gray-100 dark:border-gray-700">

          <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white">
            Welcome 👋
          </h2>

          <p className="text-gray-500 dark:text-gray-400 mt-2 mb-8">
            Choose an option to continue
          </p>

          <a
            href="/login"
            className="block w-full text-center py-3 rounded-xl
                       font-semibold text-white mb-4
                       bg-gradient-to-r from-indigo-600 to-purple-600
                       hover:from-indigo-700 hover:to-purple-700
                       shadow-lg hover:shadow-xl transition"
          >
            Sign in
          </a>

          <a
            href="/signup"
            className="block w-full text-center py-3 rounded-xl
                       font-semibold text-indigo-600 dark:text-indigo-400
                       border border-indigo-600 dark:border-indigo-400
                       hover:bg-indigo-50 dark:hover:bg-gray-700
                       transition"
          >
            Create account
          </a>

          <p className="text-xs text-center text-gray-400 mt-6">
            Secure access • Modern authentication
          </p>
        </div>
      </div>

      {/* RIGHT – IMAGE / CONTENT */}
      <div
        className="hidden md:flex items-center justify-center
                   bg-cover bg-center relative"
        style={{
          backgroundImage:
            "url(https://images.unsplash.com/photo-1521737604893-d14cc237f11d)",
        }}
      >
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative text-white max-w-md px-8">
          <h3 className="text-3xl font-bold mb-3">
            Authentication System
          </h3>
          <p className="text-gray-200">
            Secure login platform built with Next.js and Golang.
          </p>
        </div>
      </div>

    </div>
  );
}
