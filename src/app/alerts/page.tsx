"use client";

import { AppHeader } from "@/components/layout/app-header";
import { Button } from "@/components/ui/button";

const fullAlerts = [
  {
    id: 1,
    time: "2M AGO",
    title: "Unidentified Vehicle",
    desc: "Sector 4G • Access Point Charlie. Moving towards core zone.",
    icon: "⚠",
    priority: "High",
    status: "Active",
    actions: ["Dispatch Drone", "Dismiss"],
  },
  {
    id: 2,
    time: "14M AGO",
    title: "Fence Breach Detected",
    desc: "Grid B-12 • Signal lost on sensor #402. High probability of wildlife exit.",
    icon: "📡",
    priority: "Critical",
    status: "Investigating",
    actions: ["View Location"],
  },
  {
    id: 3,
    time: "45M AGO",
    title: "Irregular Sound Pattern",
    desc: "Deep Forest • Acoustic sensor detected mechanical engine noises.",
    icon: "🔊",
    priority: "Medium",
    status: "Active",
    actions: ["Analyze Audio"],
  },
  {
    id: 4,
    time: "2H AGO",
    title: "Thermal Signature Unknown",
    desc: "Buffer Zone East • Large thermal signature detected near perimeter.",
    icon: "🌡️",
    priority: "High",
    status: "Resolved",
    actions: ["View Report"],
  },
  {
    id: 5,
    time: "5H AGO",
    title: "Camera Offline",
    desc: "Sector 2A • CAM-08 connection lost. Possible power failure or tampering.",
    icon: "🔌",
    priority: "Medium",
    status: "Pending Maintenance",
    actions: ["Restart", "Create Ticket"],
  },
  {
    id: 6,
    time: "1D AGO",
    title: "Suspicious Human Activity",
    desc: "River Bank North • Multiple individuals detected off-trail after dusk.",
    icon: "👤",
    priority: "Critical",
    status: "Resolved",
    actions: ["Archive"],
  },
];

export default function AlertsPage() {
  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-200">
      <AppHeader />

      <main className="mx-auto max-w-7xl space-y-6 p-4 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-xl font-semibold text-slate-900 dark:text-white sm:text-2xl">
              System Alerts & Incident Log
            </h1>
            <p className="mt-0.5 text-xs text-slate-500">
              Manage, investigate, and review all security and wildlife tracking alerts.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" className="hidden sm:inline-flex border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800">
              Filter by Status
            </Button>
            <Button variant="outline" size="sm" className="hidden sm:inline-flex border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800">
              Export Log
            </Button>
            <Button size="sm" className="bg-sky-600 font-semibold text-white hover:bg-sky-700 dark:bg-sky-600 dark:hover:bg-sky-700">
              Acknowledge All
            </Button>
          </div>
        </div>

        {/* Filters/Summary */}
        <div className="grid gap-4 sm:grid-cols-4">
          {[
            { label: "Total Active", count: 3, color: "text-amber-600", bg: "bg-amber-100" },
            { label: "Critical Priority", count: 2, color: "text-red-600", bg: "bg-red-100" },
            { label: "Under Investigation", count: 1, color: "text-sky-600", bg: "bg-sky-100" },
            { label: "Resolved Today", count: 12, color: "text-emerald-600", bg: "bg-emerald-100" },
          ].map((stat) => (
            <div key={stat.label} className="flex items-center justify-between rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-sm">
              <span className="text-sm font-medium text-slate-600">{stat.label}</span>
              <span className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold ${stat.bg} ${stat.color}`}>
                {stat.count}
              </span>
            </div>
          ))}
        </div>

        {/* Alert List */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm overflow-hidden">
          <div className="border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/50 p-4">
            <h2 className="text-sm font-semibold text-slate-900 dark:text-white">Recent Incidents</h2>
          </div>
          
          <ul className="divide-y divide-slate-100 dark:divide-slate-800">
            {fullAlerts.map((alert) => (
              <li key={alert.id} className="p-4 hover:bg-slate-50/80 dark:hover:bg-slate-800/80 transition-colors">
                <div className="flex flex-col sm:flex-row sm:items-start gap-4 justify-between">
                  <div className="flex items-start gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-lg shadow-inner" aria-hidden>
                      {alert.icon}
                    </span>
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <h3 className="font-semibold text-slate-900 dark:text-slate-100">{alert.title}</h3>
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wide
                          ${alert.priority === 'Critical' ? 'bg-red-100 text-red-700' : 
                            alert.priority === 'High' ? 'bg-amber-100 text-amber-700' : 
                            'bg-blue-100 text-blue-700'}`}>
                          {alert.priority}
                        </span>
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wide border
                          ${alert.status === 'Resolved' ? 'border-emerald-200 text-emerald-700 bg-emerald-50' : 
                            alert.status === 'Investigating' ? 'border-sky-200 text-sky-700 bg-sky-50' : 
                            'border-slate-200 text-slate-700 bg-white'}`}>
                          {alert.status}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 max-w-2xl leading-relaxed">{alert.desc}</p>
                      <p className="mt-1 text-[11px] font-medium text-slate-400">{alert.time}</p>
                    </div>
                  </div>
                  
                  <div className="flex sm:flex-col gap-2 shrink-0 ml-13 sm:ml-0 mt-2 sm:mt-0">
                    {alert.actions.map((action, i) => (
                      <Button
                        key={action}
                        size="sm"
                        variant={i === 0 && alert.status !== 'Resolved' ? "primary" : "outline"}
                        className={`h-8 text-xs ${
                          i === 0 && alert.status !== 'Resolved' 
                            ? 'bg-sky-600 hover:bg-sky-700 text-white dark:bg-sky-600 dark:hover:bg-sky-700' 
                            : 'bg-white dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-900'
                        }`}
                      >
                        {action}
                      </Button>
                    ))}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </main>
    </div>
  );
}
