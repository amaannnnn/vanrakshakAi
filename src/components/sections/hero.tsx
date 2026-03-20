"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import Image from "next/image";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-slate-950 text-white">
      {/* Tiger background - explicit layer so image is visible */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/tiger-v2.jpg"
          alt="Tiger close-up representing VanRakshak AI"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-slate-950/85 via-slate-950/60 to-transparent"
          aria-hidden
        />
      </div>

      <header className="relative z-10 mx-auto flex max-w-6xl items-center justify-between px-4 py-4 text-sm sm:px-6 lg:px-8">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 text-xs font-bold tracking-tight">
            VR
          </div>
          <div className="flex flex-col leading-tight">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-200">
              VanRakshak
            </span>
            <span className="text-[10px] text-slate-400">
              Forest Surveillance AI
            </span>
          </div>
        </div>
        <nav className="hidden items-center gap-6 text-xs text-slate-200/80 sm:flex" />
        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className="hidden text-xs font-medium text-slate-200/90 hover:text-white sm:inline"
          >
            Sign in
          </Link>
          <Button
            asChild
            className="h-8 rounded-full px-4 text-xs font-semibold"
          >
            <Link href="/login">Login</Link>
          </Button>
        </div>
      </header>

      <div className="relative z-10 mx-auto flex max-w-6xl flex-col px-4 pb-20 pt-8 sm:px-6 lg:px-8 lg:pb-28 lg:pt-16">
        <motion.div
          className="max-w-xl space-y-6"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-emerald-500/10 px-4 py-1 text-xs font-medium text-emerald-300 ring-1 ring-emerald-500/40">
            shield_person · Forest surveillance &amp; threat detection
          </span>

          <h1 className="text-balance text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            VanRakshak AI:{" "}
            <span className="text-emerald-300">Forest&apos;s</span>{" "}
            <span className="text-sky-200">Ultimate</span>{" "}
            <span className="text-emerald-200">Guardian</span>
          </h1>

          <p className="max-w-md text-sm text-slate-200 sm:text-base">
            An AI-powered guardian that watches over every trail, canopy, and
            patrol route – detecting threats early so your rangers can protect
            what matters most.
          </p>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button size="lg" className="w-full sm:w-auto">
              Explore the platform
            </Button>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-300/90 sm:text-sm">
            <span>• Poaching &amp; intrusion alerts</span>
            <span>• Fire &amp; climate risk signals</span>
            <span>• Ranger safety monitoring</span>
          </div>
        </motion.div>

        <div className="mt-16 flex flex-wrap items-center gap-6 text-xs text-slate-200/80 sm:text-sm">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            <span>Live forest command center</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="inline-flex h-2 w-2 rounded-full bg-sky-400" />
            <span>Trusted by conservation teams</span>
          </div>
        </div>
      </div>
    </section>
  );
}

