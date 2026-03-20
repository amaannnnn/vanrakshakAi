 "use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AppHeader } from "@/components/layout/app-header";
import { Button } from "@/components/ui/button";
import { CameraStreamPlayer } from "@/components/cameras/CameraStreamPlayer";
const cameraCards = [
  {
    id: "CAM-01",
    zone: "Zone A1: Buffer North",
    status: "LIVE",
    battery: "99%",
    signal: "Strong",
    src: "/cam 1 bg.jpg",
    streamUrl: "https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8",
  },
  {
    id: "CAM-02",
    zone: "Zone B4: Elephant Corridor",
    status: "LIVE",
    battery: "45%",
    signal: "Med",
    src: "/Camera Feed 2.jpg",
  },
  {
    id: "CAM-03",
    zone: "Zone C2: Watering Hole",
    status: "LIVE",
    battery: "88%",
    signal: "Solar",
    src: "/Camera Feed 3.jpg",
  },
  {
    id: "CAM-04",
    zone: "Zone D1: Dense Scrub",
    status: "OFFLINE",
    lastSeen: "2 hrs ago",
    src: "/Camera Feed 4.jpg",
  },
  {
    id: "CAM-05",
    zone: "Zone E2: South Ridge",
    status: "LIVE",
    battery: "8%",
    signal: "",
    src: "/Camera Feed 5.jpg",
  },
  {
    id: "CAM-06",
    zone: "Zone F1: Boundary Entry",
    status: "LIVE",
    battery: "100%",
    signal: "",
    src: "/Camera Feed 6.jpg",
    streamUrl: "https://d2zihajmogu5jn.cloudfront.net/bipbop-advanced/bipbop_16x9_variant.m3u8",
  },
];

const deviceHealth = [
  {
    id: "VR-A1-001",
    location: "Buffer North Trail",
    status: "Online",
    battery: "High",
    storage: "Normal",
  },
  {
    id: "VR-B4-012",
    location: "Elephant Corridor",
    status: "Online",
    battery: "Medium",
    storage: "Normal",
  },
  {
    id: "VR-E2-009",
    location: "South Ridge Pass",
    status: "Warning",
    battery: "Low",
    storage: "High",
  },
];

const systemLog = [
  {
    icon: "⚠",
    title: "Motion Detected (Heavy)",
    desc: "Zone B4 • ID: VR-B4-012 92 mins ago",
  },
  {
    icon: "⬆",
    title: "Firmware Updated",
    desc: "8 cameras updated successfully 1h ago",
  },
  {
    icon: "🔋",
    title: "Low Power Warning",
    desc: "Zone E2 • ID: VR-E2-009 64 mins ago",
  },
];

