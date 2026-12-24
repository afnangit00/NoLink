// 'use client';

// import { motion } from 'framer-motion';
// import { FaArrowRight } from "react-icons/fa";
// import type { Profile, ProfileLink } from '@/types/database';
// import { FaHandSparkles } from "react-icons/fa6";
// import { getLinkIcon } from '@/lib/icons';
// // new  
// import { useState } from 'react';
// import { pickAutoAvatarFromLinks } from '@/lib/avatar';

// // ... containerVariants & itemVariants ...

// type ProfileViewProps = {
//   profile: Profile;
//   links: ProfileLink[];
// };

// const containerVariants = {
//   hidden: { opacity: 0 },
//   visible: {
//     opacity: 1,
//     transition: {
//       staggerChildren: 0.06,
//       delayChildren: 0.08,
//     },
//   },
// };

// const itemVariants = {
//   hidden: { opacity: 0, y: 12 },
//   visible: {
//     opacity: 1,
//     y: 0,
//     transition: { duration: 0.32, ease: 'easeOut' as const },
//   },
// };

// export function ProfileView({ profile, links }: ProfileViewProps) {
//   const [imgError, setImgError] = useState(false);
//   const displayName = profile.display_name || `@${profile.username}`;
//   const initials = (profile.display_name || profile.username)
//     .slice(0, 2)
//     .toUpperCase();
//   const autoAvatarUrl = pickAutoAvatarFromLinks(links) || profile.avatar_url;

//   return (
//     <div className="min-h-screen bg-[#f5f5f3] text-neutral-900 flex flex-col justify-between px-4 py-12 sm:py-16">
//       <motion.main
//         variants={containerVariants}
//         initial="hidden"
//         animate="visible"
//         className="w-full max-w-md mx-auto flex flex-col items-center text-center"
//       >
//         {/* Avatar */}
//         {/* <motion.div variants={itemVariants} className="mb-4">
//           {profile.avatar_url ? (
//             <img
//               src={profile.avatar_url}
//               alt={displayName}
//               className="w-24 h-24 rounded-full object-cover border border-black/10 shadow-sm"
//             />
//           ) : (
//             <div className="w-24 h-24 rounded-full bg-neutral-900 text-white flex items-center justify-center text-2xl font-semibold shadow-sm">
//               {initials}
//             </div>
//           )}
//         </motion.div> */}

//          <motion.div variants={itemVariants} className="mb-4">
//           {autoAvatarUrl && !imgError ? (
//             <img
//               src={autoAvatarUrl}
//               alt={displayName}
//               onError={() => setImgError(true)}
//               className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-lg"
//             />
//           ) : (
//             <div className="w-24 h-24 rounded-full bg-linear-to-tr from-violet-600 to-fuchsia-500 text-white flex items-center justify-center text-2xl font-bold border-4 border-white shadow-lg">
//               {initials}
//             </div>
//           )}
//         </motion.div>

//         {/* Name & Handle */}
//         <motion.h1
//           variants={itemVariants}
//           className="text-xl sm:text-2xl font-semibold tracking-tight text-neutral-900"
//         >
//           {displayName}
//         </motion.h1>

//         <motion.p
//           variants={itemVariants}
//           className="text-xs font-medium text-neutral-500 mt-0.5"
//         >
//           @{profile.username}
//         </motion.p>

//         {/* Bio */}
//         {profile.bio && (
//           <motion.p
//             variants={itemVariants}
//             className="text-sm text-neutral-600 mt-2.5 max-w-sm leading-relaxed"
//           >
//             {profile.bio}
//           </motion.p>
//         )}

//         {/* Links Stack */}
//         <div className="w-full mt-8 space-y-3">
//           {links.length === 0 ? (
//             <motion.p
//               variants={itemVariants}
//               className="text-sm text-neutral-400 py-8"
//             >
//               No links published yet.
//             </motion.p>
//           ) : (
//             links.map((link) => {
//               const Icon = getLinkIcon(link.icon, link.title);

//               return (
//                 <motion.a
//                   key={link.id}
//                   variants={itemVariants}
//                   whileHover={{ y: -2, scale: 1.01 }}
//                   whileTap={{ scale: 0.985 }}
//                   href={link.url}
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   aria-label={link.title}
//                   className="group relative w-full flex items-center justify-between rounded-full bg-white border border-black/8 px-5 py-3.5 shadow-[0_2px_10px_rgba(0,0,0,0.04)] hover:shadow-[0_6px_20px_rgba(0,0,0,0.08)] transition-shadow"
//                 >
//                   <span className="w-8 h-8 rounded-full bg-neutral-100 text-neutral-800 flex items-center justify-center shrink-0">
//                     <Icon className="w-4 h-4" />
//                   </span>

//                   <span className="text-sm font-medium text-neutral-900 truncate px-3">
//                     {link.title}
//                   </span>

//                   <FaArrowRight className="w-4 h-4 text-neutral-400 group-hover:text-neutral-800 transition-colors shrink-0" />
//                 </motion.a>
//               );
//             })
//           )}
//         </div>
//       </motion.main>

