"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/ui/button";
import { createClient } from "@/lib/supabase/client";

export default function LoginPage() {
  const [authError, setAuthError] = useState<string | null>(null);
  const [mode, setMode] = useState<"login" | "register">("login");
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const loginSchema = z.object({
    role: z.string().min(1, "Select a role"),
    email: z.string().email("Enter a valid email address"),
    password: z.string().min(6, "Password must be at least 6 characters"),
  });

  type LoginValues = z.infer<typeof loginSchema>;

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      role: "Forest Ranger",
    },
  });

  const router = useRouter();

  // Redirect if already authenticated
  useEffect(() => {
    const checkUser = async () => {
      const supabase = createClient();
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        const stored = localStorage.getItem("user");
        if (stored) {
          const { role } = JSON.parse(stored);
          router.push(role === "Admin" ? "/admin" : "/dashboard");
        } else {
          // If no local storage but has session, try to fetch role
          const { data: userData } = await supabase
            .from("users")
            .select("role")
            .eq("email", user.email)
            .single();
          
          if (userData) {
            localStorage.setItem("user", JSON.stringify({
              email: user.email,
              role: userData.role,
              name: user.email?.split("@")[0].replace(/[._-]/g, " ")
            }));
            router.push(userData.role === "Admin" ? "/admin" : "/dashboard");
          } else {
            router.push("/dashboard");
          }
        }
      }
    };
    checkUser();
  }, [router]);

  const onSubmit = async (data: LoginValues) => {
    setAuthError(null);
    setSuccessMsg(null);
    const supabase = createClient();

    if (mode === "login") {
      const { error } = await supabase.auth.signInWithPassword({
        email: data.email,
        password: data.password,
      });

      if (error) {
        setAuthError(error.message);
        return;
      }
    } else {
      const { error, data: signUpData } = await supabase.auth.signUp({
        email: data.email,
        password: data.password,
        options: {
          data: {
            role: data.role,
          }
        }
      });

      if (error) {
        setAuthError(error.message);
        return;
      }

      if (signUpData.user && !signUpData.session) {
        setSuccessMsg("Check your email for the confirmation link!");
        return;
      }
    }

    // Fetch actual role from database
    const { data: userData } = await supabase
      .from("users")
      .select("role, name")
      .eq("email", data.email)
      .single();

    const userRole = userData?.role || data.role;
    const userName = userData?.name || data.email.split("@")[0].replace(/[._-]/g, " ");

    // Store role/name in localStorage for UI display
    localStorage.setItem(
      "user",
      JSON.stringify({
        email: data.email,
        role: userRole,
        name: userName,
      })
    );

    const destination = userRole === "Admin" ? "/admin" : "/dashboard";
    router.push(destination);
    router.refresh();
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center bg-slate-900/40 px-4 py-10 sm:px-6 lg:px-8">
      {/* Background image */}
      <Image
        src="/login-bg.jpg"
        alt="VanRakshak AI background"
        fill
        priority
        className="pointer-events-none -z-10 object-cover"
      />

      {/* Logo / title above card */}
      <div className="absolute top-10 flex w-full flex-col items-center gap-2 px-4 text-center">
        <span className="rounded-full bg-emerald-100 px-4 py-1 text-xs font-medium text-emerald-700 shadow-sm">
          shield_person
        </span>
        <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
          VanRakshak <span className="text-emerald-600">AI</span>
        </h1>
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-emerald-900/70">
          Forest Surveillance &amp; Threat Detection
        </p>
      </div>

      {/* Main card */}
      <div className="mt-16 w-full max-w-md rounded-[32px] bg-white/90 p-6 shadow-[0_32px_80px_rgba(15,23,42,0.35)] backdrop-blur-xl sm:p-8">
        {/* Tabs */}
        <div className="mb-5 flex border-b border-slate-200 text-sm font-semibold text-slate-500">
          <button 
            type="button"
            onClick={() => setMode("login")}
            className={`w-1/2 pb-3 text-center transition-colors ${mode === "login" ? "border-b-2 border-emerald-500 text-emerald-600" : "text-slate-400"}`}
          >
            LOGIN
          </button>
          <button 
            type="button"
            onClick={() => setMode("register")}
            className={`w-1/2 pb-3 text-center transition-colors ${mode === "register" ? "border-b-2 border-emerald-500 text-emerald-600" : "text-slate-400"}`}
          >
            REGISTER
          </button>
        </div>

        {/* Success message */}
        {successMsg && (
          <div className="mb-4 flex items-center gap-2 rounded-xl bg-emerald-50 px-3 py-2 text-xs text-emerald-700 border border-emerald-100">
             <span className="flex h-4 w-4 items-center justify-center rounded-full bg-emerald-100 text-[10px] font-bold">
              ✓
            </span>
            <p>{successMsg}</p>
          </div>
        )}

        {/* Error banner — only visible when there is an auth error */}
        {authError && (
          <div className="mb-4 flex items-center gap-2 rounded-xl bg-red-50 px-3 py-2 text-xs text-red-700">
            <span className="flex h-4 w-4 items-center justify-center rounded-full bg-red-100 text-[10px] font-bold">
              !
            </span>
            <p>{authError}</p>
          </div>
        )}

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-4 text-sm"
          noValidate
        >
          {/* Role */}
          <div className="space-y-1.5">
            <label
              htmlFor="role"
              className="block text-[11px] font-semibold tracking-[0.16em] text-slate-600"
            >
              ROLE
            </label>
            <select
              id="role"
              className="h-11 w-full rounded-2xl border border-slate-200 bg-slate-50 px-3 text-sm text-slate-800 outline-none ring-0 transition focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-100"
              {...register("role")}
            >
              <option>Forest Ranger</option>
              <option>Control Room</option>
              <option>Admin</option>
            </select>
            {errors.role && (
              <p className="text-xs text-red-500">{errors.role.message}</p>
            )}
          </div>

          {/* Email */}
          <div className="space-y-1.5">
            <label
              htmlFor="email"
              className="block text-[11px] font-semibold tracking-[0.16em] text-slate-600"
            >
              EMAIL ADDRESS
            </label>
            <div className="flex h-11 items-center rounded-2xl border border-slate-200 bg-slate-50 px-3 text-sm text-slate-800 focus-within:border-emerald-500 focus-within:bg-white focus-within:ring-2 focus-within:ring-emerald-100">
              <span className="mr-2 text-slate-500">@</span>
              <input
                id="email"
                type="email"
                autoComplete="email"
                className="flex-1 bg-transparent text-sm text-slate-800 outline-none placeholder:text-slate-400"
                placeholder="ranger@forest.gov"
                {...register("email")}
              />
            </div>
            {errors.email && (
              <p className="text-xs text-red-500">{errors.email.message}</p>
            )}
          </div>

          {/* Password */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label
                htmlFor="password"
                className="block text-[11px] font-semibold tracking-[0.16em] text-slate-600"
              >
                PASSWORD
              </label>
              <button
                type="button"
                className="text-[11px] font-semibold tracking-[0.16em] text-emerald-600"
              >
                FORGOT PASSWORD?
              </button>
            </div>
            <div className="flex h-11 items-center rounded-2xl border border-slate-200 bg-slate-50 px-3 text-sm text-slate-800 focus-within:border-emerald-500 focus-within:bg-white focus-within:ring-2 focus-within:ring-emerald-100">
              <span className="mr-2 text-slate-400">●●●</span>
              <input
                id="password"
                type="password"
                autoComplete="current-password"
                className="flex-1 bg-transparent text-sm text-slate-800 outline-none placeholder:text-slate-400"
                placeholder="••••••••"
                {...register("password")}
              />
            </div>
            {errors.password && (
              <p className="text-xs text-red-500">{errors.password.message}</p>
            )}
          </div>

          {/* Primary CTA */}
          <div className="pt-1">
            <Button
              type="submit"
              size="lg"
              className="h-11 w-full justify-center rounded-2xl bg-emerald-600 text-sm font-semibold uppercase tracking-[0.16em] text-white hover:bg-emerald-700"
              disabled={isSubmitting}
            >
              {isSubmitting 
                ? "ACCESSING..." 
                : mode === "login" 
                  ? "ACCESS DASHBOARD →" 
                  : "CREATE ACCOUNT →"}
            </Button>
          </div>
        </form>

        {/* Secure connect + providers */}
        <div className="mt-5 space-y-3 text-center">
          <div className="flex items-center justify-center gap-3 text-[11px] font-semibold tracking-[0.16em] text-slate-600">
            <span className="inline-flex h-4 w-4 items-center justify-center rounded-full border border-emerald-500 bg-emerald-400" />
            <span>SECURE CONNECT</span>
            <span className="inline-flex h-4 w-4 items-center justify-center rounded-full border border-emerald-300 bg-emerald-200" />
          </div>

          <div className="flex gap-3">
            <button className="flex h-11 flex-1 items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white text-sm text-slate-700 shadow-sm">
              <span className="h-3 w-3 rounded-full bg-slate-400" />
              <span>Google</span>
            </button>
            <button className="flex h-11 flex-1 items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white text-sm text-slate-700 shadow-sm">
              <span className="h-3 w-3 rounded-full border border-slate-500" />
              <span>Firebase</span>
            </button>
          </div>
        </div>

        <p className="mt-5 text-center text-[10px] uppercase tracking-[0.24em] text-emerald-900/70">
          End-to-end encrypted surveillance link
        </p>
      </div>
    </div>
  );
}
