// 'use client';

// import { useState, type FormEvent } from 'react';
// import Link from 'next/link';
// import { useRouter } from 'next/navigation';
// import { LuLoaderCircle } from 'react-icons/lu';
// import { CiLogout } from 'react-icons/ci';
// import { FaExternalLinkAlt } from "react-icons/fa";
// import { CiBookmarkCheck } from "react-icons/ci";
// import { FaHandSparkles } from "react-icons/fa6";
// import { createClient } from '@/lib/supabase/client';
// import { LinkManager } from './LinkManager';
// import type { Profile, ProfileLink } from '@/types/database';

// type DashboardClientProps = {
//   userId: string;
//   userEmail: string | undefined;
//   initialProfile: Profile | null;
//   initialLinks: ProfileLink[];
// };

// export function DashboardClient({
//   userId,
//   userEmail,
//   initialProfile,
//   initialLinks,
// }: DashboardClientProps) {
//   const router = useRouter();
//   const [profile, setProfile] = useState<Profile | null>(initialProfile);

//   const [username, setUsername] = useState(initialProfile?.username ?? '');
//   const [displayName, setDisplayName] = useState(initialProfile?.display_name ?? '');
//   const [bio, setBio] = useState(initialProfile?.bio ?? '');
//   const [savingProfile, setSavingProfile] = useState(false);
//   const [profileMsg, setProfileMsg] = useState<string | null>(null);
//   const [profileError, setProfileError] = useState<string | null>(null);
// // new time

//   const handleSignOut = async () => {
//     const supabase = createClient();
//     await supabase.auth.signOut();
//     router.push('/login');
//     router.refresh();
//   };

//   const handleSaveProfile = async (e: FormEvent) => {
//     e.preventDefault();
//     setProfileMsg(null);
//     setProfileError(null);

//     const cleanUsername = username
//       .toLowerCase()
//       .trim()
//       .replace(/[^a-z0-9-]/g, '');

//     if (!cleanUsername || cleanUsername.length < 2) {
//       setProfileError('Username must be at least 2 characters (letters, numbers, or -).');
//       return;
//     }

//     setSavingProfile(true);
//     const supabase = createClient();

//     const payload = {
//       id: userId,
//       username: cleanUsername,
//       display_name: displayName.trim() || cleanUsername,
//       bio: bio.trim() || null,
//     };

//     const { data, error } = await supabase
//       .from('profiles')
//       .upsert(payload, { onConflict: 'id' })
//       .select()
//       .single();

//     setSavingProfile(false);

//     if (error) {
//       setProfileError(error.message);
//       return;
//     }

//     setProfile(data as Profile);
//     setUsername(data.username);
//     setProfileMsg('Profile saved! Now you can add links below.');
//   };


  

//   return (
//     <div className="min-h-screen bg-[#fafafa] text-neutral-950 relative overflow-x-clip">
//       <div className="pointer-events-none fixed inset-0 -z-10">
//         <div className="absolute -top-24 left-0 h-80 w-80 rounded-full bg-violet-300/25 blur-3xl" />
//         <div className="absolute top-24 right-0 h-80 w-80 rounded-full bg-fuchsia-300/25 blur-3xl" />
//       </div>

//       <header className="sticky top-0 z-30 border-b border-black/6 bg-white/80 backdrop-blur-md">
//         <div className="max-w-3xl mx-auto px-4 py-4 flex items-center justify-between gap-4">
//           <div className="flex items-center gap-3">
//             <Link
//               href="/"
//               className="w-9 h-9 rounded-full bg-linear-to-tr from-violet-600 to-fuchsia-500 text-white flex items-center justify-center shadow-sm"
//             >
//               <FaHandSparkles className="w-4 h-4" />
//             </Link>
//             <div>
//               <h1 className="text-base font-bold tracking-tight">LinkFile Dashboard</h1>
//               {userEmail && <p className="text-xs text-neutral-500">{userEmail}</p>}
//             </div>
//           </div>

//           <div className="flex items-center gap-2">
//             {profile?.username && (
//               <a
//                 href={`/sites/${profile.username}`}
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-linear-to-r from-violet-600 to-fuchsia-600 text-white px-4 py-2 text-xs font-semibold hover:opacity-95 transition shadow-sm"
//               >
//                 <span>View Live</span>
//                 <FaExternalLinkAlt className="w-3.5 h-3.5" />
//               </a>
//             )}
//             <button
//               type="button"
//               onClick={handleSignOut}
//               className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 bg-white px-4 py-2 text-xs font-semibold text-neutral-700 hover:bg-neutral-100 transition"
//             >
//               <CiLogout className="w-3.5 h-3.5" />
//               <span>Sign Out</span>
//             </button>
//           </div>
//         </div>
//       </header>

