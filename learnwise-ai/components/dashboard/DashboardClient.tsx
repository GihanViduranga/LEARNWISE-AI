"use client";

type Props = {
  username: string;
  email: string;
};

export default function DashboardClient({ username, email }: Props) {
  return (
    <main className="min-h-screen bg-[#090714] p-10 text-white">
      <h1 className="text-3xl font-bold">
        Welcome back, {username}!
      </h1>

      <p className="mt-3 text-gray-400">{email}</p>
    </main>
  );
}