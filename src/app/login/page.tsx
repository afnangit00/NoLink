// 'use client';

// import { useState, type FormEvent } from 'react';
// import Link from 'next/link';
// import { useRouter } from 'next/navigation';
// import { motion, AnimatePresence } from 'framer-motion';
// import { createClient } from '@/lib/supabase/client';

// type IconProps = { className?: string };
// type IconName = 'sparkles' | 'loader' | 'mail' | 'lock' | 'user' | 'back';

// function Icon({ name, className }: IconProps & { name: IconName }) {
//   const paths: Record<IconName, React.ReactNode> = {
//     sparkles: <><path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3Z" /><path d="m19 14 1 2.5 2.5 1-2.5 1L19 21l-1-2.5-2.5-1 2.5-1L19 14Z" /></>,
//     loader: <><path d="M12 2v4" /><path d="M12 18v4" /><path d="m4.93 4.93 2.83 2.83" /><path d="m16.24 16.24 2.83 2.83" /><path d="M2 12h4" /><path d="M18 12h4" /><path d="m4.93 19.07 2.83-2.83" /><path d="m16.24 7.76 2.83-2.83" /></>,
//     mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>,
//     lock: <><rect x="4" y="10" width="16" height="11" rx="2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></>,
//     user: <><circle cx="12" cy="8" r="4" /><path d="M5 21a7 7 0 0 1 14 0" /></>,
//     back: <><path d="m12 19-7-7 7-7" /><path d="M19 12H5" /></>,
//   };
//   return <svg aria-hidden="true" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>;
// }

// const Sparkles = (props: IconProps) => <Icon name="sparkles" {...props} />;
// const Loader2 = (props: IconProps) => <Icon name="loader" {...props} />;
// const Mail = (props: IconProps) => <Icon name="mail" {...props} />;
// const Lock = (props: IconProps) => <Icon name="lock" {...props} />;
// const User = (props: IconProps) => <Icon name="user" {...props} />;
// const ArrowLeft = (props: IconProps) => <Icon name="back" {...props} />;

// export default function LoginPage() {
//   const router = useRouter();
//   const [mode, setMode] = useState<'login' | 'signup'>('login');
//   const [fullName, setFullName] = useState('');
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [loading, setLoading] = useState(false);
//   const [errorMsg, setErrorMsg] = useState<string | null>(null);
//   const [successMsg, setSuccessMsg] = useState<string | null>(null);

//   const handleSubmit = async (e: FormEvent) => {
//     e.preventDefault();
//     setErrorMsg(null);
//     setSuccessMsg(null);
//     setLoading(true);

//     const supabase = createClient();

//     try {
//       if (mode === 'signup') {
//         if (!fullName.trim()) {
//           setErrorMsg('Please enter your name.');
//           setLoading(false);
//           return;
//         }
//         if (password.length < 6) {
//           setErrorMsg('Password must be at least 6 characters.');
//           setLoading(false);
//           return;
//         }

//         const { data, error } = await supabase.auth.signUp({
//           email: email.trim(),
//           password,
//           options: {
//             data: { full_name: fullName.trim() },
//           },
//         });

//         if (error) {
//           setErrorMsg(error.message);
//           setLoading(false);
//           return;
//         }

//         if (data.session) {
//           router.push('/dashboard');
//           router.refresh();
//           return;
//         }

//         setSuccessMsg('Account created! Check your email to confirm.');
//         setLoading(false);
//       } else {
//         const { error } = await supabase.auth.signInWithPassword({
//           email: email.trim(),
//           password,
//         });

//         if (error) {
//           setErrorMsg(error.message);
//           setLoading(false);
//           return;
//         }

//         router.push('/dashboard');
//         router.refresh();
//       }
//     } catch {
//       setErrorMsg('Something went wrong. Please try again.');
//       setLoading(false);
//     }
//   };

//   return (
//     <main className="min-h-screen bg-[#fafafa] text-neutral-950 flex flex-col items-center justify-center px-4 py-10 relative overflow-hidden">
//       {/* Ambient Blobs */}
//       <div className="pointer-events-none fixed inset-0 -z-10">
//         <div className="absolute -top-24 -left-24 h-96 w-96 rounded-full bg-violet-400/25 blur-3xl" />
//         <div className="absolute bottom-0 -right-24 h-96 w-96 rounded-full bg-fuchsia-400/25 blur-3xl" />
//       </div>

//       <Link
//         href="/"
//         className="mb-6 inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-500 hover:text-neutral-950 transition"
//       >
//         <ArrowLeft className="w-3.5 h-3.5" />
//         <span>Back to home</span>
//       </Link>

//       <motion.div
//         initial={{ opacity: 0, y: 14 }}
//         animate={{ opacity: 1, y: 0 }}
//         className="w-full max-w-md rounded-3xl border border-white/70 bg-white/85 backdrop-blur-md p-8 shadow-[0_20px_60px_rgba(0,0,0,0.06)]"
//       >
//         <div className="flex items-center gap-2 font-bold tracking-tight text-base mb-5">
//           <span className="w-8 h-8 rounded-full bg-linear-to-tr from-violet-600 to-fuchsia-500 text-white flex items-center justify-center shadow-sm">
//             <Sparkles className="w-4 h-4" />
//           </span>
//           <span>LinkFile</span>
//         </div>

