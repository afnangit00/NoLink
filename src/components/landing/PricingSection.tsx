// 'use client';

// import { useState } from 'react';
// import Link from 'next/link';
// import { HiCheck } from 'react-icons/hi';

// const PLANS = [
//   {
//     name: 'Free',
//     monthly: '₹0',
//     yearly: '₹0',
//     tagline: 'Start your bio page with zero cost.',
//     cta: 'Start free',
//     href: '/login',
//     highlighted: false,
//     items: ['1 LinkFile profile', 'Up to 5 links', 'Hybrid avatar', 'LinkFile badge'],
//   },
//   {
//     name: 'Pro',
//     monthly: '₹199/mo',
//     yearly: '₹1,499/yr',
//     tagline: 'For creators & businesses turning clicks into revenue.',
//     cta: 'Upgrade to Pro',
//     href: '/login?plan=pro',
//     highlighted: true,
//     items: [
//       'Unlimited links',
//       'Click & referrer analytics',
//       'Remove LinkFile badge',
//       'Priority booking actions',
//     ],
//   },
//   {
//     name: 'Done-For-You',
//     monthly: '₹999 once',
//     yearly: '₹999 once',
//     tagline: 'We design & launch your full Bento page + 1 yr Pro.',
//     cta: 'Book setup',
//     href: '/login?plan=dfy',
//     highlighted: false,
//     items: [
//       'Custom layout & copy',
//       'WhatsApp lead setup',
//       'Mobile QA check',
//       '1 year Pro included',
//     ],
//   },
// ];

// export function PricingSection() {
//   const [annual, setAnnual] = useState(false);

//   return (
//     <section id="pricing" className="mx-auto max-w-6xl px-4 py-16">
//       <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
//         <div>
//           <p className="text-xs font-bold uppercase tracking-wider text-violet-600">
//             Pricing
//           </p>
//           <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
//             Simple plans that pay for one client
//           </h2>
//         </div>

//         <div className="inline-flex items-center gap-1 rounded-2xl border border-violet-200 bg-white/80 p-1 backdrop-blur-md">
//           <button
//             type="button"
//             onClick={() => setAnnual(false)}
//             className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold transition ${
//               !annual ? 'bg-violet-600 text-white' : 'text-slate-600'
//             }`}
//           >
//             Monthly
//           </button>
//           <button
//             type="button"
//             onClick={() => setAnnual(true)}
//             className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold transition ${
//               annual ? 'bg-violet-600 text-white' : 'text-slate-600'
//             }`}
//           >
//             Yearly (Save)
//           </button>
//         </div>
//       </div>

//       <div className="mt-8 grid gap-5 lg:grid-cols-3">
//         {PLANS.map((plan) => (
//           <div
//             key={plan.name}
//             className={`flex flex-col justify-between rounded-3xl border p-6 backdrop-blur-xl ${
//               plan.highlighted
//                 ? 'border-violet-600 bg-violet-600 text-white shadow-xl shadow-violet-600/20'
//                 : 'border-violet-200/80 bg-white/80 text-slate-950'
//             }`}
//           >
//             <div>
//               <h3 className="text-lg font-bold">{plan.name}</h3>
//               <p
//                 className={`mt-1 text-xs ${
//                   plan.highlighted ? 'text-violet-100' : 'text-slate-500'
//                 }`}
//               >
//                 {plan.tagline}
//               </p>
//               <p className="mt-5 text-3xl font-extrabold">
//                 {annual ? plan.yearly : plan.monthly}
//               </p>

//               <ul className="mt-5 space-y-2.5 text-sm">
//                 {plan.items.map((item) => (
//                   <li key={item} className="flex items-center gap-2">
//                     <HiCheck
//                       className={`h-4 w-4 shrink-0 ${
//                         plan.highlighted ? 'text-violet-200' : 'text-violet-600'
//                       }`}
//                     />
//                     <span>{item}</span>
//                   </li>
//                 ))}
//               </ul>
//             </div>

//             <Link
//               href={plan.href}
//               className={`mt-7 block rounded-2xl px-4 py-3 text-center text-sm font-semibold transition ${
//                 plan.highlighted
//                   ? 'bg-white text-violet-700 hover:bg-violet-50'
//                   : 'bg-violet-600 text-white hover:bg-violet-700'
//               }`}
//             >
//               {plan.cta}
//             </Link>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// }


"use client";

import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import {
  HiCheck,
  HiOutlineSparkles,
  HiOutlineLightningBolt,
} from "react-icons/hi";

