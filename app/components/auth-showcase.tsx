"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { HiOutlineCube, HiOutlineDevicePhoneMobile, HiOutlineSparkles } from "react-icons/hi2";

type AuthShowcaseProps = {
  mode: "login" | "register";
};

const content = {
  login: {
    eyebrow: "YOUR TECH, ALL IN ONE PLACE",
    title: "Welcome back to your",
    highlight: "everyday setup.",
    description: "Sign in to follow your orders and find useful mobile, PC, and audio gear for your day.",
    features: ["Track your orders", "Explore tech essentials", "Easy checkout"],
  },
  register: {
    eyebrow: "MAKE ROOM FOR BETTER TECH",
    title: "Build your",
    highlight: "everyday setup.",
    description: "Create your account and discover accessories for work, study, gaming, and everyday listening.",
    features: ["Mobile accessories", "Audio & earbuds", "PC essentials"],
  },
} as const;

const icons = [HiOutlineCube, HiOutlineDevicePhoneMobile, HiOutlineSparkles];

export function AuthShowcase({ mode }: AuthShowcaseProps) {
  const copy = content[mode];

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="relative flex h-28 items-center justify-between overflow-hidden rounded-2xl border border-cyan-300/15 bg-[#071724] px-4 text-white shadow-lg shadow-slate-950/20 lg:hidden"
      >
        <div className="relative z-10">
          <p className="text-[10px] font-bold tracking-[0.18em] text-cyan-200">MOBILE · PC · AUDIO</p>
          <p className="mt-1 max-w-[150px] text-sm font-semibold leading-5">
            {mode === "login" ? "Your everyday tech, ready." : "Find your next everyday essential."}
          </p>
        </div>
        <div className="relative h-28 w-36 shrink-0">
          <Image src="/tech-showroom.svg" alt="Earbuds, headphones, and smartphone" fill sizes="140px" className="object-contain" />
        </div>
      </motion.div>

      <motion.aside
        initial={{ opacity: 0, x: -18 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="relative hidden min-h-[590px] flex-col overflow-hidden rounded-[2rem] border border-cyan-300/15 bg-[#071724] p-7 text-white shadow-2xl shadow-slate-950/30 lg:flex xl:p-8"
      >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(103,232,249,.3) 1px, transparent 1px), linear-gradient(to bottom, rgba(103,232,249,.3) 1px, transparent 1px)",
          backgroundSize: "36px 36px",
        }}
      />
      <div aria-hidden className="pointer-events-none absolute -right-24 -top-20 h-72 w-72 rounded-full bg-cyan-400/20 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -bottom-28 -left-24 h-72 w-72 rounded-full bg-teal-500/15 blur-3xl" />

      <div className="relative z-10 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="relative h-11 w-11 overflow-hidden rounded-2xl border border-white/10 bg-white">
            <Image src="/pktrendoraa-mark.png" alt="" fill className="object-contain p-1" priority />
          </div>
          <div>
            <p className="text-sm font-bold tracking-tight">PkTrendoraa</p>
            <p className="text-xs text-cyan-100/65">Mobile &amp; PC Accessories</p>
          </div>
        </div>
        <span className="rounded-full border border-cyan-200/20 bg-cyan-200/10 px-3 py-1.5 text-[10px] font-semibold tracking-[0.14em] text-cyan-100">
          {mode === "login" ? "WELCOME BACK" : "JOIN THE STORE"}
        </span>
      </div>

      <div className="relative z-10 mt-8">
        <p className="inline-flex items-center gap-2 text-[10px] font-bold tracking-[0.2em] text-cyan-200">
          <span className="h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_12px_rgba(103,232,249,.9)]" />
          {copy.eyebrow}
        </p>
        <h1 className="mt-3 max-w-lg text-3xl font-black leading-[1.08] tracking-tight xl:text-[2.6rem]">
          {copy.title} <span className="bg-gradient-to-r from-cyan-200 to-teal-300 bg-clip-text text-transparent">{copy.highlight}</span>
        </h1>
        <p className="mt-3 max-w-md text-sm leading-6 text-slate-300">{copy.description}</p>
      </div>

      <div className="relative z-10 mx-auto mt-1 w-full max-w-[510px] flex-1 min-h-[230px]">
        <Image
          src="/tech-showroom.svg"
          alt="Earbuds, headphones, and a smartphone"
          fill
          priority
          sizes="(min-width: 1280px) 500px, 42vw"
          className="object-contain drop-shadow-[0_22px_30px_rgba(0,0,0,.28)]"
        />
      </div>

      <div className="relative z-10 grid grid-cols-3 gap-2 border-t border-white/10 pt-4">
        {copy.features.map((feature, index) => {
          const Icon = icons[index];
          return (
            <div key={feature} className="flex min-w-0 items-center gap-2 rounded-xl bg-white/[0.045] px-2.5 py-2.5 text-[10px] font-medium text-slate-200 xl:text-[11px]">
              <Icon className="h-4 w-4 shrink-0 text-cyan-300" />
              <span>{feature}</span>
            </div>
          );
        })}
      </div>
      </motion.aside>
    </>
  );
}