//       <main className="max-w-3xl mx-auto px-4 py-8 space-y-6">
//         {/* Profile & Subdomain Card */}
//         <section className="rounded-3xl border border-black/8 bg-white p-6 shadow-xs">
//           <div className="flex items-center justify-between gap-4 mb-4">
//             <div>
//               <h2 className="text-lg font-bold tracking-tight">Profile & Subdomain</h2>
//               <p className="text-xs text-neutral-500">
//                 Save your username first so your links can attach to your profile.
//               </p>
//             </div>
//             {profile?.username && (
//               <span className="rounded-full bg-violet-50 border border-violet-200 px-3 py-1 text-xs font-semibold text-violet-700">
//                 @{profile.username}
//               </span>
//             )}
//           </div>

//           <form onSubmit={handleSaveProfile} className="space-y-4">
//             <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
//               <div>
//                 <label className="block text-xs font-semibold text-neutral-700 mb-1">
//                   Username (subdomain)
//                 </label>
//                 <input
//                   type="text"
//                   value={username}
//                   onChange={(e) => setUsername(e.target.value)}
//                   placeholder="afnan"
//                   required
//                   className="w-full rounded-xl border border-neutral-200 bg-neutral-50/70 px-3.5 py-2.5 text-sm focus:border-violet-600 focus:bg-white focus:outline-none"
//                 />
//               </div>
//               <div>
//                 <label className="block text-xs font-semibold text-neutral-700 mb-1">
//                   Display Name
//                 </label>
//                 <input
//                   type="text"
//                   value={displayName}
//                   onChange={(e) => setDisplayName(e.target.value)}
//                   placeholder="Afnan Cheranthodika"
//                   className="w-full rounded-xl border border-neutral-200 bg-neutral-50/70 px-3.5 py-2.5 text-sm focus:border-violet-600 focus:bg-white focus:outline-none"
//                 />
//               </div>
//             </div>

//             <div>
//               <label className="block text-xs font-semibold text-neutral-700 mb-1">
//                 Bio
//               </label>
//               <textarea
//                 value={bio}
//                 onChange={(e) => setBio(e.target.value)}
//                 rows={2}
//                 placeholder="Full-Stack Developer & Creator"
//                 className="w-full rounded-xl border border-neutral-200 bg-neutral-50/70 px-3.5 py-2.5 text-sm focus:border-violet-600 focus:bg-white focus:outline-none"
//               />
//             </div>
            

//             {profileError && (
//               <div className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700">
//                 {profileError}
//               </div>
//             )}

//             {profileMsg && (
//               <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs font-medium text-emerald-700">
//                 <CiBookmarkCheck className="w-4 h-4 shrink-0" />
//                 <span>{profileMsg}</span>
//               </div>
//             )}

          

//             <button
//               type="submit"
//               disabled={savingProfile}
//               className="inline-flex items-center gap-2 rounded-full bg-linear-to-r from-violet-600 to-fuchsia-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:opacity-95 transition disabled:opacity-50"
//             >
//               {savingProfile && <LuLoaderCircle className="w-4 h-4 animate-spin" />}
//               <span>{savingProfile ? 'Saving...' : 'Save Profile'}</span>
//             </button>
//           </form>
//         </section>

//         {/* Links Manager */}
//         <LinkManager
//           profileId={profile?.id ?? null}
//           initialLinks={initialLinks}
//         />
//       </main>
//     </div>
//   );
// }


'use client';

import { useState, type ChangeEvent, type FormEvent } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { LuLoaderCircle } from 'react-icons/lu';
import { CiLogout } from 'react-icons/ci';
import { FaExternalLinkAlt } from "react-icons/fa";
import { CiBookmarkCheck } from "react-icons/ci";
import { FaHandSparkles } from "react-icons/fa6";
import { createClient } from '@/lib/supabase/client';
import { compressAvatarFile } from '@/lib/compressAvatar';
import { pickAutoAvatarFromLinks } from '@/lib/avatar';
import { LinkManager } from './LinkManager';
import type { Profile, ProfileLink } from '@/types/database';

