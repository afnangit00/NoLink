// 'use client';

// import { useState } from 'react';
// import Link from 'next/link';
// import { useRouter } from 'next/navigation';
// import { motion } from 'framer-motion';
// import {
//   FaInstagram,
//   FaWhatsapp,
//   FaYoutube,
//   FaGithub,
// } from 'react-icons/fa';
// import { HiArrowRight, HiCheckCircle, HiExternalLink } from 'react-icons/hi';

// const DEMO_LINKS = [
//   { label: 'Instagram Portfolio', meta: '1.4k clicks', icon: FaInstagram },
//   { label: 'Book on WhatsApp', meta: 'Instant quote', icon: FaWhatsapp },
//   { label: 'Showreel on YouTube', meta: '4K edit', icon: FaYoutube },
//   { label: 'GitHub & Case Studies', meta: 'Open source', icon: FaGithub },
// ];

// export function HeroSection() {
//   const router = useRouter();
//   const [handle, setHandle] = useState('');

//   const handleClaim = (e: React.FormEvent) => {
//     e.preventDefault();
//     const clean = handle
//       .toLowerCase()
//       .trim()
//       .replace(/[^a-z0-9-]/g, '');
//     router.push(clean ? `/login?handle=${encodeURIComponent(clean)}` : '/login');
//   };

//   return (
//     <section className="mx-auto max-w-6xl px-4 pb-16 pt-10 sm:pt-16">
//       <div className="grid items-center gap-10 lg:grid-cols-12">
//         <motion.div
//           initial={{ opacity: 0, y: 16 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.45, ease: 'easeOut' }}
//           className="lg:col-span-7"
//         >
//           <div className="inline-flex items-center gap-2 rounded-full border border-violet-200 bg-violet-50/90 px-3.5 py-1.5 text-xs font-semibold text-violet-700">
//             <HiCheckCircle className="h-4 w-4 text-violet-600" />
//             <span>Single-link Bento SaaS for creators & local brands</span>
//           </div>

//           <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
//             One glass bio link built to{' '}
//             <span className="text-violet-600">convert clicks into clients.</span>
//           </h1>

//           <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
//             Launch a fast, mobile-first Bento page with automatic social avatars,
//             WhatsApp booking actions, and clean analytics — without paying agency
//             prices.
//           </p>

//           <form
//             onSubmit={handleClaim}
//             className="mt-7 flex flex-col gap-2.5 sm:flex-row sm:items-center sm:max-w-lg"
//           >
//             <div className="flex flex-1 items-center rounded-2xl border border-violet-200 bg-white/85 px-3.5 py-2.5 shadow-xs backdrop-blur-md focus-within:border-violet-600">
//               <span className="text-sm font-semibold text-slate-400">
//                 linkfile.app/
//               </span>
//               <input
//                 type="text"
//                 value={handle}
//                 onChange={(e) => setHandle(e.target.value)}
//                 placeholder="yourname"
//                 aria-label="Claim your username"
//                 className="w-full bg-transparent pl-1 text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none"
//               />
//             </div>
//             <button
//               type="submit"
//               className="inline-flex items-center justify-center gap-2 rounded-2xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-violet-600/20 transition hover:bg-violet-700"
//             >
//               <span>Claim link</span>
//               <HiArrowRight className="h-4 w-4" />
//             </button>
//           </form>

//           <div className="mt-4 flex flex-wrap items-center gap-4 text-xs font-medium text-slate-500">
//             <Link href="/sites/afnan" className="inline-flex items-center gap-1 text-violet-700 hover:underline">
//               <span>See live demo</span>
//               <HiExternalLink className="h-3.5 w-3.5" />
//             </Link>
//             <span>•</span>
//             <span>Free plan forever</span>
//             <span>•</span>
//             <span>Setup in 60 seconds</span>
//           </div>
//         </motion.div>

//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.5, delay: 0.1, ease: 'easeOut' }}
//           className="lg:col-span-5"
//         >
//           <div className="rounded-3xl border border-violet-200/80 bg-white/75 p-5 shadow-[0_20px_60px_rgba(79,70,229,0.12)] backdrop-blur-xl">
//             <div className="flex items-center justify-between border-b border-violet-100 pb-4">
//               <div className="flex items-center gap-3">
//                 <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-600 text-sm font-bold text-white">
//                   AF
//                 </div>
//                 <div>
//                   <p className="text-sm font-bold text-slate-900">Afnan Studio</p>
//                   <p className="text-xs text-violet-700">@afnan • Bento Pro</p>
//                 </div>
//               </div>
//               <span className="rounded-full bg-violet-100 px-2.5 py-1 text-[11px] font-semibold text-violet-700">
//                 Live
//               </span>
//             </div>

