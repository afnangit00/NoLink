// 'use client';

// import { useEffect, useState } from 'react';
// import Link from 'next/link';
// import { useRouter } from 'next/navigation';
// import { motion, AnimatePresence } from 'framer-motion';
// import {
//   HiOutlineSparkles,
//   HiMenuAlt3,
//   HiX,
//   HiOutlineLogout,
//   HiOutlineViewGrid,
// } from 'react-icons/hi';
// import { createClient } from '@/lib/supabase/client';

// const NAV_LINKS = [
//   { label: 'Features', href: '#features' },
//   { label: 'How it works', href: '#how-it-works' },
//   { label: 'Pricing', href: '#pricing' },
//   { label: 'FAQ', href: '#faq' },
// ];

// export function Navbar() {
//   const router = useRouter();
//   const [open, setOpen] = useState(false);
//   const [signingOut, setSigningOut] = useState(false);
//   const [userEmail, setUserEmail] = useState<string | null>(null);
//   const [authReady, setAuthReady] = useState(false);

//   useEffect(() => {
//     const supabase = createClient();

//     supabase.auth.getUser().then(({ data }) => {
//       setUserEmail(data.user?.email ?? null);
//       setAuthReady(true);
//     });

//     const {
//       data: { subscription },
//     } = supabase.auth.onAuthStateChange((_event, session) => {
//       setUserEmail(session?.user?.email ?? null);
//       setAuthReady(true);
//     });

//     return () => subscription.unsubscribe();
//   }, []);

//   const handleLogout = async () => {
//     setSigningOut(true);
//     const supabase = createClient();
//     await supabase.auth.signOut();
//     setUserEmail(null);
//     setOpen(false);
//     setSigningOut(false);
//     router.push('/login');
//     router.refresh();
//   };

//   const isLoggedIn = Boolean(userEmail);

//   return (
//     <header className="sticky top-0 z-40 px-4 pt-4">
//       <nav
//         aria-label="Primary"
//         className="mx-auto flex max-w-6xl items-center justify-between rounded-2xl border border-violet-200/75 bg-white/75 px-4 py-3 shadow-[0_8px_30px_rgba(79,70,229,0.08)] backdrop-blur-xl"
//       >
//         <Link href="/" className="flex items-center gap-2.5">
//           <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-600 text-white shadow-sm">
//             <HiOutlineSparkles className="h-5 w-5" />
//           </span>
//           <span className="text-base font-bold tracking-tight text-slate-950">
//             LinkFile
//           </span>
//         </Link>

//         <div className="hidden items-center gap-7 md:flex">
//           {NAV_LINKS.map((item) => (
//             <a
//               key={item.href}
//               href={item.href}
//               className="text-sm font-medium text-slate-600 transition hover:text-violet-700"
//             >
//               {item.label}
//             </a>
//           ))}
//         </div>

//         <div className="hidden items-center gap-2.5 md:flex">
//           {!authReady ? (
//             <div className="h-9 w-36 animate-pulse rounded-xl bg-violet-100" />
//           ) : isLoggedIn ? (
//             <>
//               <button
//                 type="button"
//                 onClick={handleLogout}
//                 disabled={signingOut}
//                 className="inline-flex items-center gap-1.5 rounded-xl border border-violet-200 bg-white/80 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-violet-50 hover:text-violet-700 disabled:opacity-50"
//               >
//                 <HiOutlineLogout className="h-4 w-4" />
//                 <span>{signingOut ? 'Logging out...' : 'Logout'}</span>
//               </button>
//               <Link
//                 href="/dashboard"
//                 className="inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-violet-700"
//               >
//                 <HiOutlineViewGrid className="h-4 w-4" />
//                 <span>Dashboard</span>
//               </Link>
//             </>
//           ) : (
//             <>
//               <Link
//                 href="/login"
//                 className="rounded-xl px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-violet-50 hover:text-violet-700"
//               >
//                 Sign in
//               </Link>
//               <Link
//                 href="/login"
//                 className="rounded-xl bg-violet-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-violet-700"
//               >
//                 Create free page
//               </Link>
//             </>
//           )}
//         </div>

