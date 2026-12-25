"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, MotionConfig } from "framer-motion";
import {
  HiArrowLeft,
  HiArrowRight,
  HiCheckCircle,
  HiOutlineChartBar,
  HiOutlineGlobeAlt,
  HiOutlineLink,
  HiOutlineSparkles,
} from "react-icons/hi";
import { FaGoogle, FaInstagram } from "react-icons/fa";
import { createClient } from "@/lib/supabase/client";

type AuthMode = "signin" | "signup";

interface LoginClientProps {
  initialHandle: string;
  initialPlan: string;
  initialBilling: string;
  initialMode: AuthMode;
}

const plans: Record<string, string> = {
  free: "Free plan",
  pro: "Pro plan",
  "done-for-you": "Done-For-You setup",
};

export default function LoginClient({
  initialHandle,
  initialPlan,
  initialBilling,
  initialMode,
}: LoginClientProps) {
  const router = useRouter();
  const supabase = createClient();

  const [mode, setMode] = useState<AuthMode>(initialMode);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [handle, setHandle] = useState(initialHandle);
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const selectedPlan = plans[initialPlan] ?? plans.free;

  const cleanHandle = handle
    .trim()
    .replace(/^@/, "")
    .replace(/[^a-zA-Z0-9_-]/g, "")
    .toLowerCase();

  const clearMessages = () => {
    setError("");
    setSuccess("");
  };

  const handleSubmit = async (
    event: React.FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();
    clearMessages();

    const normalizedEmail = email.trim().toLowerCase();

    if (!normalizedEmail || !password) {
      setError("Please enter your email and password.");
      return;
    }

    if (password.length < 6) {
      setError("Password must contain at least 6 characters.");
      return;
    }

    if (
      mode === "signup" &&
      cleanHandle.length > 0 &&
      cleanHandle.length < 3
    ) {
      setError("Your username must contain at least 3 characters.");
      return;
    }

    if (
      mode === "signup" &&
      cleanHandle.length > 30
    ) {
      setError("Your username cannot exceed 30 characters.");
      return;
    }

    setLoading(true);

    try {
      if (mode === "signup") {
        const origin = window.location.origin;

        const { data, error: signupError } =
          await supabase.auth.signUp({
            email: normalizedEmail,
            password,
            options: {
              emailRedirectTo: `${origin}/auth/callback?next=/dashboard`,
              data: {
                handle: cleanHandle || null,
                selected_plan: initialPlan,
                billing_cycle: initialBilling,
              },
            },
          });

        if (signupError) {
          throw signupError;
        }

        if (data.session) {
          router.replace("/dashboard");
          router.refresh();
          return;
        }

        setSuccess(
          "Account created! Please check your email to verify your account before signing in.",
        );
      } else {
        const { error: loginError } =
          await supabase.auth.signInWithPassword({
            email: normalizedEmail,
            password,
          });

        if (loginError) {
          throw loginError;
        }

        router.replace("/dashboard");
        router.refresh();
        return;
      }
    } catch (err: unknown) {
      const message =
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again.";

      setError(message);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    clearMessages();
    setGoogleLoading(true);

    try {
      const origin = window.location.origin;

      const { error: oauthError } =
        await supabase.auth.signInWithOAuth({
          provider: "google",
          options: {
            redirectTo: `${origin}/auth/callback?next=/dashboard`,
            queryParams: {
              access_type: "offline",
              prompt: "consent",
            },
          },
        });

      if (oauthError) {
        throw oauthError;
      }
    } catch (err: unknown) {
      const message =
        err instanceof Error
          ? err.message
          : "Google authentication failed.";

      setError(message);
      setGoogleLoading(false);
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#0B0B14] px-5 py-10 text-white md:px-8">
        {/* Background ambient lights */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div className="absolute -left-40 top-0 h-112.5 w-112.5 rounded-full bg-violet-700/20 blur-[150px]" />
          <div className="absolute -right-40 bottom-0 h-125 w-125 rounded-full bg-indigo-700/15 blur-[150px]" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-6xl">
          <Link
            href="/"
            className="mb-9 inline-flex items-center gap-2 text-sm text-white/50 transition hover:text-white"
          >
            <HiArrowLeft />
            Back to home
          </Link>

          <div className="grid overflow-hidden rounded-[30px] border border-white/10 bg-[#11111C]/90 shadow-2xl shadow-black/40 lg:grid-cols-2">
            {/* LEFT: AUTH FORM */}
            <section className="p-6 sm:p-10 lg:p-12">
              <Link href="/" className="mb-10 inline-flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-linear-to-br from-violet-500 to-indigo-600 font-bold">
                  L
                </div>

                <span className="text-xl font-bold tracking-tight">
                  link<span className="text-violet-400">file</span>
                </span>
              </Link>

              <div className="mb-8">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-violet-300">
                  Your digital identity starts here
                </span>

                <h1 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
                  {mode === "signin"
                    ? "Welcome back."
                    : "Create your space."}
                </h1>

                <p className="mt-3 text-sm leading-6 text-white/45">
                  {mode === "signin"
                    ? "Sign in to manage your digital identity."
                    : "Join LinkFile and bring everything together."}
                </p>
              </div>

              {/* Tabs */}
              <div className="mb-7 grid grid-cols-2 rounded-xl border border-white/8 bg-white/[0.035] p-1">
                <button
                  type="button"
                  onClick={() => {
                    setMode("signin");
                    clearMessages();
                  }}
                  className={`rounded-lg py-3 text-sm font-medium transition ${
                    mode === "signin"
                      ? "bg-violet-600 text-white shadow-lg"
                      : "text-white/45 hover:text-white"
                  }`}
                >
                  Sign in
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setMode("signup");
                    clearMessages();
                  }}
                  className={`rounded-lg py-3 text-sm font-medium transition ${
                    mode === "signup"
                      ? "bg-violet-600 text-white shadow-lg"
                      : "text-white/45 hover:text-white"
                  }`}
                >
                  Sign up
                </button>
              </div>

              {/* Plan context */}
              {mode === "signup" && (
                <div className="mb-6 flex items-center justify-between rounded-xl border border-violet-400/15 bg-violet-500/[0.07] p-4">
                  <div>
                    <p className="text-[10px] uppercase tracking-wider text-violet-300">
                      Selected plan
                    </p>

                    <p className="mt-1 text-sm font-semibold">
                      {selectedPlan}
                    </p>

                    {initialPlan === "pro" && (
                      <p className="mt-1 text-xs text-white/40">
                        {initialBilling === "yearly"
                          ? "Annual billing"
                          : "Monthly billing"}
                      </p>
                    )}
                  </div>

                  <HiOutlineSparkles
                    size={22}
                    className="text-violet-300"
                  />
                </div>
              )}

              {/* Error */}
              {error && (
                <div
                  role="alert"
                  className="mb-5 rounded-xl border border-red-400/20 bg-red-500/10 px-4 py-3 text-sm text-red-300"
                >
                  {error}
                </div>
              )}

              {/* Success */}
              {success && (
                <div
                  role="status"
                  className="mb-5 flex gap-2 rounded-xl border border-green-400/20 bg-green-500/10 px-4 py-3 text-sm leading-6 text-green-300"
                >
                  <HiCheckCircle className="mt-0.5 shrink-0" size={18} />
                  {success}
                </div>
              )}

              {/* Google */}
              <button
                type="button"
                onClick={() => void handleGoogleLogin()}
                disabled={googleLoading || loading}
                className="flex w-full items-center justify-center gap-3 rounded-xl border border-white/10 bg-white/[0.035] py-3.5 text-sm font-medium transition hover:bg-white/8 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {googleLoading ? (
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/20 border-t-white" />
                ) : (
                  <FaGoogle />
                )}

                Continue with Google
              </button>

              <div className="my-7 flex items-center gap-4">
                <div className="h-px flex-1 bg-white/8" />
                <span className="text-xs text-white/30">
                  OR CONTINUE WITH EMAIL
                </span>
                <div className="h-px flex-1 bg-white/8" />
              </div>

              {/* Email form */}
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-sm font-medium text-white/70"
                  >
                    Email address
                  </label>

                  <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-white/10 bg-white/[0.035] px-4 py-3.5 text-sm text-white outline-none transition placeholder:text-white/25 focus:border-violet-500/60 focus:ring-2 focus:ring-violet-500/10"
                  />
                </div>

                {mode === "signup" && (
                  <div>
                    <label
                      htmlFor="handle"
                      className="mb-2 block text-sm font-medium text-white/70"
                    >
                      Choose your username
                    </label>

                    <div className="flex items-center rounded-xl border border-white/10 bg-white/[0.035] px-4 focus-within:border-violet-500/60">
                      <span className="shrink-0 text-sm text-white/30">
                        linkfile.app/
                      </span>

                      <input
                        id="handle"
                        type="text"
                        value={handle}
                        onChange={(event) => setHandle(event.target.value)}
                        placeholder="yourname"
                        maxLength={30}
                        autoComplete="username"
                        className="w-full min-w-0 bg-transparent py-3.5 pl-1 text-sm outline-none placeholder:text-white/25"
                      />
                    </div>

                    <p className="mt-2 text-xs text-white/30">
                      Your unique LinkFile address.
                    </p>
                  </div>
                )}

                <div>
                  <div className="mb-2 flex items-center justify-between">
                    <label
                      htmlFor="password"
                      className="text-sm font-medium text-white/70"
                    >
                      Password
                    </label>

                    {mode === "signin" && (
                      <Link
                        href="/forgot-password"
                        className="text-xs text-violet-300 hover:text-violet-200"
                      >
                        Forgot password?
                      </Link>
                    )}
                  </div>

                  <input
                    id="password"
                    type="password"
                    required
                    minLength={6}
                    autoComplete={
                      mode === "signup"
                        ? "new-password"
                        : "current-password"
                    }
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    placeholder="Enter your password"
                    className="w-full rounded-xl border border-white/10 bg-white/[0.035] px-4 py-3.5 text-sm text-white outline-none transition placeholder:text-white/25 focus:border-violet-500/60 focus:ring-2 focus:ring-violet-500/10"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading || googleLoading}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-linear-to-r from-violet-600 to-indigo-600 py-4 text-sm font-semibold shadow-lg shadow-violet-900/20 transition hover:from-violet-500 hover:to-indigo-500 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {loading ? (
                    <>
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                      Please wait...
                    </>
                  ) : (
                    <>
                      {mode === "signin"
                        ? "Sign in to your account"
                        : "Create your account"}
                      <HiArrowRight />
                    </>
                  )}
                </button>
              </form>

              <p className="mt-7 text-center text-xs leading-6 text-white/30">
                By continuing, you agree to our{" "}
                <Link href="/terms" className="text-white/60 hover:text-white">
                  Terms
                </Link>{" "}
                and{" "}
                <Link
                  href="/privacy"
                  className="text-white/60 hover:text-white"
                >
                  Privacy Policy
                </Link>
                .
              </p>
            </section>

            {/* RIGHT: LIVE PREVIEW */}
            <aside className="relative hidden overflow-hidden border-l border-white/[0.07] bg-linear-to-br from-violet-950/40 via-[#131222] to-indigo-950/30 p-10 lg:flex lg:flex-col lg:justify-between">
              <div className="absolute -right-32 top-20 h-96 w-96 rounded-full bg-violet-600/15 blur-[110px]" />

              <div className="relative z-10">
                <span className="rounded-full border border-violet-400/20 bg-violet-500/10 px-4 py-2 text-xs text-violet-300">
                  YOUR DIGITAL SPACE
                </span>

                <h2 className="mt-8 max-w-md text-4xl font-semibold leading-tight tracking-tight">
                  Everything connected.
                  <br />
                  <span className="text-violet-300">
                    One beautiful identity.
                  </span>
                </h2>

                <p className="mt-5 max-w-sm text-sm leading-7 text-white/45">
                  Showcase your personality, work, content and social presence
                  through one customizable Bento portfolio.
                </p>
              </div>

              {/* Preview card */}
              <div className="relative z-10 my-12 rounded-[26px] border border-white/10 bg-white/4 p-5 shadow-2xl backdrop-blur-xl">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-white/40">
                    linkfile.app/{cleanHandle || "yourname"}
                  </span>

                  <HiOutlineGlobeAlt className="text-violet-300" />
                </div>

                <div className="mt-6 flex items-center gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br from-violet-500 to-indigo-600 text-xl font-bold">
                    {cleanHandle ? cleanHandle[0].toUpperCase() : "Y"}
                  </div>

                  <div>
                    <h3 className="text-base font-semibold">
                      {cleanHandle || "Your Name"}
                    </h3>
                    <p className="mt-1 text-xs text-white/40">
                      Your digital identity
                    </p>
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-3">
                  <div className="rounded-xl border border-white/10 bg-white/4 p-4">
                    <HiOutlineLink className="text-violet-300" size={20} />
                    <p className="mt-3 text-xs font-semibold">Social links</p>
                    <p className="mt-1 text-[10px] text-white/35">
                      All connected
                    </p>
                  </div>

                  <div className="rounded-xl border border-white/10 bg-white/4 p-4">
                    <HiOutlineChartBar
                      className="text-indigo-300"
                      size={20}
                    />
                    <p className="mt-3 text-xs font-semibold">Analytics</p>
                    <p className="mt-1 text-[10px] text-white/35">
                      Understand your audience
                    </p>
                  </div>
                </div>

                <div className="mt-3 flex items-center gap-3 rounded-xl border border-violet-400/15 bg-violet-500/8 p-4">
                  <FaInstagram className="text-pink-400" />
                  <span className="text-xs text-white/65">
                    Your social presence, in one place.
                  </span>
                </div>
              </div>

              <div className="relative z-10 flex items-center gap-3 border-t border-white/10 pt-6">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-green-400/10 text-green-400">
                  <HiCheckCircle size={18} />
                </div>

                <div>
                  <p className="text-xs font-semibold">
                    Free to get started
                  </p>
                  <p className="mt-1 text-[10px] text-white/35">
                    Upgrade whenever you are ready.
                  </p>
                </div>
              </div>
            </aside>
          </div>

          <p className="mt-7 text-center text-xs text-white/25">
            © {new Date().getFullYear()} LinkFile. All rights reserved.
          </p>
        </div>
      </main>
    </MotionConfig>
  );
}