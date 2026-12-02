
import { redirect } from "next/navigation";
import Link from "next/link";
import {
  LayoutDashboard,
  Swords,
  BookOpen,
  Trophy,
  Target,
  Settings,
  Bell,
  Search,
  Flame,
  Zap,
  Star,
  ArrowUpRight,
  ChevronRight,
  Play,
  Clock3,
  LogOut,
  Sparkles,
  ShieldCheck,
  Brain,
  TrendingUp,
} from "lucide-react";

import connectDB from "@/lib/mongodb";
import User from "@/models/User";
import { getCurrentUserId } from "@/lib/auth";

// This dashboard uses request-time authentication and database data.
export const instant = false;

export default async function DashboardPage() {
  // 1. Verify authentication
  const userId = await getCurrentUserId();

  if (!userId) {
    redirect("/login");
  }

  // 2. Connect to MongoDB
  await connectDB();

  // 3. Get logged-in student
  const user = await User.findById(userId)
    .select("username email")
    .lean();

  if (!user) {
    redirect("/login");
  }

  const username = user.username || "Student";
  const email = user.email || "";
  const firstName = username.split(" ")[0];
  const initials = username.charAt(0).toUpperCase();

  return (
    <main className="min-h-screen bg-[#090714] text-white">

      <div className="flex min-h-screen">

        {/* SIDEBAR */}
        <aside className="hidden w-64 shrink-0 flex-col border-r border-white/[0.07] bg-[#0D0A1C] px-5 py-7 lg:flex">

          {/* Logo */}
          <Link href="/dashboard" className="mb-10 flex items-center gap-3">

            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-blue-600 shadow-lg shadow-violet-600/20">
              <Swords size={23} />
            </div>

            <div>
              <h1 className="text-lg font-bold">
                LearnWise <span className="text-blue-400">AI</span>
              </h1>

              <p className="text-[9px] uppercase tracking-[0.25em] text-gray-500">
                Learn. Play. Level Up.
              </p>
            </div>

          </Link>

          {/* Navigation */}
          <p className="mb-4 px-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-gray-500">
            Workspace
          </p>

          <nav className="flex-1 space-y-2">

            {[
              { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard, active: true },
              { label: "Battle Arena", href: "/arena", icon: Swords },
              { label: "Study Materials", href: "/study-materials", icon: BookOpen },
              { label: "Missions", href: "/missions", icon: Target },
              { label: "Achievements", href: "/achievements", icon: Trophy },
              { label: "Analytics", href: "/analytics", icon: TrendingUp },
              { label: "Settings", href: "/settings", icon: Settings },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm transition ${
                    item.active
                      ? "bg-violet-500/15 font-semibold text-violet-300 ring-1 ring-violet-500/20"
                      : "text-gray-400 hover:bg-white/[0.05] hover:text-white"
                  }`}
                >
                  <Icon size={18} />
                  {item.label}

                  {item.active && (
                    <span className="ml-auto h-1.5 w-1.5 rounded-full bg-violet-400" />
                  )}
                </Link>
              );
            })}

          </nav>

          {/* Sidebar promotion */}
          <div className="rounded-2xl border border-violet-400/20 bg-gradient-to-br from-violet-500/15 to-blue-500/10 p-4">

            <Sparkles className="mb-3 text-violet-300" size={22} />

            <h3 className="text-sm font-semibold">
              Ready for a challenge?
            </h3>

            <p className="mt-2 text-xs leading-5 text-gray-400">
              Enter the arena and test your knowledge.
            </p>

            <Link
              href="/arena"
              className="mt-4 flex items-center text-xs font-semibold text-violet-300 hover:text-white"
            >
              Start learning <ArrowUpRight size={14} className="ml-1" />
            </Link>

          </div>

          {/* Logout */}
          <form action="/api/auth/logout" method="POST">
            <button
              type="submit"
              className="mt-5 flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm text-gray-400 transition hover:bg-red-500/10 hover:text-red-400"
            >
              <LogOut size={18} />
              Sign Out
            </button>
          </form>

        </aside>

        {/* MAIN CONTENT */}
        <div className="min-w-0 flex-1">

          {/* TOP NAVIGATION */}
          <header className="sticky top-0 z-30 flex h-[76px] items-center justify-between border-b border-white/[0.07] bg-[#090714]/90 px-5 backdrop-blur-xl md:px-8">

            <div>
              <p className="text-xs text-gray-500">
                Your learning space
              </p>

              <h2 className="text-sm font-semibold">
                Student Dashboard
              </h2>
            </div>

            <div className="flex items-center gap-3">

              <button
                aria-label="Search"
                className="hidden rounded-xl border border-white/10 p-2.5 text-gray-400 hover:bg-white/5 sm:block"
              >
                <Search size={18} />
              </button>

              <button
                aria-label="Notifications"
                className="relative rounded-xl border border-white/10 p-2.5 text-gray-400 hover:bg-white/5"
              >
                <Bell size={18} />
                <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-blue-400" />
              </button>

              <div className="flex items-center gap-3 border-l border-white/10 pl-3">

                <div className="hidden text-right sm:block">
                  <p className="text-sm font-semibold">{username}</p>
                  <p className="max-w-36 truncate text-xs text-gray-500">
                    {email}
                  </p>
                </div>

                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-blue-500 font-bold">
                  {initials}
                </div>

              </div>

            </div>

          </header>

          {/* DASHBOARD BODY */}
          <div className="mx-auto max-w-[1500px] space-y-7 p-5 md:p-8">

            {/* WELCOME SECTION */}
            <section className="flex flex-col justify-between gap-5 md:flex-row md:items-end">

              <div>

                <p className="mb-3 flex items-center gap-2 text-xs font-semibold tracking-wider text-violet-300">
                  <Sparkles size={15} />
                  YOUR PERSONAL LEARNING ARENA
                </p>

                <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
                  Welcome back, {firstName}! 👋
                </h1>

                <p className="mt-3 text-sm text-gray-400">
                  Ready to challenge yourself and level up your knowledge?
                </p>

              </div>

              <Link
                href="/arena"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 px-5 py-3 text-sm font-semibold shadow-lg shadow-violet-600/20 transition hover:scale-[1.02]"
              >
                <Play size={17} fill="currentColor" />
                Start a Battle
              </Link>

            </section>

            {/* HERO CARD */}
            <section className="relative overflow-hidden rounded-3xl border border-violet-400/20 bg-gradient-to-br from-[#25134A] via-[#17143B] to-[#101B42] p-6 md:p-8">

              <div className="pointer-events-none absolute -right-20 -top-28 h-80 w-80 rounded-full bg-violet-500/20 blur-[90px]" />

              <div className="pointer-events-none absolute -bottom-24 right-[25%] h-60 w-60 rounded-full bg-blue-500/20 blur-[80px]" />

              <div className="relative grid gap-8 md:grid-cols-[1fr_auto] md:items-center">

                <div>

                  <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-violet-300/20 bg-violet-300/10 px-3 py-1.5 text-xs font-medium text-violet-200">
                    <Star size={13} />
                    PLAYER PROFILE
                  </div>

                  <h2 className="text-2xl font-bold md:text-3xl">
                    Your journey starts here.
                  </h2>

                  <p className="mt-3 max-w-xl text-sm leading-6 text-gray-300">
                    Complete quizzes, master new topics and earn experience
                    points as you build your learning streak.
                  </p>

                  <div className="mt-6 flex flex-wrap gap-3">

                    <Link
                      href="/study-materials"
                      className="rounded-xl bg-white px-5 py-3 text-sm font-semibold text-[#17112B] transition hover:bg-violet-100"
                    >
                      Explore Study Materials
                    </Link>

                    <Link
                      href="/missions"
                      className="rounded-xl border border-white/20 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                    >
                      View Missions
                    </Link>

                  </div>

                </div>

                <div className="relative mx-auto flex h-36 w-36 items-center justify-center rounded-full border border-violet-300/20 bg-violet-300/10 md:mr-8">

                  <div className="absolute inset-3 rounded-full border border-dashed border-violet-300/30" />

                  <div className="text-center">
                    <Swords className="mx-auto mb-2 text-violet-200" size={38} />
                    <p className="text-xs font-bold tracking-widest text-violet-200">
                      LEVEL 01
                    </p>
                    <p className="mt-1 text-[10px] text-gray-400">
                      ROOKIE
                    </p>
                  </div>

                </div>

              </div>

            </section>

            {/* STATISTICS */}
            <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">

              {[
                {
                  label: "Total Experience",
                  value: "0 XP",
                  note: "Start earning XP",
                  icon: Zap,
                  color: "text-blue-300",
                  bg: "bg-blue-400/10",
                },
                {
                  label: "Current Level",
                  value: "Level 01",
                  note: "Rookie rank",
                  icon: Trophy,
                  color: "text-violet-300",
                  bg: "bg-violet-400/10",
                },
                {
                  label: "Learning Streak",
                  value: "0 Days",
                  note: "Build your streak",
                  icon: Flame,
                  color: "text-orange-300",
                  bg: "bg-orange-400/10",
                },
                {
                  label: "Quizzes Completed",
                  value: "0",
                  note: "Your journey begins",
                  icon: Target,
                  color: "text-emerald-300",
                  bg: "bg-emerald-400/10",
                },
              ].map((stat) => {
                const Icon = stat.icon;

                return (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-white/[0.07] bg-[#100D20] p-5 transition hover:-translate-y-1 hover:border-violet-400/30"
                  >

                    <div className="flex items-center justify-between">
                      <div className={`rounded-xl p-2.5 ${stat.bg} ${stat.color}`}>
                        <Icon size={21} />
                      </div>

                      <ArrowUpRight size={16} className="text-gray-600" />
                    </div>

                    <p className="mt-5 text-2xl font-bold">
                      {stat.value}
                    </p>

                    <p className="mt-1 text-sm text-gray-400">
                      {stat.label}
                    </p>

                    <p className="mt-2 text-xs text-gray-600">
                      {stat.note}
                    </p>

                  </div>
                );
              })}

            </section>

            {/* LEVEL PROGRESS AND DAILY MISSIONS */}
            <section className="grid gap-5 xl:grid-cols-[1.15fr_0.85fr]">

              {/* Level Progress */}
              <div className="rounded-2xl border border-white/[0.07] bg-[#100D20] p-6">

                <div className="flex items-center justify-between">

                  <div>
                    <h3 className="font-semibold">
                      Level Progress
                    </h3>

                    <p className="mt-1 text-xs text-gray-500">
                      Your experience journey
                    </p>
                  </div>

                  <span className="rounded-lg bg-violet-500/10 px-3 py-1.5 text-xs font-semibold text-violet-300">
                    Level 01
                  </span>

                </div>

                <div className="mt-7 flex items-end justify-between">

                  <div>
                    <p className="text-3xl font-bold">
                      0 <span className="text-sm font-normal text-gray-500">XP</span>
                    </p>

                    <p className="mt-1 text-xs text-gray-500">
                      Earn XP by completing challenges
                    </p>
                  </div>

                  <p className="text-xs text-gray-400">
                    0 / 500 XP
                  </p>

                </div>

                <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/10">
                  <div className="h-full w-0 rounded-full bg-gradient-to-r from-violet-500 to-blue-400" />
                </div>

                <p className="mt-3 text-xs text-gray-500">
                  500 XP needed for the next level.
                </p>

              </div>

              {/* Daily Missions */}
              <div className="rounded-2xl border border-white/[0.07] bg-[#100D20] p-6">

                <div className="flex items-center justify-between">

                  <div>
                    <h3 className="font-semibold">
                      Daily Missions
                    </h3>

                    <p className="mt-1 text-xs text-gray-500">
                      Small steps. Big progress.
                    </p>
                  </div>

                  <Target className="text-violet-300" size={22} />

                </div>

                <div className="mt-6 space-y-5">

                  {[
                    { title: "Complete 2 quizzes", progress: 0, total: 2, reward: "+100 XP" },
                    { title: "Study for 30 minutes", progress: 0, total: 30, reward: "+150 XP" },
                    { title: "Answer 10 questions", progress: 0, total: 10, reward: "+75 XP" },
                  ].map((mission) => (

                    <div key={mission.title}>

                      <div className="flex justify-between gap-3 text-xs">

                        <span className="text-gray-300">
                          {mission.title}
                        </span>

                        <span className="whitespace-nowrap text-violet-300">
                          {mission.reward}
                        </span>

                      </div>

                      <div className="mt-2 flex items-center gap-3">

                        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/10">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-violet-500 to-blue-400"
                            style={{
                              width: `${(mission.progress / mission.total) * 100}%`,
                            }}
                          />
                        </div>

                        <span className="text-[10px] text-gray-500">
                          {mission.progress}/{mission.total}
                        </span>

                      </div>

                    </div>

                  ))}

                </div>

                <Link
                  href="/missions"
                  className="mt-6 flex items-center justify-between border-t border-white/[0.07] pt-4 text-xs font-semibold text-violet-300 hover:text-violet-200"
                >
                  View all missions
                  <ChevronRight size={15} />
                </Link>

              </div>

            </section>

            {/* QUICK ACTIONS */}
            <section>

              <div className="mb-4">
                <h3 className="font-semibold">
                  Quick Actions
                </h3>

                <p className="mt-1 text-xs text-gray-500">
                  Continue your learning journey
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">

                {[
                  {
                    title: "Quick Battle",
                    description: "Test your knowledge with a quick quiz.",
                    href: "/arena",
                    icon: Swords,
                    color: "text-violet-300",
                    bg: "bg-violet-500/10",
                  },
                  {
                    title: "Study Materials",
                    description: "Upload and organize your study documents.",
                    href: "/study-materials",
                    icon: BookOpen,
                    color: "text-blue-300",
                    bg: "bg-blue-500/10",
                  },
                  {
                    title: "Learning Analytics",
                    description: "Understand your learning performance.",
                    href: "/analytics",
                    icon: Brain,
                    color: "text-emerald-300",
                    bg: "bg-emerald-500/10",
                  },
                ].map((action) => {
                  const Icon = action.icon;

                  return (
                    <Link
                      key={action.title}
                      href={action.href}
                      className="group rounded-2xl border border-white/[0.07] bg-[#100D20] p-5 transition hover:-translate-y-1 hover:border-violet-400/30"
                    >

                      <div className={`mb-4 inline-flex rounded-xl p-3 ${action.bg} ${action.color}`}>
                        <Icon size={23} />
                      </div>

                      <div className="flex items-center justify-between">
                        <h4 className="font-semibold">
                          {action.title}
                        </h4>

                        <ArrowUpRight
                          size={17}
                          className="text-gray-500 transition group-hover:text-violet-300"
                        />
                      </div>

                      <p className="mt-2 text-xs leading-5 text-gray-500">
                        {action.description}
                      </p>

                    </Link>
                  );
                })}

              </div>

            </section>

            {/* RECENT ACTIVITY */}
            <section className="rounded-2xl border border-white/[0.07] bg-[#100D20] p-6">

              <div className="flex items-center justify-between">

                <div>
                  <h3 className="font-semibold">
                    Recent Learning Activity
                  </h3>

                  <p className="mt-1 text-xs text-gray-500">
                    Your latest learning sessions
                  </p>
                </div>

                <Clock3 size={20} className="text-gray-500" />

              </div>

              <div className="py-10 text-center">

                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-500/10 text-violet-300">
                  <BookOpen size={25} />
                </div>

                <h4 className="text-sm font-semibold">
                  No learning activity yet
                </h4>

                <p className="mx-auto mt-2 max-w-sm text-xs leading-5 text-gray-500">
                  Your completed quizzes and revision sessions will appear here.
                  Start your first battle to begin tracking your progress.
                </p>

                <Link
                  href="/arena"
                  className="mt-5 inline-flex items-center gap-2 rounded-xl border border-violet-400/20 bg-violet-500/10 px-4 py-2.5 text-xs font-semibold text-violet-300 transition hover:bg-violet-500/20"
                >
                  Start your first battle
                  <ArrowUpRight size={14} />
                </Link>

              </div>

            </section>

            {/* FOOTER */}
            <footer className="pb-4 text-center text-xs text-gray-600">
              © 2026 LearnWise AI. Learn. Play. Level Up.
            </footer>

          </div>

        </div>

      </div>

    </main>
  );
}
