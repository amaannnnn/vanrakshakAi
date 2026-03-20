"use client";

import Image from "next/image";
import Link from "next/link";
import dynamic from "next/dynamic";
import { AppHeader } from "@/components/layout/app-header";
import { Button } from "@/components/ui/button";
import { CameraStreamPlayer } from "@/components/cameras/CameraStreamPlayer";

const InteractiveMap = dynamic(
  () => import("@/components/dashboard/InteractiveMap"),
  { ssr: false }
);

const API = "http://localhost:5000/api";

type Camera = {
  id: string;
  title?: string;
  zone: string;
  spec?: string;
  status: string;
  type?: string;
  thermal?: boolean;
  src?: string;
  streamUrl?: string;
};

type Alert = {
  id: string | number;
  time: string;
  title: string;
  description: string;
  icon: string;
  status: string;
  actions?: string[];
};

const metrics = [
  {
    label: "Poaching Risk",
    value: "12%",
    trend: "↓4%",
    color: "red",
    bar: 12,
  },
  {
    label: "Animal Activity",
    value: "High",
    trend: "↑18%",
    color: "blue",
    bar: 78,
  },
  {
    label: "Humidity Index",
    value: "78%",
    trend: "Optimal",
    color: "blue",
    bar: 78,
  },
  {
    label: "Forest Fire Index",
    value: "Low",
    trend: "Stable",
    color: "orange",
    bar: 18,
  },
];

import { useEffect, useState } from "react";

