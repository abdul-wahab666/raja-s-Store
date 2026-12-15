// Modified for the independent student store template.

// app/login/page.tsx
"use client";

import { Suspense, FormEvent, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { AuthShowcase } from "@/app/components/auth-showcase";
import { HiOutlineMail, HiOutlineLockClosed } from "react-icons/hi";

export const dynamic = "force-dynamic";

// ✅ typed easing (Vercel-safe)
const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];
const EASE_IN_OUT: [number, number, number, number] = [0.65, 0, 0.35, 1];

function LoginPageInner() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const callbackUrl = searchParams.get("callbackUrl") || "/";

  const [form, setForm] = useState({ email: "", password: "" });
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setLoading(true);

    const result = await signIn("credentials", {
      email: form.email,
      password: form.password,
      redirect: false,
      callbackUrl,
    });

    if (result?.error) {
      setErrorMsg("Invalid email or password");
      setLoading(false);
      return;
    }

    router.push(callbackUrl);
  };

  return (
    <div className="relative min-h-[calc(100dvh-12rem)] overflow-hidden rounded-2xl sm:rounded-3xl bg-slate-950 text-slate-50">
      {/* Premium animated background */}
      <div className="pointer-events-none absolute inset-0">
        <motion.div
          className="absolute -left-32 -top-32 h-[30rem] w-[30rem] rounded-full bg-slate-700/30 blur-3xl"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: EASE_OUT }}
        />
        <motion.div
          className="absolute -right-32 -bottom-32 h-[30rem] w-[30rem] rounded-full bg-cyan-500/20 blur-3xl"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: EASE_OUT, delay: 0.05 }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-950/70 to-slate-900/60" />

        {/* subtle grid */}
        <div
          className="absolute inset-0 opacity-[0.08]"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.12) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
      </div>

      <div className="store-auth-content relative flex min-h-[calc(100dvh-12rem)] items-center justify-center px-4 py-8 sm:px-8 sm:py-12">
        <div className="grid w-full max-w-5xl items-center gap-5 sm:gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-8">
          <AuthShowcase mode="login" />


          {/* Right side (login card) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE_OUT, delay: 0.05 }}
            className="w-full"
          >
            <motion.div
              whileHover={{ y: -3 }}
              transition={{ duration: 0.25, ease: EASE_IN_OUT }}
              className="relative w-full rounded-3xl border border-white/10 bg-white text-slate-900 shadow-2xl shadow-black/35 backdrop-blur p-4 sm:p-7"
            >
              {/* top glow */}
              <div className="pointer-events-none absolute inset-x-0 -top-10 mx-auto h-24 w-72 rounded-full bg-cyan-400/20 blur-3xl" />

              {/* mobile logo */}
              <div className="mb-5 flex items-center justify-center lg:hidden">
                <div className="flex items-center gap-3">
                  <div className="relative h-11 w-11 overflow-hidden rounded-2xl border border-slate-200 bg-white">
                    <Image
                      src="/pktrendoraa-mark.png"
                      alt="PkTrendoraa"
                      fill
                      className="object-contain p-2"
                      priority
                    />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-900">PkTrendoraa</p>
                    <p className="text-xs text-slate-500">Log in</p>
                  </div>
                </div>
              </div>

              <div className="mb-5 text-center space-y-1">
                <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-slate-900">
                  Log in to your account
                </h2>
                <p className="text-xs sm:text-sm text-slate-500">
                  Sign in to track your orders and continue shopping.
                </p>
              </div>

              {errorMsg && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25, ease: EASE_OUT }}
                  className="mb-4 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs sm:text-sm text-red-700"
                >
                  {errorMsg}
                </motion.div>
              )}

              <form onSubmit={handleSubmit} className="space-y-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Email
                  </label>
                  <motion.div
                    whileFocus={{ scale: 1.01 }}
                    transition={{ duration: 0.2, ease: EASE_IN_OUT }}
                    className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 focus-within:border-cyan-500 focus-within:ring-2 focus-within:ring-cyan-100"
                  >
                    <HiOutlineMail className="h-4 w-4 text-slate-400" />
                    <input
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      className="min-w-0 w-full bg-transparent text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
                      placeholder="you@example.com"
                      required
                    />
                  </motion.div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Password
                  </label>
                  <motion.div
                    whileFocus={{ scale: 1.01 }}
                    transition={{ duration: 0.2, ease: EASE_IN_OUT }}
                    className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 focus-within:border-cyan-500 focus-within:ring-2 focus-within:ring-cyan-100"
                  >
                    <HiOutlineLockClosed className="h-4 w-4 text-slate-400" />
                    <input
                      name="password"
                      type="password"
                      value={form.password}
                      onChange={handleChange}
                      className="min-w-0 w-full bg-transparent text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
                      placeholder="Your password"
                      required
                    />
                  </motion.div>
                  <p className="mt-1 text-[10px] text-slate-500">
                    Keep this secure — don&apos;t share your password with anyone.
                  </p>
                </div>

                <motion.button
                  type="submit"
                  disabled={loading}
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.2, ease: EASE_IN_OUT }}
                  className="mt-3 w-full rounded-full bg-gradient-to-r from-cyan-700 to-teal-600 px-4 py-2.5 text-sm font-semibold text-white shadow-md hover:from-cyan-800 hover:to-teal-700 active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {loading ? "Logging in..." : "Log in"}
                </motion.button>
              </form>

              <p className="mt-4 text-[11px] sm:text-xs text-center text-slate-500">
                By signing in, you can keep up with your PkTrendoraa orders
                (no spam, only order info).
              </p>

              <p className="mt-4 text-[11px] sm:text-xs text-center text-slate-600">
                Don&apos;t have an account?{" "}
                <Link
                  href="/register"
                  className="font-semibold text-cyan-700 hover:text-teal-700 hover:underline"
                >
                  Create one
                </Link>
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-[calc(100dvh-12rem)] flex items-center justify-center bg-slate-950 text-slate-300 text-sm">
          Loading login…
        </div>
      }
    >
      <LoginPageInner />
    </Suspense>
  );
}
