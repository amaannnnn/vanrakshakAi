"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AppHeader } from "@/components/layout/app-header";
import { Button } from "@/components/ui/button";

const API = "http://localhost:5000/api";

// ─── Types ────────────────────────────────────────────────────────────────────
type Camera = { id: string; zone: string; status: string; battery: string; signal: string };
type User   = { id: string; name: string; email: string; role: string; status: string };

// ─── Small helpers ────────────────────────────────────────────────────────────
function StatusDot({ status }: { status: string }) {
  const green = status === "LIVE" || status === "Active";
  return (
    <span className={`inline-block h-2 w-2 rounded-full mr-1.5 ${green ? "bg-emerald-500" : "bg-slate-400"}`} />
  );
}

function Badge({ children, color }: { children: React.ReactNode; color: "emerald" | "amber" | "slate" | "red" | "sky" }) {
  const cls: Record<string, string> = {
    emerald: "bg-emerald-50 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400",
    amber:   "bg-amber-50  text-amber-700  dark:bg-amber-900/30  dark:text-amber-400",
    slate:   "bg-slate-100 text-slate-600  dark:bg-slate-800     dark:text-slate-400",
    red:     "bg-red-50    text-red-700    dark:bg-red-900/30    dark:text-red-400",
    sky:     "bg-sky-50    text-sky-700    dark:bg-sky-900/30    dark:text-sky-400",
  };
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${cls[color]}`}>
      {children}
    </span>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function AdminPage() {
  const router  = useRouter();
  const [tab,    setTab]    = useState<"cameras" | "users">("cameras");
  const [access, setAccess] = useState<"loading" | "denied" | "ok">("loading");

  // Camera state
  const [cameras,    setCameras]    = useState<Camera[]>([]);
  const [camLoading, setCamLoading] = useState(false);
  const [showCamForm, setShowCamForm] = useState(false);
  const [newCam, setNewCam] = useState({ id: "", zone: "", status: "LIVE", battery: "", signal: "" });

  // User state
  const [users,    setUsers]    = useState<User[]>([]);
  const [userLoading, setUserLoading] = useState(false);
  const [showUserForm, setShowUserForm] = useState(false);
  const [newUser, setNewUser] = useState({ name: "", email: "", role: "Forest Guard" });

  // ── Access guard ────────────────────────────────────────────────────────────
  useEffect(() => {
    const stored = localStorage.getItem("user");
    if (!stored) { router.push("/login"); return; }
    try {
      const parsed = JSON.parse(stored);
      if (parsed.role !== "Admin") { setAccess("denied"); }
      else { setAccess("ok"); }
    } catch { router.push("/login"); }
  }, [router]);

  // ── Fetch cameras ───────────────────────────────────────────────────────────
  useEffect(() => {
    if (access !== "ok") return;
    setCamLoading(true);
    fetch(`${API}/cameras`)
      .then((r) => r.json())
      .then((d) => setCameras(d))
      .catch(console.error)
      .finally(() => setCamLoading(false));
  }, [access]);

  // ── Fetch users ─────────────────────────────────────────────────────────────
  useEffect(() => {
    if (access !== "ok") return;
    setUserLoading(true);
    fetch(`${API}/users`)
      .then((r) => r.json())
      .then((d) => setUsers(d))
      .catch(console.error)
      .finally(() => setUserLoading(false));
  }, [access]);

  // ── Camera CRUD ─────────────────────────────────────────────────────────────
  const addCamera = async () => {
    if (!newCam.id || !newCam.zone) return;
    const res  = await fetch(`${API}/cameras`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(newCam) });
    const data = await res.json();
    setCameras((p) => [...p, data]);
    setNewCam({ id: "", zone: "", status: "LIVE", battery: "", signal: "" });
    setShowCamForm(false);
  };

  const removeCamera = async (id: string) => {
    await fetch(`${API}/cameras/${id}`, { method: "DELETE" });
    setCameras((p) => p.filter((c) => c.id !== id));
  };

  const toggleCamStatus = async (cam: Camera) => {
    const next = cam.status === "LIVE" ? "OFFLINE" : "LIVE";
    await fetch(`${API}/cameras/${cam.id}`, {
      method: "PUT", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: next }),
    });
    setCameras((p) => p.map((c) => (c.id === cam.id ? { ...c, status: next } : c)));
  };

  // ── User CRUD ───────────────────────────────────────────────────────────────
  const addUser = async () => {
    if (!newUser.name || !newUser.email) return;
    const res  = await fetch(`${API}/users`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(newUser) });
    const data = await res.json();
    setUsers((p) => [...p, data]);
    setNewUser({ name: "", email: "", role: "Forest Guard" });
    setShowUserForm(false);
  };

  const toggleUserStatus = async (id: string) => {
    const res  = await fetch(`${API}/users/${id}/status`, { method: "PATCH" });
    const data = await res.json();
    setUsers((p) => p.map((u) => (u.id === id ? data : u)));
  };

  const removeUser = async (id: string) => {
    await fetch(`${API}/users/${id}`, { method: "DELETE" });
    setUsers((p) => p.filter((u) => u.id !== id));
  };

  // ── Render guards ───────────────────────────────────────────────────────────
  if (access === "loading") {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-950">
        <div className="animate-spin h-10 w-10 rounded-full border-4 border-emerald-500 border-t-transparent" />
      </div>
    );
  }

  if (access === "denied") {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex flex-col items-center justify-center gap-4">
        <span className="text-5xl">🔒</span>
        <h1 className="text-2xl font-bold text-red-400">Access Denied</h1>
        <p className="text-slate-400 text-sm">Admin privileges are required to view this page.</p>
        <Button onClick={() => router.push("/dashboard")} className="rounded-full bg-emerald-600 hover:bg-emerald-700 text-white px-6">
          Go to Dashboard
        </Button>
      </div>
    );
  }

  // ─── Main Admin UI ──────────────────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-200">
      <AppHeader />

      <main className="mx-auto max-w-7xl space-y-6 p-4 sm:p-6">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-xl font-semibold sm:text-2xl">Admin Portal</h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Manage cameras, users, and system configuration.
            </p>
          </div>
          <span className="rounded-full bg-amber-100 dark:bg-amber-900/40 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-amber-700 dark:text-amber-400">
            Admin Access
          </span>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-slate-200 dark:border-slate-800 gap-1 text-sm font-medium">
          {(["cameras", "users"] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`px-4 pb-2 pt-1 border-b-2 transition-colors capitalize ${
                tab === t
                  ? "border-emerald-500 text-emerald-600 dark:text-emerald-400"
                  : "border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
              }`}
            >
              {t === "cameras" ? "📷 Camera Management" : "👥 User Management"}
            </button>
          ))}
        </div>

        {/* ── Camera Management ─────────────────────────────────────────────── */}
        {tab === "cameras" && (
          <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold">Camera Fleet</h2>
              <Button
                size="sm"
                className="rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] px-4"
                onClick={() => setShowCamForm(!showCamForm)}
              >
                {showCamForm ? "Cancel" : "+ Add Camera"}
              </Button>
            </div>

            {/* Add Camera Form */}
            {showCamForm && (
              <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 p-4 grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
                {[
                  { key: "id",      label: "Camera ID",  placeholder: "CAM-07" },
                  { key: "zone",    label: "Zone",        placeholder: "Zone G1: Hilltop" },
                  { key: "battery", label: "Battery",     placeholder: "100%" },
                  { key: "signal",  label: "Signal",      placeholder: "Strong" },
                ].map(({ key, label, placeholder }) => (
                  <div key={key} className="space-y-1">
                    <label className="block text-[10px] font-semibold uppercase tracking-wider text-slate-500">{label}</label>
                    <input
                      className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-1.5 text-xs outline-none focus:ring-2 focus:ring-emerald-400"
                      placeholder={placeholder}
                      value={(newCam as Record<string, string>)[key]}
                      onChange={(e) => setNewCam((p) => ({ ...p, [key]: e.target.value }))}
                    />
                  </div>
                ))}
                <div className="space-y-1">
                  <label className="block text-[10px] font-semibold uppercase tracking-wider text-slate-500">Status</label>
                  <select
                    className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-1.5 text-xs outline-none focus:ring-2 focus:ring-emerald-400"
                    value={newCam.status}
                    onChange={(e) => setNewCam((p) => ({ ...p, status: e.target.value }))}
                  >
                    <option>LIVE</option>
                    <option>OFFLINE</option>
                  </select>
                </div>
                <div className="col-span-2 sm:col-span-3 flex justify-end">
                  <Button size="sm" className="rounded-full bg-emerald-600 hover:bg-emerald-700 text-white px-5 text-[11px]" onClick={addCamera}>
                    Save Camera
                  </Button>
                </div>
              </div>
            )}

            {/* Camera Table */}
            <div className="overflow-x-auto text-xs">
              {camLoading ? (
                <p className="text-center py-8 text-slate-500">Loading cameras…</p>
              ) : (
                <table className="min-w-full border-separate border-spacing-y-2">
                  <thead className="text-[11px] uppercase tracking-[0.16em] text-slate-500">
                    <tr>
                      <th className="px-3 py-1 text-left">ID</th>
                      <th className="px-3 py-1 text-left">Zone</th>
                      <th className="px-3 py-1 text-left">Status</th>
                      <th className="px-3 py-1 text-left">Battery</th>
                      <th className="px-3 py-1 text-left">Signal</th>
                      <th className="px-3 py-1 text-left">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {cameras.map((cam) => (
                      <tr key={cam.id} className="rounded-xl bg-slate-50 dark:bg-slate-950/50 text-slate-700 dark:text-slate-300">
                        <td className="rounded-l-xl px-3 py-2 font-mono text-sky-600 dark:text-sky-400">{cam.id}</td>
                        <td className="px-3 py-2 font-medium text-slate-900 dark:text-slate-100">{cam.zone}</td>
                        <td className="px-3 py-2">
                          <span className="flex items-center">
                            <StatusDot status={cam.status} />
                            <Badge color={cam.status === "LIVE" ? "emerald" : "slate"}>{cam.status}</Badge>
                          </span>
                        </td>
                        <td className="px-3 py-2">{cam.battery || "—"}</td>
                        <td className="px-3 py-2">{cam.signal || "—"}</td>
                        <td className="rounded-r-xl px-3 py-2 flex items-center gap-2">
                          <Button
                            variant="outline" size="sm"
                            className="h-7 rounded-full px-3 text-[11px]"
                            onClick={() => toggleCamStatus(cam)}
                          >
                            {cam.status === "LIVE" ? "Set Offline" : "Set Live"}
                          </Button>
                          <Button
                            variant="outline" size="sm"
                            className="h-7 rounded-full px-3 text-[11px] text-red-600 border-red-200 hover:bg-red-50 dark:hover:bg-red-950/50"
                            onClick={() => removeCamera(cam.id)}
                          >
                            Remove
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </section>
        )}

        {/* ── User Management ───────────────────────────────────────────────── */}
        {tab === "users" && (
          <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold">User Directory</h2>
              <Button
                size="sm"
                className="rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] px-4"
                onClick={() => setShowUserForm(!showUserForm)}
              >
                {showUserForm ? "Cancel" : "+ Add User"}
              </Button>
            </div>

            {/* Add User Form */}
            {showUserForm && (
              <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 p-4 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                {[
                  { key: "name",  label: "Name",  placeholder: "John Doe" },
                  { key: "email", label: "Email", placeholder: "john@vanrakshak.ai" },
                ].map(({ key, label, placeholder }) => (
                  <div key={key} className="space-y-1">
                    <label className="block text-[10px] font-semibold uppercase tracking-wider text-slate-500">{label}</label>
                    <input
                      className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-1.5 text-xs outline-none focus:ring-2 focus:ring-emerald-400"
                      placeholder={placeholder}
                      value={(newUser as Record<string, string>)[key]}
                      onChange={(e) => setNewUser((p) => ({ ...p, [key]: e.target.value }))}
                    />
                  </div>
                ))}
                <div className="space-y-1">
                  <label className="block text-[10px] font-semibold uppercase tracking-wider text-slate-500">Role</label>
                  <select
                    className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-1.5 text-xs outline-none focus:ring-2 focus:ring-emerald-400"
                    value={newUser.role}
                    onChange={(e) => setNewUser((p) => ({ ...p, role: e.target.value }))}
                  >
                    <option>Forest Guard</option>
                    <option>Scientist</option>
                    <option>Admin</option>
                    <option>Control Room</option>
                  </select>
                </div>
                <div className="sm:col-span-3 flex justify-end">
                  <Button size="sm" className="rounded-full bg-emerald-600 hover:bg-emerald-700 text-white px-5 text-[11px]" onClick={addUser}>
                    Save User
                  </Button>
                </div>
              </div>
            )}

            {/* User Table */}
            <div className="overflow-x-auto text-xs">
              {userLoading ? (
                <p className="text-center py-8 text-slate-500">Loading users…</p>
              ) : (
                <table className="min-w-full border-separate border-spacing-y-2">
                  <thead className="text-[11px] uppercase tracking-[0.16em] text-slate-500">
                    <tr>
                      <th className="px-3 py-1 text-left">Name / Email</th>
                      <th className="px-3 py-1 text-left">Role</th>
                      <th className="px-3 py-1 text-left">Status</th>
                      <th className="px-3 py-1 text-left">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((u) => (
                      <tr key={u.id} className="rounded-xl bg-slate-50 dark:bg-slate-950/50 text-slate-700 dark:text-slate-300">
                        <td className="rounded-l-xl px-3 py-2">
                          <p className="font-medium text-slate-900 dark:text-slate-100">{u.name}</p>
                          <p className="text-[11px] text-slate-500">{u.email}</p>
                        </td>
                        <td className="px-3 py-2">
                          <Badge color={u.role === "Admin" ? "amber" : u.role === "Scientist" ? "sky" : "emerald"}>
                            {u.role.toUpperCase()}
                          </Badge>
                        </td>
                        <td className="px-3 py-2">
                          <span className="flex items-center gap-1 text-[11px]">
                            <StatusDot status={u.status} />
                            {u.status}
                          </span>
                        </td>
                        <td className="rounded-r-xl px-3 py-2 flex items-center gap-2">
                          <Button
                            variant="outline" size="sm"
                            className="h-7 rounded-full px-3 text-[11px]"
                            onClick={() => toggleUserStatus(u.id)}
                          >
                            {u.status === "Active" ? "Set Inactive" : "Set Active"}
                          </Button>
                          <Button
                            variant="outline" size="sm"
                            className="h-7 rounded-full px-3 text-[11px] text-red-600 border-red-200 hover:bg-red-50 dark:hover:bg-red-950/50"
                            onClick={() => removeUser(u.id)}
                          >
                            Remove
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
