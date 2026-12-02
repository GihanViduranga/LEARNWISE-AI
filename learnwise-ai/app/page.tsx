
import Link from "next/link";
import { Swords, Sparkles, ArrowRight } from "lucide-react";

export default function HomePage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#090714] px-5 text-white">
      <div className="max-w-xl text-center">
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-purple-500/15 text-purple-300">
          <Swords size={40} />
        </div>

        <p className="mb-4 flex items-center justify-center gap-2 text-sm text-purple-300">
          <Sparkles size={16} />
          YOUR PERSONAL LEARNING ARENA
        </p>

        <h1 className="text-4xl font-extrabold md:text-5xl">
          LEARNWISE <span className="text-purple-400">AI</span>
        </h1>

        <p className="mt-5 leading-7 text-gray-400">
          Learn smarter, challenge yourself, and level up your knowledge
          with AI-powered adaptive learning.
        </p>

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/login"
            className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 px-7 py-3 font-semibold hover:opacity-90"
          >
            Sign In <ArrowRight size={18} />
          </Link>

          <Link
            href="/register"
            className="rounded-xl border border-white/15 px-7 py-3 font-semibold hover:bg-white/5"
          >
            Create Account
          </Link>
        </div>
      </div>
    </main>
  );
}
