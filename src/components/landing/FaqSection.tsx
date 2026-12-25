// // src/components/landing/FaqSection.tsx
// 'use client';

// import { useState } from 'react';
// import { HiChevronDown } from 'react-icons/hi';

// const FAQS = [
//   {
//     q: 'Do I need to upload heavy images to keep my profile photo?',
//     a: 'No. LinkFile compresses avatars to a tiny 128px footprint and supports automatic social fallbacks so storage stays lean.',
//   },
//   {
//     q: 'Can I change my username or links later?',
//     a: 'Yes. Update your display name, bio, and active links anytime from the dashboard.',
//   },
//   {
//     q: 'Is it mobile-friendly inside Instagram bio?',
//     a: 'Every card, button, and drawer is tuned for touch targets and fast mobile rendering.',
//   },
// ];

// export function FaqSection() {
//   const [openIdx, setOpenIdx] = useState<number | null>(0);

//   return (
//     <section id="faq" className="mx-auto max-w-4xl px-4 py-16">
//       <h2 className="text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
//         Quick answers
//       </h2>
//       <div className="mt-6 space-y-3">
//         {FAQS.map((item, idx) => {
//           const isOpen = openIdx === idx;
//           return (
//             <div
//               key={item.q}
//               className="rounded-2xl border border-violet-200/80 bg-white/80 backdrop-blur-md"
//             >
//               <button
//                 type="button"
//                 onClick={() => setOpenIdx(isOpen ? null : idx)}
//                 aria-expanded={isOpen}
//                 className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-slate-900"
//               >
//                 <span>{item.q}</span>
//                 <HiChevronDown
//                   className={`h-5 w-5 shrink-0 text-violet-600 transition-transform ${
//                     isOpen ? 'rotate-180' : ''
//                   }`}
//                 />
//               </button>
//               {isOpen && (
//                 <p className="px-5 pb-4 text-sm leading-relaxed text-slate-600">
//                   {item.a}
//                 </p>
//               )}
//             </div>
//           );
//         })}
//       </div>
//     </section>
//   );
// }


"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HiOutlinePlus, HiOutlineMinus } from "react-icons/hi";

const faqs = [
  {
    question: "What exactly is LinkFile?",
    answer:
      "LinkFile is a digital identity platform where you can create one beautiful page containing your social links, portfolio, work, contact details and other important information.",
  },
  {
    question: "Is LinkFile only for influencers?",
    answer:
      "No. LinkFile is designed for individuals, creators, freelancers, professionals, businesses and brands. Anyone who wants a single digital destination can use it.",
  },
  {
    question: "Can I create a page for free?",
    answer:
      "Yes. The Free plan lets you create your page and add up to five links. You can upgrade to Pro when you need additional features.",
  },
  {
    question: "Can I customize my page?",
    answer:
      "Yes. You can personalize your profile and choose from available themes and design options. Premium customization features are available on Pro.",
  },
  {
    question: "What is included in Pro?",
    answer:
      "Pro includes unlimited links, premium themes, detailed link analytics and removal of LinkFile branding.",
  },
  {
    question: "Can I change my username later?",
    answer:
      "Username changes depend on availability and the account rules. Check your dashboard for the username management options.",
  },
  {
    question: "How does Done-For-You work?",
    answer:
      "Done-For-You is a one-time professional setup service. The LinkFile team helps create and customize your page, including one year of Pro access.",
  },
];

export default function FaqSection() {
  const [active, setActive] = useState<number | null>(0);

  return (
    <section id="faq" className="px-5 py-24 md:px-8 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-violet-400">
            Questions?
          </span>

          <h2 className="mt-5 text-4xl font-semibold tracking-tight md:text-5xl">
            Everything you need to know.
          </h2>

          <p className="mt-5 max-w-sm text-sm leading-7 text-white/45">
            Have another question? Reach out to our support team.
          </p>

          <a
            href="mailto:support@linkfile.app"
            className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-violet-300 hover:text-violet-200"
          >
            Contact support
            <span aria-hidden="true">↗</span>
          </a>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, index) => {
            const isOpen = active === index;
            const answerId = `faq-answer-${index}`;

            return (
              <div
                key={faq.question}
                className="overflow-hidden rounded-2xl border border-white/8 bg-white/[0.035]"
              >
                <button
                  type="button"
                  onClick={() => setActive(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  aria-controls={answerId}
                  className="flex w-full items-center justify-between gap-5 px-5 py-5 text-left"
                >
                  <span className="text-sm font-medium md:text-base">
                    {faq.question}
                  </span>

                  <span className="shrink-0 text-violet-300">
                    {isOpen ? (
                      <HiOutlineMinus size={19} />
                    ) : (
                      <HiOutlinePlus size={19} />
                    )}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={answerId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <p className="px-5 pb-5 text-sm leading-7 text-white/45">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}