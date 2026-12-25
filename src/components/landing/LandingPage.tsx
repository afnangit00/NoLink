// // src/components/landing/LandingPage.tsx
// 'use client';

// import { MotionConfig } from 'framer-motion';
// import { Navbar } from './Navbar';
// import { HeroSection } from './HeroSection';
// import { BentoFeaturesSection } from './BentoFeaturesSection';
// import { HowItWorksSection } from './HowItWorksSection';
// import { PricingSection } from './PricingSection';
// import { FaqSection } from './FaqSection';
// import { FooterSection } from './FooterSection';

// export function LandingPage() {
//   return (
//     <MotionConfig reducedMotion="user">
//       <div className="relative min-h-screen overflow-x-clip bg-violet-50/60 text-slate-950">
//         {/* Single-color ambient violet glass layers */}
//         <div className="pointer-events-none fixed inset-0 -z-10">
//           <div className="absolute -left-24 top-10 h-96 w-96 rounded-full bg-violet-300/35 blur-3xl" />
//           <div className="absolute -right-24 top-1/3 h-96 w-96 rounded-full bg-violet-400/25 blur-3xl" />
//         </div>

//         <Navbar />
//         <main>
//           <HeroSection />
//           <BentoFeaturesSection />
//           <HowItWorksSection />
//           <PricingSection />
//           <FaqSection />
//         </main>
//         <FooterSection />
//       </div>
//     </MotionConfig>
//   );
// }


"use client";

import { MotionConfig } from "framer-motion";
import Navbar from "./Navbar";
import FaqSection from "./FaqSection";
import FooterSection from "./FooterSection";
import PricingSection from "./PricingSection";
import HowItWorksSection from "./HowItWorksSection";
import BentoFeaturesSection from "./BentoFeaturesSection";
import HeroSection from "./HeroSection";



export default function LandingPage() {
  return (
    <MotionConfig reducedMotion="user">
      <main className="relative min-h-screen overflow-hidden bg-[#0B0B14] text-white">
        {/* Ambient background */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 overflow-hidden"
        >
          <div className="absolute -top-64 left-1/2 h-150 w-150 -translate-x-1/2 rounded-full bg-violet-700/13 blur-[150px]" />

          <div className="absolute top-275 -left-64 h-125 w-125 rounded-full bg-indigo-600/9 blur-[150px]" />

          <div className="absolute top-[2400px] right-50 h-125 w-125 rounded-full bg-purple-600/8 blur-[150px]" />
        </div>

        <div className="relative z-10">
          <Navbar />
          <HeroSection/>
          <BentoFeaturesSection />
          <HowItWorksSection />
          <PricingSection />
          <FaqSection />
          <FooterSection />
        </div>
      </main>
    </MotionConfig>
  );
}