//         <button
//           type="button"
//           onClick={() => setOpen((prev) => !prev)}
//           aria-expanded={open}
//           aria-label="Toggle navigation menu"
//           className="flex h-10 w-10 items-center justify-center rounded-xl border border-violet-200/80 bg-white/80 text-slate-800 md:hidden"
//         >
//           {open ? <HiX className="h-5 w-5" /> : <HiMenuAlt3 className="h-5 w-5" />}
//         </button>
//       </nav>

//       <AnimatePresence>
//         {open && (
//           <motion.div
//             initial={{ opacity: 0, y: -8 }}
//             animate={{ opacity: 1, y: 0 }}
//             exit={{ opacity: 0, y: -8 }}
//             transition={{ duration: 0.18 }}
//             className="mx-auto mt-2 max-w-6xl rounded-2xl border border-violet-200/80 bg-white/90 p-4 shadow-xl backdrop-blur-xl md:hidden"
//           >
//             <div className="flex flex-col gap-1">
//               {NAV_LINKS.map((item) => (
//                 <a
//                   key={item.href}
//                   href={item.href}
//                   onClick={() => setOpen(false)}
//                   className="rounded-xl px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-violet-50 hover:text-violet-700"
//                 >
//                   {item.label}
//                 </a>
//               ))}
//             </div>

//             <div className="mt-3 flex flex-col gap-2 border-t border-slate-200/70 pt-3">
//               {isLoggedIn ? (
//                 <>
//                   <Link
//                     href="/dashboard"
//                     onClick={() => setOpen(false)}
//                     className="rounded-xl bg-violet-600 px-4 py-2.5 text-center text-sm font-semibold text-white"
//                   >
//                     Dashboard
//                   </Link>
//                   <button
//                     type="button"
//                     onClick={handleLogout}
//                     disabled={signingOut}
//                     className="rounded-xl border border-violet-200 bg-white px-4 py-2.5 text-center text-sm font-semibold text-slate-800"
//                   >
//                     {signingOut ? 'Logging out...' : 'Logout'}
//                   </button>
//                 </>
//               ) : (
//                 <>
//                   <Link
//                     href="/login"
//                     onClick={() => setOpen(false)}
//                     className="rounded-xl border border-slate-200 px-4 py-2.5 text-center text-sm font-semibold text-slate-800"
//                   >
//                     Sign in
//                   </Link>
//                   <Link
//                     href="/login"
//                     onClick={() => setOpen(false)}
//                     className="rounded-xl bg-violet-600 px-4 py-2.5 text-center text-sm font-semibold text-white"
//                   >
//                     Create free page
//                   </Link>
//                 </>
//               )}
//             </div>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </header>
//   );
// }


"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  HiOutlineMenuAlt3,
  HiOutlineX,
  HiOutlineArrowRight,
  HiOutlineLogout,
} from "react-icons/hi";
import { createClient } from "@/lib/supabase/client";