export default function PricingSection() {
  const [yearly, setYearly] = useState(false);

  const plans = [
    {
      name: "Free",
      description: "Everything you need to get started.",
      price: "₹0",
      period: "forever",
      features: [
        "One personal page",
        "Up to 5 links",
        "Basic themes",
        "Social media links",
        "LinkFile branding",
      ],
      cta: "Get started free",
      href: "/login?mode=signup&plan=free",
      popular: false,
    },
    {
      name: "Pro",
      description: "For creators and growing brands.",
      price: yearly ? "₹1,499" : "₹199",
      period: yearly ? "/year" : "/month",
      features: [
        "Unlimited links",
        "Premium themes",
        "Detailed link analytics",
        "No LinkFile badge",
        "Custom profile styling",
        "Priority support",
      ],
      cta: "Get Pro",
      href: `/login?mode=signup&plan=pro&billing=${yearly ? "yearly" : "monthly"}`,
      popular: true,
    },
    {
      name: "Done-For-You",
      description: "Your professional page, created for you.",
      price: "₹999",
      period: "one-time",
      features: [
        "Everything in Pro",
        "Professional page setup",
        "Profile customization",
        "One year Pro access",
        "Personal onboarding",
      ],
      cta: "Get your page built",
      href: "/login?mode=signup&plan=done-for-you",
      popular: false,
    },
  ];

  return (
    <section id="pricing" className="px-5 py-24 md:px-8 md:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-violet-400">
            Simple pricing
          </span>

          <h2 className="mt-5 text-4xl font-semibold tracking-tight md:text-5xl">
            Start free. Grow without limits.
          </h2>

          <p className="mt-5 text-white/45">
            Choose a plan that matches your digital journey.
          </p>

          <div className="mt-8 inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/4 p-1">
            <button
              onClick={() => setYearly(false)}
              aria-pressed={!yearly}
              className={`rounded-full px-5 py-2.5 text-sm transition ${
                !yearly
                  ? "bg-violet-600 text-white"
                  : "text-white/50 hover:text-white"
              }`}
            >
              Monthly
            </button>

            <button
              onClick={() => setYearly(true)}
              aria-pressed={yearly}
              className={`rounded-full px-5 py-2.5 text-sm transition ${
                yearly
                  ? "bg-violet-600 text-white"
                  : "text-white/50 hover:text-white"
              }`}
            >
              Yearly
              <span className="ml-2 text-[10px] text-green-300">
                Save 37%
              </span>
            </button>
          </div>
        </div>

        <div className="grid items-stretch gap-5 lg:grid-cols-3">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`relative flex flex-col rounded-[28px] border p-7 md:p-8 ${
                plan.popular
                  ? "border-violet-400/40 bg-linear-to-b from-violet-600/[0.14] to-[#11111C] shadow-xl shadow-violet-950/20"
                  : "border-white/8 bg-white/[0.035]"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 flex -translate-x-1/2 items-center gap-1 whitespace-nowrap rounded-full bg-violet-600 px-4 py-1.5 text-[10px] font-bold uppercase tracking-wider">
                  <HiOutlineSparkles />
                  Most popular
                </div>
              )}

              <div className="flex items-center gap-2">
                <h3 className="text-xl font-semibold">{plan.name}</h3>
                {plan.popular && (
                  <HiOutlineLightningBolt className="text-violet-300" />
                )}
              </div>

              <p className="mt-3 min-h-10 text-sm text-white/45">
                {plan.description}
              </p>

              <div className="mt-7 flex items-baseline gap-2">
                <span className="text-4xl font-bold tracking-tight">
                  {plan.price}
                </span>
                <span className="text-sm text-white/40">
                  {plan.period}
                </span>
              </div>

              <Link
                href={plan.href}
                className={`mt-8 block rounded-xl py-3.5 text-center text-sm font-semibold transition ${
                  plan.popular
                    ? "bg-violet-600 hover:bg-violet-500"
                    : "border border-white/10 bg-white/5 hover:bg-white/10"
                }`}
              >
                {plan.cta}
              </Link>

              <div className="my-7 border-t border-white/8" />

              <p className="mb-5 text-xs font-semibold uppercase tracking-wider text-white/35">
                What&apos;s included
              </p>

              <ul className="space-y-4">
                {plan.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-center gap-3 text-sm text-white/65"
                  >
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-violet-500/15 text-violet-300">
                      <HiCheck size={13} />
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <p className="mt-8 text-center text-xs leading-6 text-white/35">
          Prices are in INR. Applicable taxes, renewal terms and service
          conditions should be displayed before checkout.
        </p>
      </div>
    </section>
  );
}
