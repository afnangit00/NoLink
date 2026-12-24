'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
// Small inline SVG icons keep this page independent of an optional icon package.
type IconProps = { className?: string };
const makeIcon = (content: React.ReactNode) =>
  function InlineIcon({ className }: IconProps) {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
      >
        {content}
      </svg>
    );
  };

const ArrowRight = makeIcon(<><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></>);
const ArrowUpRight = makeIcon(<><path d="M7 17 17 7" /><path d="M7 7h10v10" /></>);
const Sparkles = makeIcon(<><path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z" /><path d="m19 14 .9 2.1L22 17l-2.1.9L19 20l-.9-2.1L16 17l2.1-.9L19 14Z" /></>);
const Globe = makeIcon(<><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18" /></>);
const Zap = makeIcon(<path d="m13 2-9 12h7l-1 8 10-13h-7l1-7Z" />);
const ShieldCheck = makeIcon(<><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" /><path d="m9 12 2 2 4-4" /></>);
const Palette = makeIcon(<><path d="M12 3a9 9 0 1 0 0 18h1a2 2 0 0 0 1-3.7 1.5 1.5 0 0 1 1-2.8h1a5 5 0 0 0 5-5c0-3.6-4-6.5-9-6.5Z" /><path d="M7.5 11h.01M10 7.5h.01M15 7.5h.01M18 11h.01" /></>);
const Instagram = makeIcon(<><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17.5 6.5h.01" /></>);
const Youtube = makeIcon(<><rect x="3" y="6" width="18" height="12" rx="3" /><path d="m10 9 5 3-5 3V9Z" /></>);
const Github = makeIcon(<><path d="M9 19c-4.5 1.5-4.5-2.5-6-3m12 6v-3.9a3.4 3.4 0 0 0-.9-2.6c3-.3 6.1-1.5 6.1-6.8a5.3 5.3 0 0 0-1.4-3.7 4.9 4.9 0 0 0-.1-3.7S17.5 1 15 3a13.4 13.4 0 0 0-7 0C5.5 1 4.3 1.3 4.3 1.3a4.9 4.9 0 0 0-.1 3.7 5.3 5.3 0 0 0-1.4 3.7c0 5.3 3.1 6.5 6.1 6.8A3.4 3.4 0 0 0 8 18.1V22" /></>);
const Linkedin = makeIcon(<><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M8 10v7m0-10h.01M12 17v-7m0 3a3 3 0 0 1 6 0v4" /></>);
const Check = makeIcon(<path d="m5 12 4 4L19 6" />);
const ChevronDown = makeIcon(<path d="m6 9 6 6 6-6" />);
const BarChart3 = makeIcon(<><path d="M3 3v18h18" /><path d="M18 17V9M13 17V5M8 17v-3" /></>);
const Layers = makeIcon(<><path d="m12 2 9 5-9 5-9-5 9-5Z" /><path d="m3 12 9 5 9-5M3 17l9 5 9-5" /></>);

type ThemeKey = 'aurora' | 'sunset' | 'ocean' | 'emerald';

const THEMES: Record<
  ThemeKey,
  {
    name: string;
    swatch: string;
    gradientText: string;
    button: string;
    glow1: string;
    glow2: string;
    phoneBg: string;
    avatar: string;
    badge: string;
  }
> = {
  aurora: {
    name: 'Aurora',
    swatch: 'from-violet-600 via-fuchsia-500 to-pink-500',
    gradientText: 'from-violet-600 via-fuchsia-500 to-pink-500',
    button: 'bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-700 hover:to-fuchsia-700',
    glow1: 'bg-violet-400/30',
    glow2: 'bg-fuchsia-300/30',
    phoneBg: 'from-violet-50 via-white to-fuchsia-50',
    avatar: 'from-violet-600 to-fuchsia-500',
    badge: 'bg-violet-100 text-violet-700 border-violet-200',
  },
  sunset: {
    name: 'Sunset',
    swatch: 'from-orange-500 via-rose-500 to-pink-500',
    gradientText: 'from-orange-500 via-rose-500 to-pink-500',
    button: 'bg-gradient-to-r from-orange-500 to-rose-500 hover:from-orange-600 hover:to-rose-600',
    glow1: 'bg-orange-300/35',
    glow2: 'bg-rose-300/30',
    phoneBg: 'from-orange-50 via-white to-rose-50',
    avatar: 'from-orange-500 to-rose-500',
    badge: 'bg-orange-100 text-orange-700 border-orange-200',
  },
  ocean: {
    name: 'Ocean',
    swatch: 'from-blue-600 via-cyan-500 to-teal-400',
    gradientText: 'from-blue-600 via-cyan-500 to-teal-500',
    button: 'bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600',
    glow1: 'bg-blue-400/25',
    glow2: 'bg-cyan-300/30',
    phoneBg: 'from-blue-50 via-white to-cyan-50',
    avatar: 'from-blue-600 to-cyan-500',
    badge: 'bg-blue-100 text-blue-700 border-blue-200',
  },
  emerald: {
    name: 'Emerald',
    swatch: 'from-emerald-500 via-teal-500 to-cyan-500',
    gradientText: 'from-emerald-600 via-teal-500 to-cyan-600',
    button: 'bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-700 hover:to-teal-600',
    glow1: 'bg-emerald-300/30',
    glow2: 'bg-teal-300/30',
    phoneBg: 'from-emerald-50 via-white to-teal-50',
    avatar: 'from-emerald-500 to-teal-500',
    badge: 'bg-emerald-100 text-emerald-700 border-emerald-200',
  },
};

const DEMO_LINKS = [
  { label: 'Portfolio Website', icon: Globe, accent: 'bg-violet-100 text-violet-700' },
  { label: 'YouTube Channel', icon: Youtube, accent: 'bg-red-100 text-red-600' },
  { label: 'Instagram', icon: Instagram, accent: 'bg-pink-100 text-pink-600' },
  { label: 'GitHub Projects', icon: Github, accent: 'bg-neutral-200 text-neutral-900' },
];

const FAQS = [
  {
    q: 'Is LinkFile really free to start?',
    a: 'Yes! You can claim your own subdomain, customize your profile, and publish your links on the Free plan with zero credit card required.',
  },
  {
    q: 'How does my custom subdomain work?',
    a: 'When you claim a username like "afnan", your page automatically goes live on afnan.linkfile.com using edge middleware routing.',
  },
  {
    q: 'Can I edit or reorder my links anytime?',
    a: 'Yes. From your dashboard you can add new links, move them up or down, hide/show individual links, or update your bio instantly.',
  },
  {
    q: 'Is my data secure?',
    a: 'All accounts and links are protected with Supabase Authentication and Row Level Security (RLS), so only you can edit your profile.',
  },
];

export default function HomePage() {
  const router = useRouter();
  const [username, setUsername] = useState('');
  const [theme, setTheme] = useState<ThemeKey>('aurora');
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const rootDomain = process.env.NEXT_PUBLIC_ROOT_DOMAIN || 'linkfile.com';

  const active = THEMES[theme];
  const previewHandle =
    username.toLowerCase().replace(/[^a-z0-9-]/g, '') || 'afnan';

  const handleClaim = (e: FormEvent) => {
    e.preventDefault();
    const clean = username.toLowerCase().replace(/[^a-z0-9-]/g, '');
    if (clean) {
      router.push(`/login?username=${encodeURIComponent(clean)}`);
    } else {
      router.push('/login');
    }
  };

  return (
    <div className="min-h-screen bg-[#fafafa] text-neutral-950 selection:bg-violet-600 selection:text-white overflow-x-clip">
      {/* Vibrant Ambient Blobs */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div
          className={`absolute -top-32 -left-24 h-120 w-120 rounded-full blur-3xl transition-colors duration-700 ${active.glow1}`}
        />
        <div
          className={`absolute top-24 -right-24 h-115 w-115 rounded-full blur-3xl transition-colors duration-700 ${active.glow2}`}
        />
        <div className="absolute bottom-0 left-1/3 h-95 w-95 rounded-full bg-amber-200/20 blur-3xl" />
      </div>

      {/* Navbar */}
      <header className="sticky top-0 z-40 px-4 pt-4">
        <nav className="max-w-6xl mx-auto flex items-center justify-between rounded-full border border-white/60 bg-white/80 backdrop-blur-md px-5 py-3 shadow-[0_8px_30px_rgba(0,0,0,0.04)]">
          <Link
            href="/"
            className="flex items-center gap-2 font-bold tracking-tight text-base"
          >
            <span
              className={`w-8 h-8 rounded-full bg-linear-to-tr ${active.avatar} text-white flex items-center justify-center shadow-sm`}
            >
              <Sparkles className="w-4 h-4" />
            </span>
            <span>LinkFile</span>
          </Link>

          <div className="hidden md:flex items-center gap-7 text-xs font-medium text-neutral-600">
            <a href="#features" className="hover:text-neutral-950 transition">
              Features
            </a>
            <a href="#how-it-works" className="hover:text-neutral-950 transition">
              How it works
            </a>
            <a href="#pricing" className="hover:text-neutral-950 transition">
              Pricing
            </a>
            <a href="#faq" className="hover:text-neutral-950 transition">
              FAQ
            </a>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/login"
              className="text-xs sm:text-sm font-medium text-neutral-700 hover:text-neutral-950 px-3 py-2 transition"
            >
              Sign In
            </Link>
            <Link
              href="/dashboard"
              className={`inline-flex items-center gap-1.5 rounded-full text-white text-xs sm:text-sm font-medium px-4 py-2 transition shadow-sm ${active.button}`}
            >
              <span>Dashboard</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <main className="max-w-6xl mx-auto px-5 pt-14 pb-20 sm:pt-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Copy */}
          <div className="lg:col-span-7 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold mb-6 ${active.badge}`}
            >
              <span className="w-2 h-2 rounded-full bg-current animate-pulse" />
              <span>Your own colorful subdomain in seconds</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08 }}
              className="text-4xl sm:text-6xl font-bold tracking-tight leading-[1.06] text-neutral-950"
            >
              One vibrant link on your own{' '}
              <span
                className={`bg-linear-to-r ${active.gradientText} bg-clip-text text-transparent`}
              >
                subdomain.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.16 }}
              className="mt-5 text-base sm:text-lg text-neutral-600 max-w-xl mx-auto lg:mx-0 leading-relaxed"
            >
              Stand out beyond boring bio pages. Claim{' '}
              <span className="font-semibold text-neutral-900">
                {previewHandle}.{rootDomain}
              </span>
              , pick a vibrant color mood, and organize every important link in one place.
            </motion.p>

            {/* Claim Bar */}
            <motion.form
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.22 }}
              onSubmit={handleClaim}
              className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 max-w-lg mx-auto lg:mx-0"
            >
              <div className="flex-1 flex items-center rounded-full bg-white border border-black/12 px-4 py-3 shadow-sm focus-within:border-neutral-900 focus-within:ring-2 focus-within:ring-violet-500/20 transition">
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="yourname"
                  aria-label="Claim your subdomain username"
                  className="w-full bg-transparent text-sm font-medium text-neutral-900 placeholder:text-neutral-400 focus:outline-none"
                />
                <span className="text-xs font-medium text-neutral-400 shrink-0 pl-1">
                  .{rootDomain}
                </span>
              </div>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`inline-flex items-center justify-center gap-2 rounded-full text-white text-sm font-semibold px-6 py-3.5 transition shadow-md shrink-0 ${active.button}`}
              >
                <span>Claim free</span>
                <ArrowRight className="w-4 h-4" />
              </motion.button>
            </motion.form>

            {/* Live Theme Switcher */}
            <div className="mt-6 flex flex-wrap items-center justify-center lg:justify-start gap-2.5">
              <span className="text-xs font-medium text-neutral-500 mr-1">
                Try theme:
              </span>
              {(Object.keys(THEMES) as ThemeKey[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setTheme(key)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium border transition ${
                    theme === key
                      ? 'bg-neutral-950 text-white border-neutral-950 shadow-sm'
                      : 'bg-white text-neutral-700 border-black/10 hover:border-black/25'
                  }`}
                >
                  <span
                    className={`w-3 h-3 rounded-full bg-linear-to-tr ${THEMES[key].swatch}`}
                  />
                  <span>{THEMES[key].name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Right Live Phone Preview */}
          <div className="lg:col-span-5 flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="relative w-full max-w-82.5"
            >
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -top-4 -left-5 z-20 hidden sm:flex items-center gap-2 rounded-full bg-white border border-black/8 px-3.5 py-2 shadow-lg text-xs font-semibold"
              >
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                <span>{previewHandle}.{rootDomain}</span>
              </motion.div>

              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
                className="absolute -bottom-4 -right-5 z-20 hidden sm:flex items-center gap-2 rounded-2xl bg-neutral-950 text-white px-4 py-2.5 shadow-xl text-xs font-medium"
              >
                <Zap className="w-3.5 h-3.5 text-amber-400" />
                <span>Instant live preview</span>
              </motion.div>

              <div
                className={`rounded-[2.6rem] border-[6px] border-neutral-950 bg-linear-to-b ${active.phoneBg} p-5 shadow-[0_30px_70px_rgba(0,0,0,0.14)] transition-all duration-500`}
              >
                <div className="w-20 h-1.5 rounded-full bg-neutral-900/15 mx-auto mb-6" />

                <div className="flex flex-col items-center text-center">
                  <div
                    className={`w-20 h-20 rounded-full bg-linear-to-tr ${active.avatar} text-white flex items-center justify-center text-xl font-bold uppercase shadow-md mb-3`}
                  >
                    {previewHandle.slice(0, 2)}
                  </div>
                  <h2 className="text-base font-bold text-neutral-950">
                    @{previewHandle}
                  </h2>
                  <p className="text-xs text-neutral-600 mt-1 max-w-50">
                    Creator & Developer building colorful experiences on the web.
                  </p>
                </div>

                <div className="mt-6 space-y-2.5">
                  {DEMO_LINKS.map((item) => {
                    const Icon = item.icon;
                    return (
                      <motion.div
                        key={item.label}
                        whileHover={{ y: -2, scale: 1.015 }}
                        className="flex items-center justify-between rounded-full bg-white/90 backdrop-blur-sm border border-black/8 px-3.5 py-2.5 shadow-[0_4px_14px_rgba(0,0,0,0.04)]"
                      >
                        <span
                          className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 ${item.accent}`}
                        >
                          <Icon className="w-3.5 h-3.5" />
                        </span>
                        <span className="text-xs font-semibold text-neutral-900">
                          {item.label}
                        </span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-neutral-400 shrink-0" />
                      </motion.div>
                    );
                  })}
                </div>

                <div className="mt-6 flex items-center justify-center gap-3.5 text-neutral-400">
                  <Linkedin className="w-4 h-4" />
                  <Instagram className="w-4 h-4" />
                  <Youtube className="w-4 h-4" />
                  <Github className="w-4 h-4" />
                </div>

                <p className="mt-5 text-center text-[10px] font-semibold text-neutral-400">
                  Powered by LinkFile
                </p>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Highlights Strip */}
        <section className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-3.5">
          {[
            { value: '< 1 min', label: 'Setup time' },
            { value: '100%', label: 'Mobile responsive' },
            { value: '*.domain', label: 'Custom subdomains' },
            { value: 'RLS', label: 'Protected by Supabase' },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl bg-white/80 backdrop-blur-sm border border-black/8 p-5 text-center shadow-2xs"
            >
              <p
                className={`text-2xl font-bold bg-linear-to-r ${active.gradientText} bg-clip-text text-transparent`}
              >
                {stat.value}
              </p>
              <p className="text-xs font-medium text-neutral-500 mt-1">
                {stat.label}
              </p>
            </div>
          ))}
        </section>

        {/* Bento Features */}
        <section id="features" className="mt-24">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-xs font-bold uppercase tracking-widest text-violet-600 mb-2">
              Features
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-neutral-950">
              Everything you need to shine online.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <motion.div
              whileHover={{ y: -3 }}
              className={`md:col-span-2 rounded-3xl bg-linear-to-br ${active.avatar} text-white p-7 sm:p-8 shadow-md flex flex-col justify-between min-h-55`}
            >
              <div>
                <span className="w-10 h-10 rounded-2xl bg-white/20 flex items-center justify-center mb-5">
                  <Globe className="w-5 h-5" />
                </span>
                <h3 className="text-2xl font-bold">
                  Wildcard Subdomain Routing
                </h3>
                <p className="text-sm text-white/85 mt-2 max-w-md leading-relaxed">
                  Every creator gets a dedicated, clean subdomain (`username.{rootDomain}`) powered by edge middleware.
                </p>
              </div>
              <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-white/20 backdrop-blur-sm px-4 py-1.5 text-xs font-semibold w-fit">
                https://{previewHandle}.{rootDomain}
              </div>
            </motion.div>

            <motion.div
              whileHover={{ y: -3 }}
              className="rounded-3xl bg-white border border-black/8 p-7 shadow-xs flex flex-col justify-between"
            >
              <span className="w-10 h-10 rounded-2xl bg-amber-100 text-amber-600 flex items-center justify-center mb-5">
                <Palette className="w-5 h-5" />
              </span>
              <div>
                <h3 className="text-lg font-bold text-neutral-950">
                  Vibrant Themes
                </h3>
                <p className="text-sm text-neutral-600 mt-2 leading-relaxed">
                  Match your brand personality with curated gradients, clean glass cards, and crisp icons.
                </p>
              </div>
            </motion.div>

            <motion.div
              whileHover={{ y: -3 }}
              className="rounded-3xl bg-white border border-black/8 p-7 shadow-xs"
            >
              <span className="w-10 h-10 rounded-2xl bg-blue-100 text-blue-600 flex items-center justify-center mb-5">
                <Layers className="w-5 h-5" />
              </span>
              <h3 className="text-lg font-bold text-neutral-950">
                Full Link Control
              </h3>
              <p className="text-sm text-neutral-600 mt-2 leading-relaxed">
                Add, reorder, toggle visibility, and update your profile instantly from a clean dashboard.
              </p>
            </motion.div>

            <motion.div
              whileHover={{ y: -3 }}
              className="rounded-3xl bg-white border border-black/8 p-7 shadow-xs"
            >
              <span className="w-10 h-10 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center mb-5">
                <ShieldCheck className="w-5 h-5" />
              </span>
              <h3 className="text-lg font-bold text-neutral-950">
                Secure by Default
              </h3>
              <p className="text-sm text-neutral-600 mt-2 leading-relaxed">
                Built on Supabase Auth and Row Level Security so your data stays strictly under your control.
              </p>
            </motion.div>

            <motion.div
              whileHover={{ y: -3 }}
              className="rounded-3xl bg-neutral-950 text-white p-7 shadow-sm"
            >
              <span className="w-10 h-10 rounded-2xl bg-white/10 text-fuchsia-400 flex items-center justify-center mb-5">
                <BarChart3 className="w-5 h-5" />
              </span>
              <h3 className="text-lg font-bold">Ready for Analytics</h3>
              <p className="text-sm text-neutral-400 mt-2 leading-relaxed">
                Clean architecture prepared for click tracking, referrers, and creator growth insights.
              </p>
            </motion.div>
          </div>
        </section>

        {/* How It Works */}
        <section id="how-it-works" className="mt-24">
          <div className="text-center max-w-xl mx-auto mb-12">
            <p className="text-xs font-bold uppercase tracking-widest text-fuchsia-600 mb-2">
              How it works
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-neutral-950">
              Live in three simple steps.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              {
                step: '01',
                title: 'Create your account',
                desc: 'Sign up with your name, email, and password in under a minute.',
                color: 'text-violet-600 bg-violet-100',
              },
              {
                step: '02',
                title: 'Claim your subdomain',
                desc: 'Reserve your unique username and customize your profile details.',
                color: 'text-rose-600 bg-rose-100',
              },
              {
                step: '03',
                title: 'Share everywhere',
                desc: 'Add your links with crisp icons and drop your URL in every bio.',
                color: 'text-emerald-600 bg-emerald-100',
              },
            ].map((item) => (
              <div
                key={item.step}
                className="rounded-3xl bg-white border border-black/8 p-7 shadow-2xs"
              >
                <span
                  className={`inline-flex items-center justify-center w-9 h-9 rounded-xl text-xs font-bold ${item.color}`}
                >
                  {item.step}
                </span>
                <h3 className="text-base font-bold text-neutral-950 mt-4">
                  {item.title}
                </h3>
                <p className="text-sm text-neutral-600 mt-1.5 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="mt-24">
          <div className="text-center max-w-xl mx-auto mb-12">
            <p className="text-xs font-bold uppercase tracking-widest text-blue-600 mb-2">
              Pricing
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-neutral-950">
              Simple plans built to grow with you.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
            {/* Free */}
            <div className="rounded-3xl bg-white border border-black/8 p-7 flex flex-col justify-between">
              <div>
                <h3 className="text-base font-bold">Starter</h3>
                <p className="text-xs text-neutral-500 mt-1">
                  For personal bios & testing
                </p>
                <p className="text-4xl font-bold mt-5">
                  $0
                  <span className="text-sm font-medium text-neutral-400">
                    /mo
                  </span>
                </p>
                <ul className="mt-6 space-y-3 text-sm text-neutral-600">
                  {[
                    '1 custom subdomain',
                    'Up to 10 links',
                    'Clean mobile-first profile',
                    'Instant link toggling',
                  ].map((f) => (
                    <li key={f} className="flex items-center gap-2.5">
                      <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <Link
                href="/login"
                className="mt-8 block text-center rounded-full border border-neutral-200 py-3 text-sm font-semibold text-neutral-900 hover:bg-neutral-100 transition"
              >
                Start free
              </Link>
            </div>

            {/* Pro */}
            <div className="rounded-3xl bg-neutral-950 text-white p-7 flex flex-col justify-between relative shadow-xl ring-2 ring-violet-500">
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-linear-to-r from-violet-600 to-fuchsia-600 text-white text-[11px] font-semibold px-3.5 py-1 shadow-sm">
                Most Popular
              </span>
              <div>
                <h3 className="text-base font-bold">Pro Creator</h3>
                <p className="text-xs text-neutral-400 mt-1">
                  For creators & growing brands
                </p>
                <p className="text-4xl font-bold mt-5">
                  $9
                  <span className="text-sm font-medium text-neutral-400">
                    /mo
                  </span>
                </p>
                <ul className="mt-6 space-y-3 text-sm text-neutral-200">
                  {[
                    'Unlimited links',
                    'All vibrant color themes',
                    'Click analytics (Coming soon)',
                    'Remove LinkFile badge',
                  ].map((f) => (
                    <li key={f} className="flex items-center gap-2.5">
                      <Check className="w-4 h-4 text-fuchsia-400 shrink-0" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <Link
                href="/login"
                className={`mt-8 block text-center rounded-full py-3 text-sm font-semibold text-white transition ${active.button}`}
              >
                Go Pro
              </Link>
            </div>

            {/* Agency */}
            <div className="rounded-3xl bg-white border border-black/8 p-7 flex flex-col justify-between">
              <div>
                <h3 className="text-base font-bold">Agency</h3>
                <p className="text-xs text-neutral-500 mt-1">
                  For teams managing client links
                </p>
                <p className="text-4xl font-bold mt-5">
                  $29
                  <span className="text-sm font-medium text-neutral-400">
                    /mo
                  </span>
                </p>
                <ul className="mt-6 space-y-3 text-sm text-neutral-600">
                  {[
                    'Multiple client profiles',
                    'Custom domain support',
                    'Priority support',
                    'Shared team workflow',
                  ].map((f) => (
                    <li key={f} className="flex items-center gap-2.5">
                      <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <Link
                href="/login"
                className="mt-8 block text-center rounded-full border border-neutral-200 py-3 text-sm font-semibold text-neutral-900 hover:bg-neutral-100 transition"
              >
                Contact / Start
              </Link>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="mt-24 max-w-2xl mx-auto">
          <div className="text-center mb-10">
            <p className="text-xs font-bold uppercase tracking-widest text-rose-500 mb-2">
              FAQ
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-neutral-950">
              Got questions?
            </h2>
          </div>

          <div className="space-y-3">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className="rounded-2xl bg-white border border-black/8 overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between px-5 py-4 text-left text-sm font-semibold text-neutral-900"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-neutral-400 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        <p className="px-5 pb-4 text-sm text-neutral-600 leading-relaxed">
                          {item.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </section>

        {/* Final CTA */}
        <section className="mt-24">
          <div
            className={`rounded-[2.5rem] bg-linear-to-r ${active.avatar} text-white px-6 py-14 sm:py-20 text-center shadow-xl`}
          >
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
              Claim your colorful corner of the web.
            </h2>
            <p className="text-sm sm:text-base text-white/85 mt-3 max-w-md mx-auto">
              Create your account and go live on your own subdomain in under a minute.
            </p>
            <Link
              href="/login"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-white text-neutral-950 text-sm font-semibold px-7 py-3.5 hover:bg-neutral-100 transition shadow-md"
            >
              <span>Create your NoLink</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="max-w-6xl mx-auto px-5 py-10 border-t border-black/8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
        <div className="flex items-center gap-2 font-bold text-neutral-900">
          <Sparkles className="w-3.5 h-3.5 text-violet-600" />
          <span>NoLink</span>
        </div>
        <div className="flex items-center gap-5">
          <a href="#features" className="hover:text-neutral-900">
            Features
          </a>
          <a href="#pricing" className="hover:text-neutral-900">
            Pricing
          </a>
          <Link href="/login" className="hover:text-neutral-900">
            Sign In
          </Link>
        </div>
        <p>© 2026 NoLink. All rights reserved.</p>
      </footer>
    </div>
  );
}
