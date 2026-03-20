"use client";

import * as React from "react";
import Link from "next/link";
import { AppHeader } from "@/components/layout/app-header";
import { Button } from "@/components/ui/button";
import { useTheme } from "next-themes";

export default function SettingsPage() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-200">
      <AppHeader />

      <main className="mx-auto max-w-5xl space-y-6 p-4 sm:p-8">
        <header className="space-y-1">
          <h1 className="text-2xl font-semibold text-slate-900 dark:text-white sm:text-3xl">
            Settings
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Manage your conservation network, user permissions, and AI
            detection preferences.
          </p>

          <div className="mt-4 flex flex-wrap gap-3 text-xs">
            <span className="rounded-full bg-sky-100 dark:bg-sky-900/30 px-3 py-1 font-medium text-sky-700 dark:text-sky-400">
              User Profile
            </span>
            <span className="rounded-full bg-slate-100 dark:bg-slate-800 px-3 py-1 text-slate-500 dark:text-slate-400">
              Alerts &amp; AI Thresholds
            </span>
            <span className="rounded-full bg-slate-100 dark:bg-slate-800 px-3 py-1 text-slate-500 dark:text-slate-400">
              Camera Network
            </span>
            <span className="rounded-full bg-slate-100 dark:bg-slate-800 px-3 py-1 text-slate-500 dark:text-slate-400">
              Notifications
            </span>
            <span className="rounded-full bg-slate-100 dark:bg-slate-800 px-3 py-1 text-slate-500 dark:text-slate-400">
              Privacy &amp; Security
            </span>
          </div>
        </header>

        {/* Profile information card */}
        <section className="space-y-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm sm:p-6 transition-colors duration-200">
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-slate-100">
            <span className="text-sky-600 dark:text-sky-400" aria-hidden>
              👤
            </span>
            <span>Profile Information</span>
          </div>

          <div className="grid gap-4 text-sm sm:grid-cols-2">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-slate-600 dark:text-slate-400">
                Full Name
              </label>
              <input
                className="h-10 w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-3 text-sm text-slate-900 dark:text-slate-100 outline-none focus:border-sky-500 focus:bg-white dark:focus:bg-slate-900 focus:ring-2 focus:ring-sky-100 dark:focus:ring-sky-900 transition-colors"
                defaultValue="Dr. Aranya Sharma"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-slate-600 dark:text-slate-400">
                Email Address
              </label>
              <input
                className="h-10 w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-3 text-sm text-slate-900 dark:text-slate-100 outline-none focus:border-sky-500 focus:bg-white dark:focus:bg-slate-900 focus:ring-2 focus:ring-sky-100 dark:focus:ring-sky-900 transition-colors"
                defaultValue="aranya.sharma@forestguard.gov"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-slate-600 dark:text-slate-400">
                Role Selection
              </label>
              <select className="h-10 w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-3 text-sm text-slate-900 dark:text-slate-100 outline-none focus:border-sky-500 focus:bg-white dark:focus:bg-slate-900 focus:ring-2 focus:ring-sky-100 dark:focus:ring-sky-900 transition-colors">
                <option>Chief Forest Ranger</option>
                <option>Control Room Lead</option>
                <option>Field Ranger</option>
              </select>
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-slate-600 dark:text-slate-400">
                Region Assigned
              </label>
              <input
                className="h-10 w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-3 text-sm text-slate-900 dark:text-slate-100 outline-none focus:border-sky-500 focus:bg-white dark:focus:bg-slate-900 focus:ring-2 focus:ring-sky-100 dark:focus:ring-sky-900 transition-colors"
                defaultValue="Central Highlands Division"
              />
            </div>
          </div>
        </section>

        {/* Appearance & theme */}
        <section className="space-y-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm sm:p-6 transition-colors duration-200">
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-slate-100">
            <span className="text-sky-600 dark:text-sky-400" aria-hidden>
              🎨
            </span>
            <span>Appearance &amp; Theme</span>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium text-slate-600 dark:text-slate-400">
                    Interface Mode
                  </p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-500">
                    Switch between light and dark visual themes.
                  </p>
                </div>
                <div className="flex items-center gap-2 rounded-full bg-slate-100 dark:bg-slate-800 p-1 text-[11px]">
                  {mounted && (
                    <>
                      <button
                        onClick={() => setTheme("light")}
                        className={`rounded-full px-3 py-1 transition-all ${
                          theme === "light"
                            ? "bg-white dark:bg-slate-700 font-semibold text-slate-800 dark:text-white shadow"
                            : "text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300"
                        }`}
                      >
                        Light
                      </button>
                      <button
                        onClick={() => setTheme("dark")}
                        className={`rounded-full px-3 py-1 transition-all ${
                          theme === "dark"
                            ? "bg-white dark:bg-slate-700 font-semibold text-slate-800 dark:text-white shadow"
                            : "text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300"
                        }`}
                      >
                        Dark
                      </button>
                    </>
                  )}
                </div>
              </div>
              <div>
                <p className="text-xs font-medium text-slate-600 dark:text-slate-400">
                  Accent Color
                </p>
                <div className="mt-2 flex items-center gap-2">
                  {["bg-sky-600", "bg-emerald-500", "bg-amber-500", "bg-rose-500", "bg-violet-500"].map(
                    (cls) => (
                      <button
                        key={cls}
                        className={`h-6 w-6 rounded-full border-2 border-white dark:border-slate-800 shadow ring-2 ring-slate-200 dark:ring-slate-700 ${cls}`}
                        type="button"
                        aria-label="Accent color option"
                      />
                    )
                  )}
                  <button
                    type="button"
                    className="flex h-6 w-6 items-center justify-center rounded-full border border-dashed border-slate-300 dark:border-slate-700 text-[16px] text-slate-400 dark:text-slate-500"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            {/* System preferences */}
            <div className="space-y-3">
              <p className="text-xs font-medium text-slate-600 dark:text-slate-400">
                System Preferences
              </p>
              <div className="space-y-3 text-xs">
                <PreferenceToggle
                  title="AI Threat Detection"
                  description="Enable automatic identification of poachers and wildfire smoke."
                  enabled
                />
                <PreferenceToggle
                  title="Real-time GPS Tracking"
                  description="Show live positions of active ranger teams on the dashboard map."
                  enabled
                />
                <PreferenceToggle
                  title="Satellite Sync"
                  description="Hourly sync with Sentinel-2 regional imagery."
                />
              </div>
            </div>
          </div>
        </section>

        {/* Footer buttons */}
        <div className="flex flex-col items-center justify-end gap-3 border-t border-slate-200 dark:border-slate-800 pt-4 text-sm sm:flex-row">
          <Button
            variant="outline"
            className="h-10 rounded-full px-4 text-xs font-medium dark:bg-slate-900 dark:border-slate-700 dark:hover:bg-slate-800 dark:text-slate-300"
          >
            Cancel Changes
          </Button>
          <Button className="h-10 rounded-full px-6 text-xs font-semibold bg-sky-600 text-white hover:bg-sky-700">
            Save Settings
          </Button>
        </div>
      </main>
    </div>
  );
}

type PreferenceToggleProps = {
  title: string;
  description: string;
  enabled?: boolean;
};

function PreferenceToggle({
  title,
  description,
  enabled,
}: PreferenceToggleProps) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-xl bg-slate-50 dark:bg-slate-950/50 px-3 py-2 border border-transparent dark:border-slate-800/50">
      <div>
        <p className="text-xs font-medium text-slate-800 dark:text-slate-200">{title}</p>
        <p className="text-[11px] text-slate-500 dark:text-slate-500">{description}</p>
      </div>
      <button
        type="button"
        className={`flex h-5 w-9 items-center rounded-full border transition-colors duration-200 ${
          enabled
            ? "border-emerald-500 bg-emerald-500/90 dark:bg-emerald-600"
            : "border-slate-300 dark:border-slate-600 bg-slate-200 dark:bg-slate-800"
        }`}
        aria-pressed={enabled}
      >
        <span
          className={`h-4 w-4 rounded-full bg-white shadow transition-transform duration-200 ${
            enabled ? "translate-x-4" : "translate-x-0.5"
          }`}
        />
      </button>
    </div>
  );
}