type DashboardClientProps = {
  userId: string;
  userEmail: string | undefined;
  initialProfile: Profile | null;
  initialLinks: ProfileLink[];
};

export function DashboardClient({
  userId,
  userEmail,
  initialProfile,
  initialLinks,
}: DashboardClientProps) {
  const router = useRouter();
  const [profile, setProfile] = useState<Profile | null>(initialProfile);

  const [username, setUsername] = useState(initialProfile?.username ?? '');
  const [displayName, setDisplayName] = useState(initialProfile?.display_name ?? '');
  const [bio, setBio] = useState(initialProfile?.bio ?? '');
  const [avatarUrl, setAvatarUrl] = useState<string | null>(
    initialProfile?.avatar_url ?? null
  );

  const [compressingAvatar, setCompressingAvatar] = useState(false);
  const [savingProfile, setSavingProfile] = useState(false);
  const [profileMsg, setProfileMsg] = useState<string | null>(null);
  const [profileError, setProfileError] = useState<string | null>(null);

  const fallbackAutoAvatar = pickAutoAvatarFromLinks(initialLinks);
  const previewAvatar = avatarUrl || fallbackAutoAvatar;
  const initials = (displayName || username || 'LF').slice(0, 2).toUpperCase();

  const handleSignOut = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push('/login');
    router.refresh();
  };

  const handleAvatarChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    setProfileError(null);
    setProfileMsg(null);
    setCompressingAvatar(true);

    try {
      const compressedDataUrl = await compressAvatarFile(file);
      setAvatarUrl(compressedDataUrl);
      setProfileMsg('Photo compressed to 128px. Click "Save Profile" to publish.');
    } catch (err) {
      setProfileError(
        err instanceof Error ? err.message : 'Failed to process photo.'
      );
    } finally {
      setCompressingAvatar(false);
    }
  };

  const handleSaveProfile = async (e: FormEvent) => {
    e.preventDefault();
    setProfileMsg(null);
    setProfileError(null);

    const cleanUsername = username
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9-]/g, '');

    if (!cleanUsername || cleanUsername.length < 2) {
      setProfileError(
        'Username must be at least 2 characters (letters, numbers, or -).'
      );
      return;
    }

    setSavingProfile(true);
    const supabase = createClient();

    const payload = {
      id: userId,
      username: cleanUsername,
      display_name: displayName.trim() || cleanUsername,
      bio: bio.trim() || null,
      avatar_url: avatarUrl,
    };

    const { data, error } = await supabase
      .from('profiles')
      .upsert(payload, { onConflict: 'id' })
      .select()
      .single();

    setSavingProfile(false);

    if (error) {
      setProfileError(error.message);
      return;
    }

    const saved = data as Profile;
    setProfile(saved);
    setUsername(saved.username);
    setAvatarUrl(saved.avatar_url ?? null);
    setProfileMsg('Profile saved! Now you can add links below.');
    router.refresh();
  };

  return (
    <div className="min-h-screen bg-[#fafafa] text-neutral-950 relative overflow-x-clip">
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute -top-24 left-0 h-80 w-80 rounded-full bg-violet-300/25 blur-3xl" />
        <div className="absolute top-24 right-0 h-80 w-80 rounded-full bg-fuchsia-300/25 blur-3xl" />
      </div>

      <header className="sticky top-0 z-30 border-b border-black/6 bg-white/80 backdrop-blur-md">
        <div className="max-w-3xl mx-auto px-4 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="w-9 h-9 rounded-full bg-linear-to-tr from-violet-600 to-fuchsia-500 text-white flex items-center justify-center shadow-sm"
            >
              <FaHandSparkles className="w-4 h-4" />
            </Link>
            <div>
              <h1 className="text-base font-bold tracking-tight">LinkFile Dashboard</h1>
              {userEmail && <p className="text-xs text-neutral-500">{userEmail}</p>}
            </div>
          </div>

          <div className="flex items-center gap-2">
            {profile?.username && (
              <a
                href={`/sites/${profile.username}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-linear-to-r from-violet-600 to-fuchsia-600 text-white px-4 py-2 text-xs font-semibold hover:opacity-95 transition shadow-sm"
              >
                <span>View Live</span>
                <FaExternalLinkAlt className="w-3.5 h-3.5" />
              </a>
            )}
            <button
              type="button"
              onClick={handleSignOut}
              className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 bg-white px-4 py-2 text-xs font-semibold text-neutral-700 hover:bg-neutral-100 transition"
            >
              <CiLogout className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 py-8 space-y-6">
        <section className="rounded-3xl border border-black/8 bg-white p-6 shadow-xs">
          <div className="flex items-center justify-between gap-4 mb-5">
            <div>
              <h2 className="text-lg font-bold tracking-tight">Profile & Subdomain</h2>
              <p className="text-xs text-neutral-500">
                Uses a tiny 128px compressed avatar (no storage bucket) with automatic
                Instagram, Facebook, and GitHub fallbacks.
              </p>
            </div>
            {profile?.username && (
              <span className="rounded-full bg-violet-50 border border-violet-200 px-3 py-1 text-xs font-semibold text-violet-700">
                @{profile.username}
              </span>
            )}
          </div>

          <form onSubmit={handleSaveProfile} className="space-y-4">
            {/* Hybrid Avatar Controls */}
            <div className="flex flex-wrap items-center gap-4 rounded-2xl border border-black/6 bg-neutral-50/80 p-4">
              {previewAvatar ? (
                <img
                  src={previewAvatar}
                  alt={displayName || username || 'Avatar preview'}
                  className="w-16 h-16 rounded-full object-cover border-2 border-white shadow-sm shrink-0"
                />
              ) : (
                <div className="w-16 h-16 rounded-full bg-linear-to-tr from-violet-600 to-fuchsia-500 text-white flex items-center justify-center text-lg font-bold border-2 border-white shadow-sm shrink-0">
                  {initials}
                </div>
              )}

              <div className="flex-1 min-w-50 space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-neutral-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-neutral-800 hover:bg-neutral-100 transition">
                    {compressingAvatar ? (
                      <LuLoaderCircle className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <CiBookmarkCheck className="w-3.5 h-3.5" />
                    )}
                    <span>{compressingAvatar ? 'Compressing...' : 'Upload DP'}</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleAvatarChange}
                      disabled={compressingAvatar || savingProfile}
                      className="hidden"
                    />
                  </label>

                  {avatarUrl && (
                    <button
                      type="button"
                      onClick={() => {
                        setAvatarUrl(null);
                        setProfileMsg(
                          'Custom DP cleared. Click "Save Profile" to use auto-link fallback.'
                        );
                      }}
                      className="inline-flex items-center gap-1 rounded-full border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-100 transition"
                    >
                      <CiLogout className="w-3.5 h-3.5" />
                      <span>Use Auto DP</span>
                    </button>
                  )}
                </div>

                <p className="text-[11px] text-neutral-500">
                  {avatarUrl
                    ? 'Custom 128px avatar active.'
                    : fallbackAutoAvatar
                      ? 'Auto-fallback active from your links.'
                      : 'Add Instagram, Facebook, or GitHub links below or upload a DP.'}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-neutral-700 mb-1">
                  Username (subdomain)
                </label>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="afnan"
                  required
                  className="w-full rounded-xl border border-neutral-200 bg-neutral-50/70 px-3.5 py-2.5 text-sm focus:border-violet-600 focus:bg-white focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-neutral-700 mb-1">
                  Display Name
                </label>
                <input
                  type="text"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  placeholder="Afnan Cheranthodika"
                  className="w-full rounded-xl border border-neutral-200 bg-neutral-50/70 px-3.5 py-2.5 text-sm focus:border-violet-600 focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-neutral-700 mb-1">
                Bio
              </label>
              <textarea
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                rows={2}
                placeholder="Full-Stack Developer & Creator"
                className="w-full rounded-xl border border-neutral-200 bg-neutral-50/70 px-3.5 py-2.5 text-sm focus:border-violet-600 focus:bg-white focus:outline-none"
              />
            </div>

            {profileError && (
              <div className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700">
                {profileError}
              </div>
            )}

            {profileMsg && (
              <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs font-medium text-emerald-700">
                <CiBookmarkCheck className="w-4 h-4 shrink-0" />
                <span>{profileMsg}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={savingProfile || compressingAvatar}
              className="inline-flex items-center gap-2 rounded-full bg-linear-to-r from-violet-600 to-fuchsia-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:opacity-95 transition disabled:opacity-50"
            >
              {savingProfile && <LuLoaderCircle className="w-4 h-4 animate-spin" />}
              <span>{savingProfile ? 'Saving...' : 'Save Profile'}</span>
            </button>
          </form>
        </section>

        <LinkManager
          profileId={profile?.id ?? null}
          initialLinks={initialLinks}
        />
      </main>
    </div>
  );
}
