"use client";

import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { createClient } from "@/lib/supabase/client";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/dashboard", label: "Dashboard" },
  { href: "/alerts", label: "Alerts" },
  { href: "/cameras", label: "Cameras" },
  { href: "/team", label: "Team" },
  { href: "/reports", label: "Reports" },
  { href: "/settings", label: "Settings" },
];

const adminNavItem = { href: "/admin", label: "Admin Portal" };

export function AppHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = useState<{ name: string; role: string } | null>(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (e) {
        console.error("Failed to parse user from local storage", e);
      }
    } else {
      setUser(null);
    }
  }, [pathname]);

  const handleLogout = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    localStorage.removeItem("user");
    setUser(null);
    router.push("/login");
  };

  return (
    <header className="flex h-14 items-center justify-between border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-950/95 px-4 text-sm shadow-sm backdrop-blur sm:px-6 transition-colors duration-200">
      <div className="flex items-center gap-3">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-sky-600 text-sm font-bold text-white shadow-sm">
            VR
          </div>
          <span className="font-semibold text-slate-800 dark:text-slate-100">VanRakshak AI</span>
        </Link>
      </div>

      <nav className="hidden items-center gap-3 text-xs font-medium sm:flex">
        {[...navItems, ...(user?.role === "Admin" ? [adminNavItem] : [])].map((item) => {
          const active =
            item.href === "/"
              ? pathname === "/"
              : pathname.startsWith(item.href);
          const isAdmin = item.href === "/admin";
          return (
            <Link
              key={item.href}
              href={item.href}
              className={
                isAdmin
                  ? active
                    ? "rounded-full bg-amber-100 dark:bg-amber-900/40 px-3 py-1 text-amber-700 dark:text-amber-300 transition-colors font-semibold"
                    : "rounded-full px-3 py-1 text-amber-600 dark:text-amber-400 hover:bg-amber-50 dark:hover:bg-amber-900/20 transition-colors font-semibold"
                  : active
                  ? "rounded-full bg-sky-100 dark:bg-sky-900/40 px-3 py-1 text-sky-700 dark:text-sky-300 transition-colors"
                  : "rounded-full px-3 py-1 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-800 dark:hover:text-slate-200 transition-colors"
              }
            >
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="flex items-center gap-2">
        {user ? (
          <div className="flex items-center gap-3">
            <div className="hidden flex-col items-end sm:flex">
              <span className="text-sm font-medium text-slate-800 dark:text-slate-200 capitalize">
                {user.name}
              </span>
              <span className="text-[10px] text-slate-500 dark:text-slate-400">
                {user.role}
              </span>
            </div>
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-200 dark:bg-slate-800 text-sm font-bold text-slate-600 dark:text-slate-300 uppercase">
              {user.name.charAt(0)}
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleLogout}
              className="text-xs text-red-600 hover:bg-red-50 hover:text-red-700 dark:hover:bg-red-950/50"
            >
              Logout
            </Button>
          </div>
        ) : (
          <Button
            asChild
            variant="outline"
            size="sm"
            className="hidden h-8 rounded-full px-3 text-xs sm:inline-flex dark:bg-slate-900 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
          >
            <Link href="/login">Login</Link>
          </Button>
        )}
      </div>
    </header>
  );
}
