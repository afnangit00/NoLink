// // src/components/landing/FooterSection.tsx
// import Link from 'next/link';

// export function FooterSection() {
//   return (
//     <footer className="mx-auto max-w-6xl px-4 pb-12 pt-6">
//       <div className="flex flex-col items-center justify-between gap-4 rounded-2xl border border-violet-200/70 bg-white/75 px-6 py-5 text-xs text-slate-500 backdrop-blur-md sm:flex-row">
//         <p className="font-medium text-slate-700">
//           @2027
//           {/* © {new Date().getFullYear()} LinkFile. Single-color glass SaaS starter. */}
//         </p>
//         <div className="flex items-center gap-5">
//           <Link href="/login" className="hover:text-violet-700">
//             Dashboard
//           </Link>
//           <a href="#pricing" className="hover:text-violet-700">
//             Pricing
//           </a>
//           <a href="mailto:hello@linkfile.app" className="hover:text-violet-700">
//             Support
//           </a>
//         </div>
//       </div>
//     </footer>
//   );
// }


import Link from "next/link";
import {
  FaInstagram,
  FaXTwitter,
} from "react-icons/fa6";

export default function FooterSection() {
  return (
    <footer className="border-t border-white/8 bg-[#090911] px-5 pb-8 pt-16 md:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 md:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <Link href="/" className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-linear-to-br from-violet-500 to-indigo-600 font-bold">
                L
              </div>
              <span className="text-xl font-bold">
                link<span className="text-violet-400">file</span>
              </span>
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-7 text-white/40">
              Your digital identity, beautifully connected. One page for
              everything you are.
            </p>

            <div className="mt-6 flex gap-3">
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="rounded-xl border border-white/10 p-3 text-white/55 transition hover:border-violet-400/30 hover:text-violet-300"
              >
                <FaInstagram size={17} />
              </a>

              <a
                href="https://x.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X"
                className="rounded-xl border border-white/10 p-3 text-white/55 transition hover:border-violet-400/30 hover:text-violet-300"
              >
                <FaXTwitter size={17} />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold">Platform</h3>
            <div className="mt-6 flex flex-col gap-4 text-sm text-white/45">
              <Link href="/dashboard" className="hover:text-white">
                Dashboard
              </Link>
              <Link href="/#pricing" className="hover:text-white">
                Pricing
              </Link>
              <Link href="/#features" className="hover:text-white">
                Features
              </Link>
              <Link href="/login" className="hover:text-white">
                Create your page
              </Link>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold">Legal & Support</h3>
            <div className="mt-6 flex flex-col gap-4 text-sm text-white/45">
              <Link href="/privacy" className="hover:text-white">
                Privacy Policy
              </Link>
              <Link href="/terms" className="hover:text-white">
                Terms & Conditions
              </Link>
              <Link href="/refund" className="hover:text-white">
                Refund Policy
              </Link>
              <a
                href="mailto:support@linkfile.app"
                className="hover:text-white"
              >
                Support
              </a>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col justify-between gap-4 border-t border-white/8 pt-7 text-xs text-white/30 sm:flex-row">
          <p>© {new Date().getFullYear()} LinkFile. All rights reserved.</p>
          <p>Built for your digital identity.</p>
        </div>
      </div>
    </footer>
  );
}