export default function DashboardPage() {
  const [cameras, setCameras] = useState<Camera[]>([]);
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [camsRes, alertsRes] = await Promise.all([
          fetch(`${API}/cameras`),
          fetch(`${API}/alerts`),
        ]);

        if (camsRes.ok) {
          const camsData = await camsRes.json();
          // Map DB schema to UI schema expectations
          const mappedCams = camsData.map((c: any) => ({
            ...c,
            title: c.zone,
            spec: c.signal ? `Signal: ${c.signal}` : "1080p",
            type: c.status,
            thermal: c.id === "CAM-03", // Hardcode for demo aesthetic
            src: `/cam ${c.id.slice(-1)} bg.jpg`, // Assume images named "cam 1 bg.jpg"
            streamUrl: c.status === "LIVE" ? "https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8" : undefined,
          }));
          setCameras(mappedCams);
        }

        if (alertsRes.ok) {
          const alertsData = await alertsRes.json();
          const mappedAlerts = alertsData.map((a: any) => ({
            ...a,
            time: new Date(a.time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            icon: a.icon || "⚠",
            actions: a.status === 'New' ? ["Acknowledge", "Dismiss"] : ["View Location"],
          }));
          setAlerts(mappedAlerts);
        }
      } catch (error) {
        console.error("Failed to fetch live data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
    // Set up polling every 10 seconds for live feel
    const interval = setInterval(fetchData, 10000);
    return () => clearInterval(interval);
  }, []);
  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-200">
      <AppHeader />

      <main className="mx-auto max-w-7xl space-y-6 p-4 sm:p-6">
        {/* Title & status pills */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-xl font-semibold text-slate-900 dark:text-white sm:text-2xl">
              Vibrant Sanctuary Monitor
            </h1>
            <p className="mt-0.5 text-xs text-slate-500">
              Real-time overview of forest health, live feeds, and active alerts.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-2.5 py-1 font-medium text-emerald-700">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              System Health: Excellent
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-100 px-2.5 py-1 font-medium text-sky-700">
              <svg
                className="h-3.5 w-3.5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                />
              </svg>
              Live Sync
            </span>
          </div>
        </div>

        {/* Metric cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {metrics.map((m) => (
            <div
              key={m.label}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium uppercase tracking-wide text-slate-500">
                  {m.label}
                </span>
              </div>
              <p className="mt-2 text-2xl font-semibold text-slate-900 dark:text-white">
                {m.value}{" "}
                <span className="text-sm font-normal text-slate-500">
                  {m.trend}
                </span>
              </p>
              <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                <div
                  className={`h-full rounded-full ${m.color === "red"
                      ? "bg-red-500"
                      : m.color === "orange"
                        ? "bg-orange-500"
                        : "bg-sky-500"
                    }`}
                  style={{ width: `${m.bar}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Live monitoring + alerts + map */}
        <section className="grid gap-6 lg:grid-cols-3">
          {/* Live Monitoring */}
          <section className="lg:col-span-2 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-sm sm:p-5">
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-sky-100 text-sky-600">
                  <svg
                    className="h-4 w-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
                    />
                  </svg>
                </span>
                <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
                  Live Monitoring
                </h2>
              </div>
              <Link href="/cameras">
                <Button size="sm" variant="outline" className="text-xs border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800">
                  View Cameras
                </Button>
              </Link>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {cameras.map((cam) => (
                <div
                  key={cam.id}
                  className="relative aspect-video overflow-hidden rounded-xl bg-slate-900"
                >
                  <CameraStreamPlayer
                    url={cam.streamUrl || ""}
                    fallbackImage={cam.src}
                    isOffline={false}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
                  <span
                    className={`absolute left-2 top-2 rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase ${cam.thermal ? "bg-sky-600 text-white" : "bg-red-600 text-white"
                      }`}
                  >
                    {cam.type}
                  </span>
                  <div className="absolute bottom-2 left-2 text-white">
                    <p className="text-sm font-semibold">{cam.title}</p>
                    <p className="text-[11px] text-slate-300">
                      {cam.id} • {cam.spec}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Active Alerts */}
          <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-sm sm:p-5">
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-100 text-amber-600">
                  <svg
                    className="h-4 w-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
                    />
                  </svg>
                </span>
                <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
                  Active Alerts
                </h2>
              </div>
              <span className="rounded-full bg-red-100 px-2 py-0.5 text-xs font-semibold text-red-700">
                3 NEW
              </span>
            </div>
            <ul className="space-y-3 text-sm">
              {alerts.map((a) => (
                <li
                  key={a.id}
                  className="rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-950/50 p-3"
                >
                  <div className="flex items-start gap-2">
                    <span className="text-base" aria-hidden>
                      {a.icon}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="font-semibold text-slate-900 dark:text-slate-100">{a.title}</p>
                      <p className="text-[11px] text-slate-500">({a.time})</p>
                      <p className="mt-1 text-xs text-slate-600">{a.description || (a as any).desc}</p>
                      <div className="mt-2 flex flex-wrap gap-1">
                        {a.actions.map((action) => (
                          <Button
                            key={action}
                            size="sm"
                            variant={action === "Dismiss" ? "ghost" : "outline"}
                            className="h-7 text-[11px]"
                          >
                            {action}
                          </Button>
                        ))}
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        </section>

        {/* Sanctuary Topography */}
        <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 p-4 text-xs">
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-100 text-emerald-600">
                <svg
                  className="h-4 w-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"
                  />
                </svg>
              </span>
              <div>
                <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
                  Sanctuary Topography
                </h2>
                <p className="text-[11px] text-slate-500">
                  Regional coverage area overview
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 text-xs">
              <span className="flex gap-1">
                {["R1", "R2", "R3"].map((r) => (
                  <span
                    key={r}
                    className="flex h-6 w-6 items-center justify-center rounded-full bg-sky-100 font-medium text-sky-700"
                  >
                    {r.slice(-1)}
                  </span>
                ))}
              </span>
              <span className="text-slate-500">3 Rangers Active</span>
            </div>
          </div>
          <div className="relative h-96 w-full bg-slate-100 dark:bg-slate-900 rounded-b-2xl overflow-hidden z-0">
            <InteractiveMap />
          </div>
        </section>
      </main>
    </div>
  );
}


