 "use client";

import Link from "next/link";
import { AppHeader } from "@/components/layout/app-header";
import { Button } from "@/components/ui/button";
import { ActivityChart } from "@/components/reports/ActivityChart";
import { ZoneAlertsChart } from "@/components/reports/ZoneAlertsChart";

const logs = [
  {
    time: "14:23:45",
    species: "Bengal Tiger",
    location: "Sector 4-G (Near River)",
    confidence: 98,
    status: "Verified",
    statusColor: "emerald",
    action: "View Snapshot",
    actionType: "link",
  },
  {
    time: "13:10:12",
    species: "Asian Elephant",
    location: "Sector 12-A (Eastern Pass)",
    confidence: 85,
    status: "Monitoring",
    statusColor: "sky",
    action: "View Snapshot",
    actionType: "link",
  },
  {
    time: "12:45:00",
    species: "Unidentified Movement",
    location: "Sector 2-B (Perimeter)",
    confidence: 82,
    status: "Low Confidence",
    statusColor: "amber",
    action: "Investigate",
    actionType: "link",
  },
  {
    time: "11:32:18",
    species: "Indian Rhinoceros",
    location: "Sector 8-C (Wetlands)",
    confidence: 94,
    status: "Verified",
    statusColor: "emerald",
    action: "View Snapshot",
    actionType: "link",
  },
  {
    time: "09:15:44",
    species: "Suspicious Vehicle",
    location: "West Boundary Road",
    confidence: 99,
    status: "Immediate Alert",
    statusColor: "red",
    action: "Dispatch Rangers",
    actionType: "primary",
  },
];