//         <h1 className="text-2xl font-bold tracking-tight">
//           {mode === 'login' ? 'Welcome back' : 'Create your account'}
//         </h1>
//         <p className="text-sm text-neutral-500 mt-1 mb-6">
//           {mode === 'login'
//             ? 'Sign in to manage your colorful subdomain.'
//             : 'Start building your personal link hub in seconds.'}
//         </p>

//         {/* Tabs */}
//         <div className="grid grid-cols-2 rounded-full bg-neutral-100 p-1 mb-6">
//           <button
//             type="button"
//             onClick={() => {
//               setMode('login');
//               setErrorMsg(null);
//               setSuccessMsg(null);
//             }}
//             className={`rounded-full py-2 text-xs font-semibold transition ${
//               mode === 'login'
//                 ? 'bg-linear-to-r from-violet-600 to-fuchsia-600 text-white shadow-sm'
//                 : 'text-neutral-500 hover:text-neutral-900'
//             }`}
//           >
//             Sign In
//           </button>
//           <button
//             type="button"
//             onClick={() => {
//               setMode('signup');
//               setErrorMsg(null);
//               setSuccessMsg(null);
//             }}
//             className={`rounded-full py-2 text-xs font-semibold transition ${
//               mode === 'signup'
//                 ? 'bg-linear-to-r from-violet-600 to-fuchsia-600 text-white shadow-sm'
//                 : 'text-neutral-500 hover:text-neutral-900'
//             }`}
//           >
//             Sign Up
//           </button>
//         </div>

//         <form onSubmit={handleSubmit} className="space-y-4">
//           <AnimatePresence initial={false}>
//             {mode === 'signup' && (
//               <motion.div
//                 initial={{ opacity: 0, height: 0 }}
//                 animate={{ opacity: 1, height: 'auto' }}
//                 exit={{ opacity: 0, height: 0 }}
//                 className="overflow-hidden"
//               >
//                 <label className="block text-xs font-semibold text-neutral-700 mb-1.5">
//                   Full Name
//                 </label>
//                 <div className="relative">
//                   <User className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
//                   <input
//                     type="text"
//                     value={fullName}
//                     onChange={(e) => setFullName(e.target.value)}
//                     placeholder="Afnan Cheranthodika"
//                     required={mode === 'signup'}
//                     className="w-full rounded-xl border border-neutral-200 bg-neutral-50/70 pl-10 pr-3.5 py-2.5 text-sm focus:border-violet-600 focus:bg-white focus:outline-none transition"
//                   />
//                 </div>
//               </motion.div>
//             )}
//           </AnimatePresence>

//           <div>
//             <label className="block text-xs font-semibold text-neutral-700 mb-1.5">
//               Email
//             </label>
//             <div className="relative">
//               <Mail className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
//               <input
//                 type="email"
//                 value={email}
//                 onChange={(e) => setEmail(e.target.value)}
//                 placeholder="you@gmail.com"
//                 required
//                 className="w-full rounded-xl border border-neutral-200 bg-neutral-50/70 pl-10 pr-3.5 py-2.5 text-sm focus:border-violet-600 focus:bg-white focus:outline-none transition"
//               />
//             </div>
//           </div>

//           <div>
//             <label className="block text-xs font-semibold text-neutral-700 mb-1.5">
//               Password
//             </label>
//             <div className="relative">
//               <Lock className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
//               <input
//                 type="password"
//                 value={password}
//                 onChange={(e) => setPassword(e.target.value)}
//                 placeholder="Minimum 6 characters"
//                 required
//                 minLength={6}
//                 className="w-full rounded-xl border border-neutral-200 bg-neutral-50/70 pl-10 pr-3.5 py-2.5 text-sm focus:border-violet-600 focus:bg-white focus:outline-none transition"
//               />
//             </div>
//           </div>

//           {errorMsg && (
//             <div className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700">
//               {errorMsg}
//             </div>
//           )}

//           {successMsg && (
//             <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs font-medium text-emerald-700">
//               {successMsg}
//             </div>
//           )}

//           <motion.button
//             type="submit"
//             whileHover={{ scale: 1.01 }}
//             whileTap={{ scale: 0.98 }}
//             disabled={loading}
//             className="w-full flex items-center justify-center gap-2 rounded-full bg-linear-to-r from-violet-600 to-fuchsia-600 hover:from-violet-700 hover:to-fuchsia-700 text-white text-sm font-semibold py-3 px-4 transition shadow-md disabled:opacity-60 mt-2"
//           >
//             {loading ? (
//               <>
//                 <Loader2 className="w-4 h-4 animate-spin" />
//                 <span>
//                   {mode === 'login' ? 'Signing in...' : 'Creating account...'}
//                 </span>
//               </>
//             ) : (
//               <span>{mode === 'login' ? 'Sign In' : 'Create Account'}</span>
//             )}
//           </motion.button>
//         </form>
//       </motion.div>
//     </main>
//   );
// }


import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import LoginClient from "@/components/auth/LoginClient";

interface LoginPageProps {
  searchParams: Promise<{
    handle?: string;
    plan?: string;
    billing?: string;
    mode?: string;
  }>;
}

export default async function LoginPage({
  searchParams,
}: LoginPageProps) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (user) {
    redirect("/dashboard");
  }

  const params = await searchParams;

  return (
    <LoginClient
      initialHandle={params.handle ?? ""}
      initialPlan={params.plan ?? "free"}
      initialBilling={params.billing ?? "monthly"}
      initialMode={params.mode === "signup" ? "signup" : "signin"}
    />
  );
}