//             <div className="mt-4 grid grid-cols-2 gap-2.5">
//               <div className="rounded-2xl border border-violet-100 bg-violet-50/70 p-3">
//                 <p className="text-[11px] font-medium text-slate-500">7d Views</p>
//                 <p className="mt-0.5 text-lg font-bold text-slate-950">3,420</p>
//               </div>
//               <div className="rounded-2xl border border-violet-100 bg-violet-50/70 p-3">
//                 <p className="text-[11px] font-medium text-slate-500">Click Rate</p>
//                 <p className="mt-0.5 text-lg font-bold text-violet-700">41.8%</p>
//               </div>
//             </div>

//             <div className="mt-3.5 space-y-2">
//               {DEMO_LINKS.map((item) => {
//                 const Icon = item.icon;
//                 return (
//                   <div
//                     key={item.label}
//                     className="flex items-center justify-between rounded-2xl border border-slate-200/80 bg-white/90 px-3.5 py-2.5 transition hover:border-violet-300"
//                   >
//                     <div className="flex items-center gap-2.5 min-w-0">
//                       <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-violet-100 text-violet-700">
//                         <Icon className="h-4 w-4" />
//                       </span>
//                       <span className="truncate text-xs font-semibold text-slate-800">
//                         {item.label}
//                       </span>
//                     </div>
//                     <span className="shrink-0 text-[11px] font-medium text-slate-400">
//                       {item.meta}
//                     </span>
//                   </div>
//                 );
//               })}
//             </div>
//           </div>
//         </motion.div>
//       </div>
//     </section>
//   );
// }


"use client";

import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import {
  HiArrowRight,
  HiCheck,
  HiOutlineChartBar,
  HiOutlineGlobeAlt,
  HiOutlineLink,
  HiOutlineSparkles,
} from "react-icons/hi";
import {
  FaInstagram,
  FaLinkedinIn,
  FaWhatsapp,
  FaYoutube,
} from "react-icons/fa";

