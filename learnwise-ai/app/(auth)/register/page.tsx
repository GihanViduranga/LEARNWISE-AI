
"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import {
  Swords,
  Eye,
  EyeOff,
  User,
  Mail,
  Lock,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const router = useRouter();

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");
    const [successMessage, setSuccessMessage] = useState("");   

    const [formData, setFormData] = useState({
        username: "",
        email: "",
        password: "",
        confirmPassword: "",
    });

    const [error, setError] = useState("");

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({
        ...formData,
        [e.target.name]: e.target.value,
        });
        setError("");
    };

  
    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setErrorMessage("");
    setSuccessMessage("");

    if (formData.password.length < 8) {
        setErrorMessage("Password must contain at least 8 characters.");
        return;
    }

    if (formData.password !== formData.confirmPassword) {
        setErrorMessage("Passwords do not match.");
        return;
    }

    try {
        setIsSubmitting(true);

        const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
        });

        const data = await response.json();

        if (!response.ok) {
        setErrorMessage(data.message || "Registration failed.");
        return;
        }

        setSuccessMessage("Account created successfully!");

        setTimeout(() => {
        router.push("/login");
        }, 1500);

    } catch (error) {
        setErrorMessage("Unable to connect to the server.");
    } finally {
        setIsSubmitting(false);
    }
    };


  const inputClass =
    "w-full bg-[#0B0718] border border-purple-500/20 rounded-xl py-3 pl-11 pr-4 text-white placeholder:text-gray-600 outline-none transition focus:border-purple-500 focus:ring-1 focus:ring-purple-500";

  return (
    <main className="min-h-screen bg-[#0B0718] text-white flex items-center justify-center px-4 py-10">

      <div className="w-full max-w-md">

        {/* Logo */}
        <div className="text-center mb-8">

          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-purple-600/20 border border-purple-500/40 mb-4">
            <Swords className="w-8 h-8 text-purple-400" />
          </div>

          <h1 className="text-3xl font-bold tracking-wide">
            LEARNWISE <span className="text-purple-500">AI</span>
          </h1>

          <p className="text-gray-400 mt-2 text-sm">
            Your adventure starts here
          </p>

        </div>

        {/* Register Card */}
        <div className="bg-[#17102B] border border-purple-500/20 rounded-2xl p-7 sm:p-8 shadow-2xl shadow-purple-900/10">

          <div className="mb-7">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="w-5 h-5 text-purple-400" />

              <h2 className="text-2xl font-bold">
                Create Account
              </h2>
            </div>

            <p className="text-gray-400 text-sm">
              Join the Knowledge Arena and start leveling up.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">

            {/* Player Name */}
            <div>
              <label className="block text-sm font-medium mb-2">
                Player Name
              </label>

              <div className="relative">
                <User className="absolute left-3.5 top-3.5 w-5 h-5 text-gray-500" />

                <input
                  type="text"
                  name="username"
                  value={formData.username}
                  onChange={handleChange}
                  placeholder="Enter your player name"
                  required
                  minLength={3}
                  className={inputClass}
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium mb-2">
                Email Address
              </label>

              <div className="relative">
                <Mail className="absolute left-3.5 top-3.5 w-5 h-5 text-gray-500" />

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="player@example.com"
                  required
                  className={inputClass}
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium mb-2">
                Password
              </label>

              <div className="relative">
                <Lock className="absolute left-3.5 top-3.5 w-5 h-5 text-gray-500" />

                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Create a password"
                  required
                  minLength={8}
                  className={inputClass}
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-3.5 text-gray-500 hover:text-white"
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? (
                    <EyeOff className="w-5 h-5" />
                  ) : (
                    <Eye className="w-5 h-5" />
                  )}
                </button>
              </div>
            </div>

            {/* Confirm Password */}
            <div>
              <label className="block text-sm font-medium mb-2">
                Confirm Password
              </label>

              <div className="relative">
                <ShieldCheck className="absolute left-3.5 top-3.5 w-5 h-5 text-gray-500" />

                <input
                  type={showConfirmPassword ? "text" : "password"}
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="Confirm your password"
                  required
                  className={inputClass}
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowConfirmPassword(!showConfirmPassword)
                  }
                  className="absolute right-3.5 top-3.5 text-gray-500 hover:text-white"
                  aria-label="Toggle confirm password visibility"
                >
                  {showConfirmPassword ? (
                    <EyeOff className="w-5 h-5" />
                  ) : (
                    <Eye className="w-5 h-5" />
                  )}
                </button>
              </div>
            </div>

            {/* Error Message */}
            {errorMessage && (
              <div className="bg-red-500/10 border border-red-500/30 text-red-400 text-sm rounded-lg p-3">
                {errorMessage}
              </div>
            )}

            {/* Success Message */}
            {successMessage && (
              <div className="bg-green-500/10 border border-green-500/30 text-green-400 text-sm rounded-lg p-3">
                {successMessage}
              </div>
            )}

            {/* Terms */}
            <div className="flex items-start gap-2 text-xs text-gray-400">
              <input
                type="checkbox"
                required
                className="mt-0.5 accent-purple-500"
              />

              <p>
                I agree to the Terms of Service and Privacy Policy.
              </p>
            </div>

            {/* Submit */}
            <button type="submit" disabled={isSubmitting}>
                {isSubmitting ? "Creating Account..." : "Create Account"}
            </button>

          </form>

          {/* Login Link */}
          <div className="mt-7 text-center text-sm text-gray-400">
            Already have an account?{" "}

            <Link
              href="/login"
              className="text-blue-400 hover:text-blue-300 font-semibold transition"
            >
              Login
            </Link>
          </div>

        </div>

        {/* Footer */}
        <p className="text-center text-gray-600 text-xs mt-8">
          © 2026 LearnWise AI. Learn. Play. Level Up.
        </p>

      </div>
    </main>
  );
}