//       {/* Footer */}
//       <footer className="mt-14 text-center">
//   <a
//     href={`https://${process.env.NEXT_PUBLIC_ROOT_DOMAIN || 'linkfile.com'}`}
//     target="_blank"
//     rel="noopener noreferrer"
//     className="inline-flex items-center gap-2 rounded-full bg-white/90 border border-black/8 pl-2 pr-4 py-1.5 text-xs font-semibold text-neutral-700 hover:text-violet-700 shadow-sm transition"
//   >
//     <span className="w-6 h-6 rounded-full bg-linear-to-tr from-violet-600 to-fuchsia-500 text-white flex items-center justify-center shadow-2xs">
//       <FaHandSparkles className="w-3.5 h-3.5" />
//     </span>
//     <span>Made with LinkFile</span>
//   </a>
// </footer>
//     </div>
//   );
// }


'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FaArrowRight } from "react-icons/fa";
import { FaHandSparkles } from "react-icons/fa6";
import type { Profile, ProfileLink } from '@/types/database';
import { getLinkIcon } from '@/lib/icons';
import { pickAutoAvatarFromLinks } from '@/lib/avatar';

type ProfileViewProps = {
  profile: Profile;
  links: ProfileLink[];
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.06, delayChildren: 0.08 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.32, ease: 'easeOut' as const },
  },
};

export function ProfileView({ profile, links }: ProfileViewProps) {
  const autoAvatar = pickAutoAvatarFromLinks(links);
  const candidates = [profile.avatar_url, autoAvatar].filter(
    (src): src is string => Boolean(src && src.trim())
  );

  const [candidateIndex, setCandidateIndex] = useState(0);

  useEffect(() => {
    setCandidateIndex(0);
  }, [profile.avatar_url, autoAvatar]);

  const activeAvatarSrc = candidates[candidateIndex] ?? null;
  const displayName = profile.display_name || `@${profile.username}`;
  const initials = (profile.display_name || profile.username)
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="min-h-screen bg-linear-to-b from-violet-50 via-[#fafafa] to-fuchsia-50 text-neutral-950 flex flex-col justify-between px-4 py-12 sm:py-16 relative overflow-x-clip">
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute -top-24 left-1/4 h-80 w-80 rounded-full bg-violet-400/25 blur-3xl" />
        <div className="absolute bottom-10 right-1/4 h-80 w-80 rounded-full bg-fuchsia-400/25 blur-3xl" />
      </div>

      <motion.main
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="w-full max-w-md mx-auto flex flex-col items-center text-center"
      >
        <motion.div variants={itemVariants} className="mb-4">
          {activeAvatarSrc ? (
            <img
              src={activeAvatarSrc}
              alt={displayName}
              onError={() =>
                setCandidateIndex((prev) =>
                  prev + 1 < candidates.length ? prev + 1 : candidates.length
                )
              }
              className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-lg"
            />
          ) : (
            <div className="w-24 h-24 rounded-full bg-linear-to-tr from-violet-600 to-fuchsia-500 text-white flex items-center justify-center text-2xl font-bold border-4 border-white shadow-lg">
              {initials}
            </div>
          )}
        </motion.div>

        <motion.h1
          variants={itemVariants}
          className="text-xl sm:text-2xl font-bold tracking-tight text-neutral-950"
        >
          {displayName}
        </motion.h1>

        <motion.p
          variants={itemVariants}
          className="text-xs font-semibold text-violet-600 mt-1"
        >
          @{profile.username}
        </motion.p>

        {profile.bio && (
          <motion.p
            variants={itemVariants}
            className="text-sm text-neutral-600 mt-3 max-w-sm leading-relaxed"
          >
            {profile.bio}
          </motion.p>
        )}

        <div className="w-full mt-8 space-y-3">
          {links.length === 0 ? (
            <motion.p
              variants={itemVariants}
              className="text-sm text-neutral-400 py-8"
            >
              No links published yet.
            </motion.p>
          ) : (
            links.map((link) => {
              const Icon = getLinkIcon(link.icon, link.title);

              return (
                <motion.a
                  key={link.id}
                  variants={itemVariants}
                  whileHover={{ y: -2, scale: 1.015 }}
                  whileTap={{ scale: 0.985 }}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.title}
                  className="group w-full flex items-center justify-between rounded-full bg-white/90 backdrop-blur-sm border border-black/8 px-5 py-3.5 shadow-[0_6px_20px_rgba(124,58,237,0.06)] hover:shadow-[0_10px_28px_rgba(124,58,237,0.12)] transition-all"
                >
                  <span className="w-9 h-9 rounded-full bg-linear-to-tr from-violet-100 to-fuchsia-100 text-violet-700 flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4" />
                  </span>

                  <span className="text-sm font-semibold text-neutral-900 truncate px-3">
                    {link.title}
                  </span>

                  <FaArrowRight className="w-4 h-4 text-neutral-400 group-hover:text-violet-600 transition-colors shrink-0" />
                </motion.a>
              );
            })
          )}
        </div>
      </motion.main>

      <footer className="mt-14 text-center">
        <a
          href={`https://${process.env.NEXT_PUBLIC_ROOT_DOMAIN || 'linkfile.com'}`}
          className="inline-flex items-center gap-1.5 rounded-full bg-white/80 border border-black/8 px-4 py-1.5 text-xs font-semibold text-neutral-600 hover:text-violet-700 shadow-2xs transition"
        >
          <FaHandSparkles className="w-3.5 h-3.5 text-violet-600" />
          <span>Made with NoLink</span>
        </a>
      </footer>
    </div>
  );
}
