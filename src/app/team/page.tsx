 "use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AppHeader } from "@/components/layout/app-header";
import { Button } from "@/components/ui/button";

const initialMembers = [
  {
    name: "Arjun Sharma",
    email: "arjun.s@vanrakshak.ai",
    role: "Forest Guard",
    status: "Active",
    performance: "high",
  },
  {
    name: "Priya Patel",
    email: "p.patel@vanrakshak.ai",
    role: "Scientist",
    status: "Inactive",
    performance: "medium",
  },
  {
    name: "Rohan Das",
    email: "r.das@vanrakshak.ai",
    role: "Admin",
    status: "Active",
    performance: "medium",
  },
  {
    name: "Elena Gilbert",
    email: "e.gilbert@vanrakshak.ai",
    role: "Forest Guard",
    status: "Inactive",
    performance: "low",
  },
];

const upcomingShifts = [
  {
    day: "OCT 12",
    title: "Night Shift - Sector B",
    time: "08:00 PM - 04:00 AM",
  },
  {
    day: "OCT 13",
    title: "Wildlife Survey",
    time: "06:00 AM - 02:00 PM",
  },
];

export default function TeamPage() {
  const [members, setMembers] = useState(initialMembers);
  const [onlineCount, setOnlineCount] = useState(86);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      try {
        const parsedUser = JSON.parse(storedUser);
        setMembers((prev) => [
          {
            name: parsedUser.name + " (You)",
            email: parsedUser.email,
            role: parsedUser.role,
            status: "Active",
            performance: "high",
          },
          ...prev,
        ]);
        setOnlineCount((prev) => prev + 1);
      } catch (e) {
        console.error("Failed to parse user from local storage", e);
      }
    }
  }, []);

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-200">
      <AppHeader />

      <main className="mx-auto max-w-7xl space-y-5 p-4 sm:p-6">
        {/* Title + top stats */}
        <section className="space-y-4">
          <div>
            <h1 className="text-xl font-semibold text-slate-900 sm:text-2xl">
              Team Management
            </h1>
            <p className="text-sm text-slate-500">
              Orchestrate your forest conservation task force and security
              personnel.
            </p>
          </div>

          <div className="grid gap-3 text-xs sm:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-3 shadow-sm">
              <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-slate-500">
                Total Users
              </p>
              <p className="mt-1 text-2xl font-semibold text-slate-900 dark:text-white">
                1,248
              </p>
              <p className="mt-1 text-[11px] text-emerald-600">
                ↑12% from last month
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-3 shadow-sm">
              <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-slate-500">
                Online Now
              </p>
              <p className="mt-1 text-2xl font-semibold text-slate-900 dark:text-white">{onlineCount}</p>
              <p className="mt-1 text-[11px] text-emerald-600">
                Active in various sectors
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
              <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-slate-500">
                Pending Approvals
              </p>
              <p className="mt-1 text-2xl font-semibold text-amber-600">07</p>
              <button className="mt-1 text-[11px] font-medium text-sky-700">
                View verification queue
              </button>
            </div>
          </div>
        </section>

        {/* Directory + live field coverage + upcoming shifts */}
        <section className="grid gap-5 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1.1fr)]">
          {/* Member directory */}
          <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-sm sm:p-5">
            <div className="mb-3 flex items-center justify-between text-xs">
              <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
                Member Directory
              </h2>
              <div className="flex items-center gap-2">
                <button className="rounded-full bg-slate-100 dark:bg-slate-800 px-3 py-1 text-[11px] text-slate-600 dark:text-slate-300">
                  All Roles
                </button>
                <button className="rounded-full bg-slate-100 dark:bg-slate-800 px-3 py-1 text-[11px] text-slate-600 dark:text-slate-300">
                  Status
                </button>
              </div>
            </div>

            <div className="overflow-x-auto text-xs">
              <table className="min-w-full border-separate border-spacing-y-2">
                <thead className="text-[11px] uppercase tracking-[0.16em] text-slate-500">
                  <tr>
                    <th className="px-3 py-1 text-left">Name / Email</th>
                    <th className="px-3 py-1 text-left">Role</th>
                    <th className="px-3 py-1 text-left">Status</th>
                    <th className="px-3 py-1 text-left">Performance</th>
                    <th className="px-3 py-1 text-left">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {members.map((m) => (
                    <tr
                      key={m.email}
                      className="rounded-xl bg-slate-50 dark:bg-slate-950/50 text-slate-700 dark:text-slate-300 shadow-sm"
                    >
                      <td className="rounded-l-xl px-3 py-2">
                        <div className="flex items-center gap-2">
                          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-slate-200 text-[11px] font-semibold text-slate-700">
                            {m.name[0]}
                          </span>
                          <div>
                            <p className="text-xs font-medium text-slate-900 dark:text-slate-100">
                              {m.name}
                            </p>
                            <p className="text-[11px] text-slate-500">
                              {m.email}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-3 py-2">
                        <span
                          className={`inline-flex items-center rounded-full px-3 py-0.5 text-[11px] font-semibold ${
                            m.role === "Forest Guard"
                              ? "bg-emerald-50 text-emerald-700"
                              : m.role === "Admin"
                                ? "bg-amber-50 text-amber-700"
                                : "bg-violet-50 text-violet-700"
                          }`}
                        >
                          {m.role.toUpperCase()}
                        </span>
                      </td>
                      <td className="px-3 py-2 text-xs">
                        <span className="inline-flex items-center gap-1 text-[11px]">
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${
                              m.status === "Active"
                                ? "bg-emerald-500"
                                : "bg-slate-400"
                            }`}
                          />
                          {m.status}
                        </span>
                      </td>
                      <td className="px-3 py-2">
                        <div className="h-1.5 w-24 overflow-hidden rounded-full bg-slate-200">
                          <div
                            className={`h-full rounded-full ${
                              m.performance === "high"
                                ? "w-4/5 bg-emerald-500"
                                : m.performance === "medium"
                                  ? "w-2/3 bg-sky-500"
                                  : "w-1/3 bg-amber-500"
                            }`}
                          />
                        </div>
                      </td>
                      <td className="rounded-r-xl px-3 py-2 text-right">
                        <button className="text-lg text-slate-400" aria-label="More actions">
                          ⋮
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="mt-2 px-3 pb-1 text-[11px] text-slate-500">
                Showing 1–4 of 1,248 members
              </p>
            </div>
          </section>

          {/* Right column: field coverage + upcoming shifts */}
          <section className="space-y-4">
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-sm">
              <div className="mb-3 flex items-center justify-between text-xs">
                <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
                  Live Field Coverage
                </h2>
                <span className="rounded-full bg-slate-100 dark:bg-slate-800 px-2 py-0.5 text-[11px] text-slate-600 dark:text-slate-400">
                  Current sector: Western Range
                </span>
              </div>
              <div className="relative aspect-[4/3] rounded-xl bg-slate-900/90">
                {/* Simple dot map to echo design */}
                <div className="absolute inset-0">
                  <div className="absolute left-1/3 top-1/3 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-400" />
                  <div className="absolute left-2/3 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-sky-400" />
                  <div className="absolute left-1/2 top-2/3 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-500" />
                  <div className="absolute left-1/4 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-400" />
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 text-xs shadow-sm">
              <h2 className="mb-2 text-sm font-semibold text-slate-900 dark:text-white">
                Upcoming Shifts
              </h2>
              <ul className="space-y-2">
                {upcomingShifts.map((s) => (
                  <li
                    key={s.title}
                    className="flex items-center gap-3 rounded-xl bg-slate-50 px-3 py-2"
                  >
                    <div className="flex h-10 w-10 flex-col items-center justify-center rounded-lg bg-slate-900 text-[11px] font-semibold text-slate-50">
                      <span>{s.day.split(" ")[0]}</span>
                      <span className="text-[10px] text-slate-300">
                        {s.day.split(" ")[1]}
                      </span>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-slate-900 dark:text-slate-100">
                        {s.title}
                      </p>
                      <p className="text-[11px] text-slate-500">{s.time}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <Button
                variant="outline"
                size="sm"
                className="mt-3 h-8 w-full rounded-full px-3 text-[11px]"
              >
                View Full Calendar
              </Button>
            </div>
          </section>
        </section>
      </main>
    </div>
  );
}