export default function CamerasPage() {
  const [detectedAnimal, setDetectedAnimal] = useState<{
    species: string;
    confidence: number;
    time: string;
    location: string;
    image: string;
  } | null>(null);

  useEffect(() => {
    // Simulate periodic animal detection
    const interval = setInterval(() => {
      setDetectedAnimal((prev) => {
        if (!prev) {
          return {
            species: "Bengal Tiger",
            confidence: 94.2,
            time: "Just now",
            location: "Zone B4: Elephant Corridor",
            image: "/tiger-hero.jpg",
          };
        }
        return prev;
      });
    }, 10000); // Check every 10 seconds

    // Initial detection quickly for demo purposes
    const timer = setTimeout(() => {
      setDetectedAnimal({
        species: "Bengal Tiger",
        confidence: 94.2,
        time: "Just now",
        location: "Zone B4: Elephant Corridor",
        image: "/tiger-hero.jpg",
      });
    }, 4000);

    return () => {
      clearInterval(interval);
      clearTimeout(timer);
    };
  }, []);

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-200">
      <AppHeader />

      <main className="mx-auto max-w-7xl space-y-5 p-4 sm:p-6">
        {/* Title + topline stats */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h1 className="text-xl font-semibold text-slate-900 dark:text-white sm:text-2xl">
                Camera Fleet Management
              </h1>
              <p className="text-xs text-slate-500 sm:text-sm">
                Real-time surveillance monitoring for the Western Ghats Reserve.
              </p>
            </div>
          </div>

          <div className="grid gap-3 text-xs sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-3 shadow-sm">
              <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-slate-500">
                Active Units
              </p>
              <p className="mt-1 text-2xl font-semibold text-slate-900 dark:text-white">
                124{" "}
                <span className="text-sm font-normal text-slate-500">
                  / 130
                </span>
              </p>
              <p className="mt-1 text-[11px] text-emerald-600">↑2% vs last week</p>
            </div>
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-3 shadow-sm">
              <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-slate-500">
                Uptime
              </p>
              <p className="mt-1 text-2xl font-semibold text-slate-900 dark:text-white">
                99.8%
              </p>
              <p className="mt-1 text-[11px] text-emerald-600">
                Healthy network
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-3 shadow-sm">
              <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-slate-500">
                Battery Alerts
              </p>
              <p className="mt-1 text-2xl font-semibold text-amber-600">04</p>
              <p className="mt-1 text-[11px] text-amber-600">
                Requires attention
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-3 shadow-sm">
              <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-slate-500">
                AI Events
              </p>
              <p className="mt-1 text-2xl font-semibold text-slate-900 dark:text-white">1,248</p>
              <p className="mt-1 text-[11px] text-slate-500">
                Last 24 hours
              </p>
            </div>
          </div>
        </section>

        {/* Live stream matrix + deployment map + side log */}
        <section className="grid gap-5 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1.1fr)]">
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs">
              <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
                Live Stream Matrix
              </h2>
              <div className="flex items-center gap-2">
                <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] text-slate-600">
                  Grid
                </span>
                <span className="rounded-full px-2 py-0.5 text-[11px] text-slate-400">
                  List
                </span>
              </div>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              {cameraCards.map((cam) => (
                <div
                  key={cam.id}
                  className="relative h-48 sm:h-56 overflow-hidden rounded-xl bg-slate-900 shadow-sm"
                >
                  <CameraStreamPlayer
                    url={cam.streamUrl || ""}
                    fallbackImage={cam.src}
                    isOffline={cam.status === "OFFLINE"}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />
                  <span
                    className={`absolute left-3 top-3 rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase ${
                      cam.status === "OFFLINE"
                        ? "bg-slate-800 text-slate-100"
                        : "bg-red-600 animate-pulse text-white shadow-[0_0_8px_rgba(220,38,38,0.8)]"
                    }`}
                  >
                    {cam.status}
                  </span>
                  <div className="absolute bottom-3 left-3 text-white pointer-events-none">
                    <p className="text-sm font-semibold">{cam.zone}</p>
                    <p className="text-xs text-slate-200">
                      {cam.id} •{" "}
                      {cam.status === "OFFLINE"
                        ? `Last seen: ${cam.lastSeen}`
                        : `${cam.battery}${cam.signal ? ` • ${cam.signal}` : ""}`}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            {/* Detected animal section */}
            <section className="relative overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm flex flex-col">
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 px-4 py-2 text-xs">
                <h2 className="text-sm font-semibold text-slate-900 dark:text-white flex items-center gap-2">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                  </span>
                  Detected Animal
                </h2>
                <Button
                  variant="outline"
                  size="sm"
                  className="h-7 rounded-full px-3 text-[11px]"
                  onClick={() => setDetectedAnimal(null)}
                >
                  Clear Info
                </Button>
              </div>
              <div className="relative flex-1 w-full bg-slate-900 flex items-center justify-center min-h-[250px] aspect-[4/3]">
                {detectedAnimal ? (
                  <>
                    <Image
                      src={detectedAnimal.image}
                      alt={detectedAnimal.species}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 40vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
                    <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end text-white">
                      <div>
                        <p className="text-lg font-bold text-white drop-shadow-md">{detectedAnimal.species}</p>
                        <p className="text-xs text-slate-200 drop-shadow-md">{detectedAnimal.location}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-[10px] uppercase tracking-wider text-emerald-400 font-semibold">{detectedAnimal.confidence}% Match</p>
                        <p className="text-xs text-slate-300">{detectedAnimal.time}</p>
                      </div>
                    </div>
                    {/* Bounding box mock */}
                    <div className="absolute top-[20%] left-[30%] w-[40%] h-[50%] border-2 border-emerald-500 border-dashed rounded-lg shadow-[0_0_15px_rgba(16,185,129,0.5)]">
                      <div className="absolute -top-6 left-0 bg-emerald-500 text-white text-[10px] px-2 py-0.5 rounded shadow whitespace-nowrap">
                        {detectedAnimal.species} {detectedAnimal.confidence}%
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="text-center p-6 flex flex-col items-center justify-center h-full w-full">
                    <div className="relative w-16 h-16 mb-4">
                       <div className="absolute inset-0 rounded-full border-2 border-slate-700"></div>
                       <div className="absolute inset-0 rounded-full border-2 border-emerald-500 border-t-transparent animate-spin"></div>
                       <div className="absolute inset-0 flex items-center justify-center text-emerald-500">
                         <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12h3"/><path d="M19 12h3"/><path d="M12 2v3"/><path d="M12 19v3"/><circle cx="12" cy="12" r="7"/></svg>
                       </div>
                    </div>
                    <p className="text-sm text-slate-400 animate-pulse">Scanning live feeds...</p>
                    <p className="text-xs text-slate-500 mt-1">AI models analyzing zones A-F</p>
                  </div>
                )}
              </div>
            </section>

            {/* Recent system log */}
            <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 text-xs shadow-sm">
              <div className="mb-2 flex items-center justify-between">
                <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
                  Recent System Log
                </h2>
                <Button
                  variant="outline"
                  size="sm"
                  className="h-7 rounded-full px-3 text-[11px]"
                >
                  View All Logs
                </Button>
              </div>
              <ul className="space-y-2">
                {systemLog.map((item) => (
                  <li
                    key={item.title}
                    className="flex items-start gap-2 rounded-xl bg-slate-50 dark:bg-slate-950 px-3 py-2"
                  >
                    <span className="mt-0.5 text-sm" aria-hidden>
                      {item.icon}
                    </span>
                    <div>
                      <p className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                        {item.title}
                      </p>
                      <p className="text-[11px] text-slate-500">{item.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </section>

            {/* Preventive care */}
            <section className="rounded-2xl bg-sky-700 p-4 text-xs text-sky-50 shadow-sm">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-sky-200">
                Preventive Care
              </p>
              <p className="mt-2 text-sm font-semibold">
                Upcoming battery replacement schedule for Zone B cameras.
              </p>
              <p className="mt-1 text-[11px] text-sky-100">
                Keep your camera uptime high by planning proactive service
                windows.
              </p>
              <div className="mt-3 flex items-center justify-between">
                <div>
                  <p className="text-[11px] text-sky-200">Next Task</p>
                  <p className="text-xs font-semibold text-white">
                    Drone Deployment
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-[11px] text-sky-200">Due In</p>
                  <p className="text-xs font-semibold text-white">14 hrs</p>
                </div>
              </div>
            </section>
          </div>
        </section>

        {/* Detailed device health table */}
        <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-sm sm:p-5">
          <div className="mb-3 flex items-center justify-between text-xs">
            <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
              Detailed Device Health
            </h2>
            <Button
              variant="outline"
              size="sm"
              className="h-8 rounded-full px-3 text-[11px]"
            >
              Download CSV
            </Button>
          </div>
          <div className="overflow-x-auto text-xs">
            <table className="min-w-full border-separate border-spacing-y-2">
              <thead className="text-[11px] uppercase tracking-[0.16em] text-slate-500">
                <tr>
                  <th className="px-3 py-1 text-left">Camera ID</th>
                  <th className="px-3 py-1 text-left">Location / Zone</th>
                  <th className="px-3 py-1 text-left">Status</th>
                  <th className="px-3 py-1 text-left">Battery</th>
                  <th className="px-3 py-1 text-left">Storage</th>
                  <th className="px-3 py-1 text-left">Actions</th>
                </tr>
              </thead>
              <tbody>
                {deviceHealth.map((row) => (
                  <tr
                    key={row.id}
                    className="rounded-xl bg-slate-50 dark:bg-slate-950/50 text-slate-700 dark:text-slate-300 shadow-sm"
                  >
                    <td className="rounded-l-xl px-3 py-2 font-mono text-[11px] text-sky-600 dark:text-sky-400 underline">
                      {row.id}
                    </td>
                    <td className="px-3 py-2 text-xs font-medium text-slate-900 dark:text-slate-100">
                      {row.location}
                    </td>
                    <td className="px-3 py-2 text-xs">
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium ${
                          row.status === "Online"
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-amber-50 text-amber-700"
                        }`}
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                        {row.status}
                      </span>
                    </td>
                    <td className="px-3 py-2">
                      <div className="h-1.5 w-20 overflow-hidden rounded-full bg-slate-200">
                        <div
                          className={`h-full ${
                            row.battery === "High"
                              ? "w-4/5 bg-emerald-500"
                              : row.battery === "Medium"
                                ? "w-1/2 bg-amber-400"
                                : "w-1/4 bg-red-500"
                          } rounded-full`}
                        />
                      </div>
                    </td>
                    <td className="px-3 py-2">
                      <div className="h-1.5 w-20 overflow-hidden rounded-full bg-slate-200">
                        <div
                          className={`h-full ${
                            row.storage === "High"
                              ? "w-4/5 bg-sky-500"
                              : "w-2/5 bg-sky-300"
                          } rounded-full`}
                        />
                      </div>
                    </td>
                    <td className="rounded-r-xl px-3 py-2">
                      <Button
                        variant="outline"
                        size="sm"
                        className="h-7 rounded-full px-3 text-[11px]"
                      >
                        Open Stream
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}

