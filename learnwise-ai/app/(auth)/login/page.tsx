
"use client";

import Link from "next/link";
import { useState } from "react";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <main className="min-h-screen bg-[#0B0718] text-white flex items-center justify-center px-4 py-10">

      <div className="w-full max-w-md">

        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-purple-600/20 border border-purple-500/40 mb-4">
            <span className="text-3xl">⚔️</span>
          </div>

          <h1 className="text-3xl font-bold tracking-wide">
            LEARNWISE <span className="text-purple-500">AI</span>
          </h1>

          <p className="text-gray-400 mt-2 text-sm">
            Enter the Knowledge Arena
          </p>
        </div>

        {/* Login Card */}
        <div className="bg-[#17102B] border border-purple-500/20 rounded-2xl p-8 shadow-2xl shadow-purple-900/10">

          <div className="mb-7">
            <h2 className="text-2xl font-bold">Welcome Back!</h2>
            <p className="text-gray-400 text-sm mt-2">
              Continue your journey and level up your knowledge.
            </p>
          </div>

          <form
            onSubmit={(e) => e.preventDefault()}
            className="space-y-5"
          >

            {/* Email */}
            <div>
              <label className="block text-sm font-medium mb-2">
                Email Address
              </label>

              <input
                type="email"
                placeholder="player@example.com"
                required
                className="w-full bg-[#0B0718] border border-purple-500/20 rounded-xl px-4 py-3 outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition"
              />
            </div>

            {/* Password */}
            <div>
              <div className="flex justify-between mb-2">
                <label className="text-sm font-medium">
                  Password
                </label>

                <button
                  type="button"
                  className="text-xs text-blue-400 hover:text-blue-300"
                >
                  Forgot password?
                </button>
              </div>

              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  required
                  className="w-full bg-[#0B0718] border border-purple-500/20 rounded-xl px-4 py-3 pr-16 outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-3 text-xs text-gray-400 hover:text-white"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            {/* Remember */}
            <div className="flex items-center gap-2 text-sm text-gray-400">
              <input
                type="checkbox"
                className="accent-purple-500"
              />
              Remember me
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-purple-600 hover:bg-purple-500 font-semibold transition shadow-lg shadow-purple-600/20"
            >
              Enter Arena →
            </button>

          </form>

          <div className="mt-7 text-center text-sm text-gray-400">
            Don't have an account?{" "}
            <Link
              href="/register"
              className="text-blue-400 hover:text-blue-300 font-semibold"
            >
              Create Account
            </Link>
          </div>

        </div>

        <p className="text-center text-gray-600 text-xs mt-8">
          © 2026 LearnWise AI. Learn. Play. Level Up.
        </p>

      </div>
    </main>
  );
}
