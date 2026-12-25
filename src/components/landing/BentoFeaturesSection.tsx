// 'use client';

// import { motion } from 'framer-motion';
// import {
//   HiOutlineLightningBolt,
//   HiOutlineChartBar,
//   HiOutlineUserCircle,
//   HiOutlineGlobeAlt,
// } from 'react-icons/hi';

// const FEATURES = [
//   {
//     title: 'Hybrid Zero-Blurry Avatars',
//     description:
//       'Compressed 128px avatars with automatic social fallbacks — zero storage bloat and no broken bio images.',
//     icon: HiOutlineUserCircle,
//     span: 'md:col-span-7',
//   },
//   {
//     title: 'Per-Link Click Analytics',
//     description:
//       'See which buttons actually bring WhatsApp inquiries and portfolio visits.',
//     icon: HiOutlineChartBar,
//     span: 'md:col-span-5',
//   },
//   {
//     title: 'Instant In-App Speed',
//     description:
//       'Optimized glass cards that open fast inside Instagram and TikTok browsers.',
//     icon: HiOutlineLightningBolt,
//     span: 'md:col-span-5',
//   },
//   {
//     title: 'Subdomain & Custom Ready',
//     description:
//       'Start on a clean handle today and scale to custom domains as your brand grows.',
//     icon: HiOutlineGlobeAlt,
//     span: 'md:col-span-7',
//   },
// ];

// export function BentoFeaturesSection() {
//   return (
//     <section id="features" className="mx-auto max-w-6xl px-4 py-16">
//       <div className="max-w-2xl">
//         <p className="text-xs font-bold uppercase tracking-wider text-violet-600">
//           Features
//         </p>
//         <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
//           Everything a creator bio needs. Nothing extra.
//         </h2>
//       </div>

//       <div className="mt-8 grid gap-4 md:grid-cols-12">
//         {FEATURES.map((feature, idx) => {
//           const Icon = feature.icon;
//           return (
//             <motion.article
//               key={feature.title}
//               initial={{ opacity: 0, y: 14 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true, amount: 0.2 }}
//               transition={{ duration: 0.35, delay: idx * 0.06 }}
//               className={`${feature.span} rounded-3xl border border-violet-200/75 bg-white/75 p-6 shadow-[0_10px_30px_rgba(79,70,229,0.06)] backdrop-blur-xl transition hover:border-violet-300`}
//             >
//               <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-violet-100 text-violet-700">
//                 <Icon className="h-5 w-5" />
//               </span>
//               <h3 className="mt-4 text-lg font-bold text-slate-950">
//                 {feature.title}
//               </h3>
//               <p className="mt-2 text-sm leading-relaxed text-slate-600">
//                 {feature.description}
//               </p>
//             </motion.article>
//           );
//         })}
//       </div>
//     </section>
//   );
// }


"use client";

import { motion } from "framer-motion";
import {
  HiOutlineChartBar,
  HiOutlineDeviceMobile,
  HiOutlineLightningBolt,
  HiOutlineGlobeAlt,
  HiOutlineCursorClick,
} from "react-icons/hi";

const features = [
  {
    number: "01",
    title: "One page. Your entire world.",
    description:
      "Bring your social links, portfolio, products, services and contact information together in one beautifully organized digital space.",
    icon: HiOutlineGlobeAlt,
    size: "md:col-span-2",
    visual: (
      <div className="mt-7 grid grid-cols-3 gap-2">
        {["Profile", "Portfolio", "Socials"].map((item, index) => (
          <div
            key={item}
            className="rounded-xl border border-white/10 bg-white/5 p-3"
          >
            <div
              className={`mb-3 h-7 w-7 rounded-lg ${
                index === 0
                  ? "bg-violet-500/30"
                  : index === 1
                    ? "bg-indigo-500/30"
                    : "bg-purple-500/30"
              }`}
            />
            <p className="text-[10px] text-white/60">{item}</p>
          </div>
        ))}
      </div>
    ),
  },
  {
    number: "02",
    title: "Smart analytics.",
    description:
      "Understand which links people click and how your audience interacts with your page.",
    icon: HiOutlineChartBar,
    size: "",
    visual: (
      <div className="mt-7 rounded-xl border border-white/10 bg-white/[0.035] p-4">
        <div className="flex items-end justify-between">
          {[35, 55, 42, 75, 58, 90, 68].map((height, index) => (
            <div
              key={index}
              style={{ height: `${height}px` }}
              className="w-[9%] rounded-t-md bg-linear-to-t from-violet-700 to-violet-400"
            />
          ))}
        </div>
        <div className="mt-3 text-[10px] text-white/35">
          Weekly engagement
        </div>
      </div>
    ),
  },
  {
    number: "03",
    title: "Hybrid profile avatars.",
    description:
      "Choose compact 128px-style compressed avatar presentation or a larger visual identity. Keep your profile fast and beautiful.",
    icon: HiOutlineDeviceMobile,
    size: "",
    visual: (
      <div className="mt-7 flex items-center gap-3">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br from-violet-500 to-indigo-600 text-lg font-bold">
          A
        </div>
        <div>
          <div className="text-xs font-semibold">Alex Morgan</div>
          <div className="mt-1 text-[10px] text-white/40">
            Optimized profile image
          </div>
        </div>
      </div>
    ),
  },
  {
    number: "04",
    title: "Built for speed.",
    description:
      "A lightweight, responsive experience designed to open quickly, including inside social media in-app browsers.",
    icon: HiOutlineLightningBolt,
    size: "",
    visual: (
      <div className="mt-7 flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.035] p-4">
        <HiOutlineLightningBolt
          className="text-yellow-400"
          size={25}
        />
        <div>
          <p className="text-sm font-bold">Fast experience</p>
          <p className="mt-1 text-[10px] text-white/40">
            Optimized responsive pages
          </p>
        </div>
      </div>
    ),
  },
  {
    number: "05",
    title: "Your own web address.",
    description:
      "Give your identity a recognizable home with a clean LinkFile subdomain.",
    icon: HiOutlineCursorClick,
    size: "md:col-span-2",
    visual: (
      <div className="mt-7 flex items-center justify-between rounded-xl border border-violet-400/20 bg-violet-500/[0.07] p-4">
        <span className="text-sm text-white/70">
          linkfile.app/<span className="text-violet-300">yourname</span>
        </span>
        <HiOutlineGlobeAlt className="text-violet-300" size={20} />
      </div>
    ),
  },
];

export default function BentoFeaturesSection() {
  return (
    <section id="features" className="px-5 py-24 md:px-8 md:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-violet-400">
            Everything in one place
          </span>

          <h2 className="mt-5 text-4xl font-semibold tracking-tight md:text-5xl">
            Not just links.
            <br />
            <span className="text-white/40">A complete identity.</span>
          </h2>

          <p className="mt-5 leading-7 text-white/50">
            A flexible digital space designed for creators, professionals,
            businesses and modern brands.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <motion.article
                key={feature.number}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: index * 0.07 }}
                className={`${feature.size} group overflow-hidden rounded-[26px] border border-white/8 bg-white/[0.035] p-6 transition duration-300 hover:border-violet-400/25 hover:bg-white/5.5 md:p-8`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-violet-400/15 bg-violet-500/10 text-violet-300">
                    <Icon size={21} />
                  </div>

                  <span className="text-xs text-white/25">
                    {feature.number}
                  </span>
                </div>

                <h3 className="mt-7 text-xl font-semibold">
                  {feature.title}
                </h3>

                <p className="mt-3 max-w-lg text-sm leading-7 text-white/45">
                  {feature.description}
                </p>

                {feature.visual}
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}