export default function Navbar() {
  const supabase = createClient();

  const [user, setUser] = useState<{ id: string } | null>(null);
  const [loading, setLoading] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [logoutOpen, setLogoutOpen] = useState(false);

  useEffect(() => {
    let mounted = true;

    const initialize = async () => {
      const { data } = await supabase.auth.getUser();

      if (mounted) {
        setUser(data.user ? { id: data.user.id } : null);
        setLoading(false);
      }
    };

    void initialize();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (mounted) {
        setUser(session?.user ? { id: session.user.id } : null);
        setLoading(false);
      }
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, [supabase]);

  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut();

    if (!error) {
      setUser(null);
      setLogoutOpen(false);
      setMobileOpen(false);
      window.location.assign("/");
    }
  };

  const links = [
    { label: "Features", href: "#features" },
    { label: "How it works", href: "#how-it-works" },
    { label: "Pricing", href: "#pricing" },
    { label: "FAQ", href: "#faq" },
  ];

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-white/6 bg-[#0B0B14]/80 backdrop-blur-2xl">
        <nav className="mx-auto flex h-19 max-w-7xl items-center justify-between px-5 md:px-8">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-linear-to-br from-violet-500 to-indigo-600 font-bold shadow-lg shadow-violet-600/20">
              L
            </div>

            <span className="text-xl font-bold tracking-tight">
              link<span className="text-violet-400">file</span>
            </span>
          </Link>

          <div className="hidden items-center gap-8 md:flex">
            {links.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-sm text-white/55 transition hover:text-white"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="hidden items-center gap-3 md:flex">
            {!loading &&
              (user ? (
                <>
                  <Link
                    href="/dashboard"
                    className="rounded-full border border-white/10 px-5 py-2.5 text-sm transition hover:bg-white/5"
                  >
                    Dashboard
                  </Link>

                  <button
                    onClick={() => setLogoutOpen(true)}
                    className="flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-black transition hover:bg-violet-100"
                  >
                    Logout
                    <HiOutlineLogout />
                  </button>
                </>
              ) : (
                <>
                  <Link
                    href="/login"
                    className="px-4 py-2.5 text-sm text-white/70 transition hover:text-white"
                  >
                    Sign in
                  </Link>

                  <Link
                    href="/login?mode=signup"
                    className="flex items-center gap-2 rounded-full bg-violet-600 px-5 py-2.5 text-sm font-semibold transition hover:bg-violet-500"
                  >
                    Create free page
                    <HiOutlineArrowRight />
                  </Link>
                </>
              ))}
          </div>

          <button
            onClick={() => setMobileOpen((previous) => !previous)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="rounded-xl border border-white/10 p-2.5 md:hidden"
          >
            {mobileOpen ? (
              <HiOutlineX size={21} />
            ) : (
              <HiOutlineMenuAlt3 size={21} />
            )}
          </button>
        </nav>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden border-t border-white/6 bg-[#0B0B14] md:hidden"
            >
              <div className="space-y-1 px-5 py-5">
                {links.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="block rounded-xl px-4 py-3 text-sm text-white/65 hover:bg-white/5 hover:text-white"
                  >
                    {link.label}
                  </Link>
                ))}

                <div className="my-3 border-t border-white/10" />

                {!loading &&
                  (user ? (
                    <>
                      <Link
                        href="/dashboard"
                        onClick={() => setMobileOpen(false)}
                        className="block rounded-xl px-4 py-3 text-sm"
                      >
                        Dashboard
                      </Link>
                      <button
                        onClick={() => setLogoutOpen(true)}
                        className="w-full rounded-xl px-4 py-3 text-left text-sm text-red-400"
                      >
                        Logout
                      </button>
                    </>
                  ) : (
                    <>
                      <Link
                        href="/login"
                        onClick={() => setMobileOpen(false)}
                        className="block rounded-xl px-4 py-3 text-sm"
                      >
                        Sign in
                      </Link>
                      <Link
                        href="/login?mode=signup"
                        onClick={() => setMobileOpen(false)}
                        className="block rounded-xl bg-violet-600 px-4 py-3 text-center text-sm font-semibold"
                      >
                        Create free page
                      </Link>
                    </>
                  ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <AnimatePresence>
        {logoutOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-100 flex items-center justify-center bg-black/70 p-5 backdrop-blur-sm"
            onClick={() => setLogoutOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={(event) => event.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="logout-title"
              className="w-full max-w-sm rounded-3xl border border-white/10 bg-[#151421] p-7 shadow-2xl"
            >
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-red-500/10 text-red-400">
                <HiOutlineLogout size={23} />
              </div>

              <h3 id="logout-title" className="text-xl font-bold">
                Sign out?
              </h3>

              <p className="mt-2 text-sm leading-6 text-white/50">
                Are you sure you want to sign out of your LinkFile account?
              </p>

              <div className="mt-7 flex gap-3">
                <button
                  onClick={() => setLogoutOpen(false)}
                  className="flex-1 rounded-xl border border-white/10 py-3 text-sm hover:bg-white/5"
                >
                  Cancel
                </button>

                <button
                  onClick={() => void handleLogout()}
                  className="flex-1 rounded-xl bg-red-500 py-3 text-sm font-semibold hover:bg-red-400"
                >
                  Sign out
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}