export default function ReportsPage() {
  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-200">
      <AppHeader />

      <main className="mx-auto max-w-7xl space-y-5 p-4 sm:p-6">
        {/* Title + tabs */}
        <section className="space-y-4">
          <div>
            <h1 className="text-xl font-semibold text-slate-900 dark:text-white sm:text-2xl">
              Activity Reports
            </h1>
            <p className="text-sm text-slate-500">
              Comprehensive monitoring logs from the forest grid surveillance
              units.
            </p>
          </div>

          <div className="flex gap-4 text-xs">
            <button className="border-b-2 border-sky-500 pb-1.5 font-semibold text-sky-700">
              Daily
            </button>
            <button className="pb-1.5 text-slate-500 hover:text-slate-700">
              Weekly
            </button>
            <button className="pb-1.5 text-slate-500 hover:text-slate-700">
              Monthly
            </button>
          </div>

          {/* Summary cards */}
          <div className="grid gap-3 text-xs sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
              <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-slate-500">
                Total Sightings
              </p>
              <p className="mt-1 text-2xl font-semibold text-slate-900 dark:text-white">
                1,284
              </p>
              <p className="mt-1 text-[11px] text-emerald-600">
                ↑12.5% from yesterday
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
              <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-slate-500">
                Active Alerts
              </p>
              <p className="mt-1 text-2xl font-semibold text-slate-900 dark:text-white">12</p>
              <p className="mt-1 text-[11px] text-amber-600">
                ↓2 resolved recently
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
              <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-slate-500">
                Poaching Risk
              </p>
              <p className="mt-1 text-xl font-semibold text-slate-900 dark:text-white">Low</p>
              <p className="mt-1 text-[11px] text-slate-500">
                Stable for 48h
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
              <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-slate-500">
                Drone Coverage
              </p>
              <p className="mt-1 text-2xl font-semibold text-slate-900 dark:text-white">
                94.2%
              </p>
              <p className="mt-1 text-[11px] text-emerald-600">
                2 units added today
              </p>
            </div>
          </div>
        </section>

        {/* Charts Section */}
        <section className="grid gap-5 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
          {/* Main Activity Trends */}
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-sm sm:p-5 flex flex-col min-h-[300px]">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
                  Activity Trends
                </h2>
                <p className="text-[11px] text-slate-500">Sightings vs Alerts (7 days)</p>
              </div>
              <div className="flex items-center gap-3 text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                <span className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-sky-500" />
                  Sightings
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-red-500" />
                  Alerts
                </span>
              </div>
            </div>
            <div className="flex-1 w-full relative min-h-[220px]">
              <div className="absolute inset-0">
                <ActivityChart />
              </div>
            </div>
          </div>

          {/* Zone Alerts Make-up */}
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-sm sm:p-5 flex flex-col min-h-[300px]">
             <div className="mb-4">
                <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
                  Alerts by Zone
                </h2>
                <p className="text-[11px] text-slate-500">High frequency sectors</p>
              </div>
              <div className="flex-1 w-full relative min-h-[220px]">
                <div className="absolute inset-0">
                  <ZoneAlertsChart />
                </div>
              </div>
          </div>
        </section>

        {/* Detailed Activity Logs */}
        <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-sm sm:p-5">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-3">
              <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
                Detailed Activity Logs
              </h2>
              <div className="flex items-center gap-1 rounded-full bg-slate-100 dark:bg-slate-800 px-3 py-1 text-[11px] text-slate-600 dark:text-slate-300">
                <span>Oct 24, 2023 – Oct 25, 2023</span>
              </div>
            </div>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                className="h-8 rounded-full px-3 text-[11px]"
              >
                CSV
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="h-8 rounded-full px-3 text-[11px]"
              >
                PDF
              </Button>
            </div>
          </div>

          <div className="overflow-x-auto text-xs">
            <table className="min-w-full border-separate border-spacing-y-2">
              <thead className="text-[11px] uppercase tracking-[0.16em] text-slate-500">
                <tr>
                  <th className="px-3 py-1 text-left">Time</th>
                  <th className="px-3 py-1 text-left">Animal Species</th>
                  <th className="px-3 py-1 text-left">Location (Grid)</th>
                  <th className="px-3 py-1 text-left">Detection Confidence</th>
                  <th className="px-3 py-1 text-left">Status</th>
                  <th className="px-3 py-1 text-left">Actions</th>
                </tr>
              </thead>
              <tbody>
                {logs.map((log) => (
                  <tr
                    key={log.time + log.species}
                    className="rounded-xl bg-slate-50 dark:bg-slate-950/50 text-slate-700 dark:text-slate-300 shadow-sm"
                  >
                    <td className="rounded-l-xl px-3 py-2 font-mono text-[11px] text-slate-600">
                      {log.time}
                    </td>
                    <td className="px-3 py-2 text-xs font-semibold text-sky-700">
                      {log.species}
                    </td>
                    <td className="px-3 py-2 text-xs">{log.location}</td>
                    <td className="px-3 py-2">
                      <div className="flex items-center gap-2">
                        <div className="h-1.5 w-20 overflow-hidden rounded-full bg-slate-200">
                          <div
                            className="h-full rounded-full bg-emerald-500"
                            style={{ width: `${log.confidence}%` }}
                          />
                        </div>
                        <span className="text-[11px] font-medium text-slate-800 dark:text-slate-200">
                          {log.confidence}%
                        </span>
                      </div>
                    </td>
                    <td className="px-3 py-2">
                      <span
                        className={`inline-flex items-center rounded-full px-3 py-0.5 text-[11px] font-semibold ${
                          log.statusColor === "emerald"
                            ? "bg-emerald-50 text-emerald-700"
                            : log.statusColor === "sky"
                              ? "bg-sky-50 text-sky-700"
                              : log.statusColor === "amber"
                                ? "bg-amber-50 text-amber-700"
                                : "bg-red-50 text-red-700"
                        }`}
                      >
                        {log.status}
                      </span>
                    </td>
                    <td className="rounded-r-xl px-3 py-2 text-right">
                      {log.actionType === "primary" ? (
                        <Button
                          size="sm"
                          className="h-7 rounded-full px-3 text-[11px]"
                        >
                          {log.action}
                        </Button>
                      ) : (
                        <button className="text-[11px] font-semibold text-sky-700">
                          {log.action}
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="mt-3 flex items-center justify-between text-[11px] text-slate-500">
              <span>Showing 1–5 of 1,284 entries</span>
              <div className="flex items-center gap-1">
                <button className="flex h-7 w-7 items-center justify-center rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs">
                  1
                </button>
                <button className="flex h-7 w-7 items-center justify-center rounded-full border border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/50 text-xs text-slate-500">
                  2
                </button>
                <button className="flex h-7 w-7 items-center justify-center rounded-full border border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/50 text-xs text-slate-500">
                  3
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Footer row */}
        <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 dark:border-slate-800 pt-3 text-[11px] text-slate-500">
          <span>
            VanRakshak AI — Advanced Forest Monitoring System
          </span>
          <div className="flex flex-wrap gap-3">
            <button className="hover:text-slate-700">Privacy Policy</button>
            <button className="hover:text-slate-700">Compliance</button>
            <button className="hover:text-slate-700">API Documentation</button>
            <button className="hover:text-slate-700">Support</button>
          </div>
        </footer>
      </main>
    </div>
  );
}