export default function HeroSection() {
  const [handle, setHandle] = useState("");

  const cleanHandle = handle
    .trim()
    .replace(/^@/, "")
    .replace(/[^a-zA-Z0-9_-]/g, "");

  const features = [
    "Your links, content & portfolio",
    "One beautiful page",
    "Built for people and brands",
  ];

  return (
    <section className="relative px-5 pb-24 pt-20 md:px-8 md:pb-32 md:pt-28">
      <div className="mx-auto max-w-7xl">
        <div className="grid items-center gap-16 lg:grid-cols-[1fr_1fr]">
          {/* Left content */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-violet-400/20 bg-violet-500/8 px-4 py-2 text-xs font-medium text-violet-300">
              <HiOutlineSparkles />
              Your digital identity, beautifully connected
            </div>

            <h1 className="max-w-2xl text-5xl font-semibold leading-[1.08] tracking-[-0.045em] sm:text-6xl lg:text-[76px]">
              Everything you are.
              <br />
              <span className="bg-linear-to-r from-violet-300 via-purple-400 to-indigo-400 bg-clip-text text-transparent">
                One link.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-white/55 md:text-lg">
              More than a link in bio. Create your personal or brand portfolio,
              showcase your work, connect your socials, and understand your
              audience — all from one beautiful page.
            </p>

            <div className="mt-8 space-y-3">
              {features.map((feature) => (
                <div
                  key={feature}
                  className="flex items-center gap-3 text-sm text-white/70"
                >
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-violet-500/15 text-violet-300">
                    <HiCheck size={13} />
                  </span>
                  {feature}
                </div>
              ))}
            </div>

            {/* Username claim */}
            <div className="mt-10 max-w-lg">
              <label
                htmlFor="username"
                className="mb-3 block text-sm font-medium text-white/75"
              >
                Claim your personal LinkFile
              </label>

              <div className="flex flex-col gap-2 rounded-2xl border border-white/10 bg-white/4 p-2 sm:flex-row sm:items-center">
                <div className="flex min-w-0 flex-1 items-center px-3">
                  <span className="shrink-0 text-sm text-white/35">
                    linkfile.app/
                  </span>

                  <input
                    id="username"
                    value={handle}
                    onChange={(event) => setHandle(event.target.value)}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" && cleanHandle.length >= 3) {
                        window.location.href = `/login?mode=signup&handle=${encodeURIComponent(cleanHandle)}`;
                      }
                    }}
                    placeholder="yourname"
                    maxLength={30}
                    className="min-w-0 flex-1 bg-transparent py-3 text-sm text-white outline-none placeholder:text-white/25"
                  />
                </div>

                <Link
                  href={
                    cleanHandle.length >= 3
                      ? `/login?mode=signup&handle=${encodeURIComponent(cleanHandle)}`
                      : "/login?mode=signup"
                  }
                  className="flex shrink-0 items-center justify-center gap-2 rounded-xl bg-violet-600 px-6 py-3.5 text-sm font-semibold transition hover:bg-violet-500"
                >
                  Get started
                  <HiArrowRight />
                </Link>
              </div>

              <p className="mt-3 text-xs text-white/35">
                Free to start. No credit card required.
              </p>
            </div>
          </motion.div>

          {/* Right preview */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 25 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="relative mx-auto w-full max-w-135"
          >
            <div className="absolute inset-0 rounded-[40px] bg-violet-600/20 blur-[100px]" />

            <div className="relative overflow-hidden rounded-[30px] border border-white/10 bg-[#11111F]/95 p-4 shadow-2xl shadow-violet-950/40 sm:p-6">
              {/* Preview header */}
              <div className="mb-6 flex items-center justify-between border-b border-white/[0.07] pb-4">
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-red-400" />
                  <div className="h-2 w-2 rounded-full bg-yellow-400" />
                  <div className="h-2 w-2 rounded-full bg-green-400" />
                </div>

                <span className="text-xs text-white/35">
                  linkfile.app/alexdesign
                </span>

                <HiOutlineGlobeAlt className="text-white/40" />
              </div>

              {/* Profile */}
              <div className="grid grid-cols-[1fr_105px] gap-3">
                <div className="rounded-2xl border border-white/8 bg-white/[0.035] p-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-linear-to-br from-violet-500 to-indigo-600 text-lg font-bold">
                      A
                    </div>

                    <div>
                      <h3 className="text-sm font-semibold">
                        Alex Morgan
                      </h3>
                      <p className="mt-1 text-[11px] text-white/40">
                        @alexdesign
                      </p>
                    </div>
                  </div>

                  <p className="mt-4 text-xs leading-5 text-white/55">
                    Digital designer creating meaningful digital experiences.
                  </p>

                  <div className="mt-4 flex gap-2">
                    <div className="rounded-lg bg-white/[0.07] p-2 text-pink-400">
                      <FaInstagram size={14} />
                    </div>
                    <div className="rounded-lg bg-white/[0.07] p-2 text-blue-400">
                      <FaLinkedinIn size={14} />
                    </div>
                    <div className="rounded-lg bg-white/[0.07] p-2 text-red-400">
                      <FaYoutube size={14} />
                    </div>
                  </div>
                </div>

                <div className="flex flex-col items-center justify-center rounded-2xl border border-violet-400/15 bg-linear-to-br from-violet-500/20 to-indigo-600/10 p-3 text-center">
                  <HiOutlineChartBar
                    size={23}
                    className="text-violet-300"
                  />
                  <p className="mt-3 text-2xl font-bold">12.8k</p>
                  <p className="mt-1 text-[10px] text-white/40">
                    Monthly views
                  </p>
                  <span className="mt-3 rounded-full bg-green-400/10 px-2 py-1 text-[9px] text-green-400">
                    +24.8%
                  </span>
                </div>
              </div>

              {/* Bento portfolio */}
              <div className="mt-3 grid grid-cols-2 gap-3">
                <div className="col-span-2 rounded-2xl border border-white/8 bg-linear-to-r from-violet-600/15 to-indigo-600/10 p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-[10px] uppercase tracking-wider text-violet-300">
                        Featured work
                      </p>
                      <h4 className="mt-2 text-sm font-semibold">
                        Creative Portfolio 2026
                      </h4>
                      <p className="mt-1 text-[11px] text-white/40">
                        Explore selected projects
                      </p>
                    </div>

                    <HiOutlineSparkles
                      size={28}
                      className="text-violet-300"
                    />
                  </div>
                </div>

                <div className="rounded-2xl border border-white/8 bg-white/[0.035] p-4">
                  <HiOutlineLink className="text-violet-300" size={19} />
                  <p className="mt-3 text-xs font-semibold">My website</p>
                  <p className="mt-1 text-[10px] text-white/40">
                    Personal portfolio
                  </p>
                </div>

                <div className="rounded-2xl border border-white/8 bg-white/[0.035] p-4">
                  <FaWhatsapp className="text-green-400" size={19} />
                  <p className="mt-3 text-xs font-semibold">Contact me</p>
                  <p className="mt-1 text-[10px] text-white/40">
                    Let&apos;s collaborate
                  </p>
                </div>

                <div className="col-span-2 flex items-center justify-between rounded-2xl border border-green-400/15 bg-green-500/6 p-4">
                  <div>
                    <p className="text-xs font-semibold">
                      Let&apos;s work together
                    </p>
                    <p className="mt-1 text-[10px] text-white/40">
                      Available for new projects
                    </p>
                  </div>

                  <div className="rounded-full bg-green-500 p-2 text-black">
                    <HiArrowRight />
                  </div>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between text-[10px] text-white/30">
                <span>Powered by LinkFile</span>
                <span>Personal + Brand Portfolio</span>
              </div>
            </div>

            {/* Floating badge */}
            <motion.div
              animate={{ y: [0, -9, 0] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -right-3 top-20 hidden rounded-2xl border border-white/10 bg-[#191729]/95 px-4 py-3 shadow-xl sm:block"
            >
              <div className="flex items-center gap-2">
                <HiOutlineSparkles className="text-violet-300" />
                <span className="text-xs font-semibold">Your own identity</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}