// 'use client';

// import { motion } from 'framer-motion';

// const STEPS = [
//   {
//     step: '01',
//     title: 'Claim your username',
//     desc: 'Sign up with email or Google and lock in your LinkFile handle.',
//   },
//   {
//     step: '02',
//     title: 'Stack links & avatar',
//     desc: 'Add portfolio, booking, and social links with automatic fallback DP.',
//   },
//   {
//     step: '03',
//     title: 'Share & track leads',
//     desc: 'Drop one link in your bio and watch clicks turn into conversations.',
//   },
// ];

// export function HowItWorksSection() {
//   return (
//     <section id="how-it-works" className="mx-auto max-w-6xl px-4 py-16">
//       <div className="rounded-3xl border border-violet-200/80 bg-white/70 p-6 backdrop-blur-xl sm:p-10">
//         <p className="text-xs font-bold uppercase tracking-wider text-violet-600">
//           How it works
//         </p>
//         <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
//           From blank bio to live page in 3 steps
//         </h2>

//         <div className="mt-8 grid gap-6 md:grid-cols-3">
//           {STEPS.map((item, i) => (
//             <motion.div
//               key={item.step}
//               initial={{ opacity: 0, y: 12 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true, amount: 0.25 }}
//               transition={{ duration: 0.3, delay: i * 0.08 }}
//               className="rounded-2xl border border-violet-100 bg-violet-50/50 p-5"
//             >
//               <span className="text-xs font-extrabold text-violet-600">
//                 STEP {item.step}
//               </span>
//               <h3 className="mt-2 text-base font-bold text-slate-950">
//                 {item.title}
//               </h3>
//               <p className="mt-1.5 text-sm text-slate-600">{item.desc}</p>
//             </motion.div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }


"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  HiOutlineUserAdd,
  HiOutlineTemplate,
  HiOutlineShare,
  HiArrowRight,
} from "react-icons/hi";

const steps = [
  {
    number: "01",
    title: "Create your account",
    description:
      "Choose your username and start building your digital identity in minutes.",
    icon: HiOutlineUserAdd,
  },
  {
    number: "02",
    title: "Make it yours",
    description:
      "Add your profile, social links, portfolio, contact buttons and personalize your design.",
    icon: HiOutlineTemplate,
  },
  {
    number: "03",
    title: "Share everywhere",
    description:
      "Publish your LinkFile and share one powerful destination across all your platforms.",
    icon: HiOutlineShare,
  },
];

export default function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="border-y border-white/5 bg-white/1.5 px-5 py-24 md:px-8 md:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-violet-400">
            Simple by design
          </span>

          <h2 className="mt-5 text-4xl font-semibold tracking-tight md:text-5xl">
            Your page in three steps.
          </h2>

          <p className="mt-5 text-white/45">
            No complicated setup. No technical skills required.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.12 }}
                className="relative rounded-[26px] border border-white/8 bg-[#11111C] p-7 md:p-8"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-linear-to-br from-violet-600/25 to-indigo-600/10 text-violet-300">
                    <Icon size={23} />
                  </div>

                  <span className="text-4xl font-light text-white/12">
                    {step.number}
                  </span>
                </div>

                <h3 className="mt-10 text-xl font-semibold">
                  {step.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-white/45">
                  {step.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/login?mode=signup"
            className="inline-flex items-center gap-2 rounded-full bg-violet-600 px-7 py-4 text-sm font-semibold transition hover:bg-violet-500"
          >
            Create your page
            <HiArrowRight />
          </Link>
        </div>
      </div>
    </section>
  );
}