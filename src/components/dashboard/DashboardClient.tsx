'use client';

import { useMemo, useState, type ChangeEvent, type FormEvent } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  HiOutlineSparkles,
  HiOutlineLogout,
  HiOutlineExternalLink,
  HiOutlineUpload,
  HiOutlineTrash,
  HiOutlineChartBar,
  HiOutlineLink,
  HiOutlineCheckCircle,
  HiOutlineCog,
  HiOutlineHome,
  HiOutlineCreditCard,
  HiOutlineShare,
  HiOutlineDuplicate,
  HiOutlineMenuAlt2,
  HiOutlineX,
  HiOutlineDownload,
  HiOutlineExclamation,
  HiCheck,
} from 'react-icons/hi';
import { createClient } from '@/lib/supabase/client';
import { compressAvatarFile } from '@/lib/compressAvatar';
import { pickAutoAvatarFromLinks } from '@/lib/avatar';
import { PLANS, type PlanTier } from '@/lib/plans';
import { LinkManager } from './LinkManager';
import type { Profile, ProfileLink } from '@/types/database';

type DashboardClientProps = {
  userId: string;
  userEmail: string | undefined;
  plan?: PlanTier;
  initialProfile: Profile | null;
  initialLinks: ProfileLink[];
};

type NavTab = 'overview' | 'links' | 'insights' | 'plans' | 'settings';

const PLAN_ORDER: PlanTier[] = ['free', 'pro', 'dfy'];

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 18) return 'Good afternoon';
  return 'Good evening';
}

export function DashboardClient({
  userId,
  userEmail,
  plan = 'free',
  initialProfile,
  initialLinks,
}: DashboardClientProps) {
  const router = useRouter();

  const [activeTab, setActiveTab] = useState<NavTab>('overview');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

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
  const [copiedUrl, setCopiedUrl] = useState(false);

  // Logout confirmation modal
  const [logoutModalOpen, setLogoutModalOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  // Permanent account deletion state
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [deleteInput, setDeleteInput] = useState('');
  const [deletingAccount, setDeletingAccount] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);

  const activePlan = PLANS[plan];
  const upgradeHref = process.env.NEXT_PUBLIC_PRO_CHECKOUT_URL || '/#pricing';

  const totalClicks = useMemo(
    () =>
      initialLinks.reduce(
        (sum, l) =>
          sum + Number((l as ProfileLink & { click_count?: number }).click_count ?? 0),
        0
      ),
    [initialLinks]
  );
  const activeCount = useMemo(
    () => initialLinks.filter((l) => l.is_active).length,
    [initialLinks]
  );

  const fallbackAutoAvatar = pickAutoAvatarFromLinks(initialLinks);
  const previewAvatar = avatarUrl || fallbackAutoAvatar;
  const initials = (displayName || username || userEmail || 'LF')
    .slice(0, 2)
    .toUpperCase();

  const rootDomain = process.env.NEXT_PUBLIC_ROOT_DOMAIN || 'linkfile.app';
  const liveHandle = profile?.username || username || 'yourname';
  const publicUrlDisplay = `${rootDomain}/${liveHandle}`;
  const publicPath = `/sites/${liveHandle}`;

  const handleCopyLink = async () => {
    try {
      const fullUrl =
        typeof window !== 'undefined'
          ? `${window.location.origin}${publicPath}`
          : `https://${publicUrlDisplay}`;
      await navigator.clipboard.writeText(fullUrl);
      setCopiedUrl(true);
      setTimeout(() => setCopiedUrl(false), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  const handleConfirmLogout = async () => {
    setLoggingOut(true);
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
      const compressed = await compressAvatarFile(file);
      setAvatarUrl(compressed);
      setProfileMsg('128px avatar ready. Click Save Profile to publish.');
    } catch (err) {
      setProfileError(err instanceof Error ? err.message : 'Failed to compress photo.');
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

    if (cleanUsername.length < 2) {
      setProfileError('Username must be at least 2 characters.');
      return;
    }

    setSavingProfile(true);
    const supabase = createClient();

    const { data, error } = await supabase
      .from('profiles')
      .upsert(
        {
          id: userId,
          username: cleanUsername,
          display_name: displayName.trim() || cleanUsername,
          bio: bio.trim() || null,
          avatar_url: avatarUrl,
        },
        { onConflict: 'id' }
      )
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
    setProfileMsg('Profile saved & live!');
    router.refresh();
  };

  const handleExportJson = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      plan,
      profile,
      links: initialLinks,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `linkfile-${liveHandle}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handlePermanentDelete = async () => {
    if (deleteInput !== 'DELETE') return;
    setDeletingAccount(true);
    setDeleteError(null);

    try {
      const res = await fetch('/api/account/delete', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ confirmText: deleteInput }),
      });
      const data = await res.json();
      if (!res.ok) {
        setDeleteError(data.error || 'Could not delete account.');
        setDeletingAccount(false);
        return;
      }

      const supabase = createClient();
      await supabase.auth.signOut();
      router.push('/login?deleted=1');
      router.refresh();
    } catch {
      setDeleteError('Network error while deleting account.');
      setDeletingAccount(false);
    }
  };

  const navItems: { id: NavTab; label: string; icon: typeof HiOutlineHome }[] = [
    { id: 'overview', label: 'My LinkFile', icon: HiOutlineHome },
    { id: 'links', label: 'Links & Profile', icon: HiOutlineLink },
    { id: 'insights', label: 'Insights', icon: HiOutlineChartBar },
    { id: 'plans', label: 'Plans & Billing', icon: HiOutlineCreditCard },
    { id: 'settings', label: 'Settings', icon: HiOutlineCog },
  ];

  const renderSidebarContent = () => (
    <div className="flex h-full flex-col justify-between p-4">
      <div className="space-y-5">
        {/* Workspace Identity */}
        <div className="flex items-center justify-between gap-2 rounded-2xl border border-white/10 bg-white/4 p-3">
          <div className="flex min-w-0 items-center gap-2.5">
            {previewAvatar ? (
              <img
                src={previewAvatar}
                alt="Workspace avatar"
                className="h-9 w-9 shrink-0 rounded-full border border-violet-400/60 object-cover"
              />
            ) : (
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-violet-600 text-xs font-bold text-white">
                {initials}
              </div>
            )}
            <div className="min-w-0">
              <p className="truncate text-xs font-bold text-white">
                {displayName || liveHandle}
              </p>
              <p className="truncate text-[10px] font-semibold uppercase text-violet-300">
                {activePlan.name} Active
              </p>
            </div>
          </div>
          <Link
            href="/"
            title="Landing Page"
            className="rounded-lg p-1.5 text-slate-400 transition hover:bg-white/10 hover:text-white"
          >
            <HiOutlineSparkles className="h-4 w-4" />
          </Link>
        </div>

        {/* Nav Links */}
        <nav aria-label="Dashboard sections" className="space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActiveTab(item.id);
                  setMobileNavOpen(false);
                }}
                className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-left text-sm font-medium transition ${
                  isActive
                    ? 'bg-violet-600 text-white shadow-md shadow-violet-600/25'
                    : 'text-slate-300 hover:bg-white/6 hover:text-white'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom Logout Trigger */}
      <div className="border-t border-white/10 pt-4">
        <button
          type="button"
          onClick={() => {
            setMobileNavOpen(false);
            setLogoutModalOpen(true);
          }}
          className="flex w-full items-center gap-3 rounded-xl border border-white/10 bg-white/3 px-3.5 py-2.5 text-sm font-semibold text-slate-200 transition hover:border-rose-400/40 hover:bg-rose-500/10 hover:text-rose-200"
        >
          <HiOutlineLogout className="h-4 w-4" />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#0B0B14] text-white">
      {/* Ambient Violet Glass Glow */}
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute -left-24 top-0 h-96 w-96 rounded-full bg-violet-600/20 blur-[120px]" />
        <div className="absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-indigo-600/20 blur-[120px]" />
      </div>

      <div className="mx-auto flex max-w-7xl">
        {/* Desktop Sidebar */}
        <aside className="sticky top-0 hidden h-screen w-64 shrink-0 border-r border-white/10 bg-white/2 backdrop-blur-xl lg:block">
          {renderSidebarContent()}
        </aside>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileNavOpen && (
            <div className="fixed inset-0 z-50 lg:hidden">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setMobileNavOpen(false)}
                className="fixed inset-0 bg-black/70 backdrop-blur-xs"
              />
              <motion.aside
                initial={{ x: -280 }}
                animate={{ x: 0 }}
                exit={{ x: -280 }}
                transition={{ duration: 0.22 }}
                className="fixed inset-y-0 left-0 w-72 border-r border-white/10 bg-[#10101D]"
              >
                {renderSidebarContent()}
              </motion.aside>
            </div>
          )}
        </AnimatePresence>

        {/* Main Workspace Column */}
        <div className="min-w-0 flex-1 px-4 py-6 sm:px-8 sm:py-8">
          {/* Top Greeting & Live URL Bar */}
          <header className="flex flex-col gap-4 border-b border-white/10 pb-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setMobileNavOpen(true)}
                aria-label="Open menu"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white lg:hidden"
              >
                <HiOutlineMenuAlt2 className="h-5 w-5" />
              </button>
              <div>
                <h1 className="text-xl font-extrabold tracking-tight sm:text-2xl">
                  {getGreeting()}, {displayName || liveHandle}
                </h1>
                <p className="text-xs text-slate-400">
                  {userEmail} • <span className="text-violet-300">{activePlan.name} Plan</span>
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleCopyLink}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/6 px-4 py-2 text-xs font-semibold text-white transition hover:border-violet-400/50"
              >
                {copiedUrl ? (
                  <HiCheck className="h-4 w-4 text-emerald-400" />
                ) : (
                  <HiOutlineDuplicate className="h-4 w-4 text-violet-300" />
                )}
                <span>{copiedUrl ? 'Copied!' : publicUrlDisplay}</span>
              </button>
              <a
                href={publicPath}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-violet-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-violet-500"
              >
                <span>View Live</span>
                <HiOutlineExternalLink className="h-4 w-4" />
              </a>
            </div>
          </header>

          {/* TAB 1: OVERVIEW (Matches Reference Hierarchy) */}
          {activeTab === 'overview' && (
            <div className="mt-7 space-y-7">
              <section className="space-y-3">
                <h2 className="text-sm font-bold uppercase tracking-wider text-slate-400">
                  Your LinkFile
                </h2>

                <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/4 backdrop-blur-xl">
                  {/* Cover Banner */}
                  <div className="relative flex h-44 items-center justify-center bg-linear-to-r from-violet-700/80 via-indigo-700/70 to-violet-900/80">
                    {previewAvatar ? (
                      <img
                        src={previewAvatar}
                        alt={displayName || liveHandle}
                        className="h-24 w-24 rounded-full border-4 border-[#0B0B14] object-cover shadow-xl"
                      />
                    ) : (
                      <div className="flex h-24 w-24 items-center justify-center rounded-full border-4 border-[#0B0B14] bg-violet-600 text-2xl font-extrabold text-white shadow-xl">
                        {initials}
                      </div>
                    )}
                  </div>

                  {/* Card Footer */}
                  <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <h3 className="text-lg font-bold text-white">
                        {displayName || `@${liveHandle}`}
                      </h3>
                      <p className="text-xs text-slate-400">
                        {activeCount} active links on 1 Bento page • @{liveHandle}
                      </p>
                    </div>

                    <div className="flex items-center gap-2.5">
                      <button
                        type="button"
                        onClick={handleCopyLink}
                        aria-label="Share link"
                        className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-200 transition hover:bg-white/12"
                      >
                        <HiOutlineShare className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveTab('links')}
                        className="rounded-full bg-white px-5 py-2.5 text-xs font-bold text-slate-950 transition hover:bg-violet-100"
                      >
                        Edit
                      </button>
                    </div>
                  </div>
                </div>
              </section>

              {/* In the last week */}
              <section className="space-y-3">
                <div className="flex items-center justify-between">
                  <h2 className="text-sm font-bold uppercase tracking-wider text-slate-400">
                    In the last week
                  </h2>
                  <button
                    type="button"
                    onClick={() => setActiveTab('insights')}
                    className="text-xs font-semibold text-violet-300 hover:underline"
                  >
                    Open Insights
                  </button>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div className="rounded-3xl border border-white/10 bg-white/4 p-6 backdrop-blur-xl">
                    <p className="text-xs font-semibold text-slate-400">
                      Total Link Clicks
                    </p>
                    <p className="mt-2 text-4xl font-extrabold text-white">
                      {totalClicks.toLocaleString()}
                    </p>
                    <p className="mt-1 text-xs text-violet-300">
                      {activePlan.hasAnalytics
                        ? 'Real-time Pro tracking active'
                        : 'Upgrade to Pro for full referrer breakdown'}
                    </p>
                  </div>

                  <div className="rounded-3xl border border-white/10 bg-white/4 p-6 backdrop-blur-xl">
                    <p className="text-xs font-semibold text-slate-400">
                      Active Plan Quota
                    </p>
                    <p className="mt-2 text-4xl font-extrabold text-white">
                      {activeCount}
                      <span className="text-lg font-medium text-slate-400">
                        {activePlan.maxLinks ? ` / ${activePlan.maxLinks}` : ' / ∞'}
                      </span>
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      Current tier: {activePlan.name} ({activePlan.price})
                    </p>
                  </div>
                </div>
              </section>
            </div>
          )}

          {/* TAB 2: LINKS & PROFILE EDITOR */}
          {activeTab === 'links' && (
            <div className="mt-7 grid gap-6 lg:grid-cols-12">
              <section className="rounded-3xl border border-white/10 bg-white/4 p-6 backdrop-blur-xl lg:col-span-5">
                <h2 className="text-lg font-bold text-white">Profile & Avatar</h2>
                <p className="mt-0.5 text-xs text-slate-400">
                  Compressed 128px DP + auto-link fallback.
                </p>

                <form onSubmit={handleSaveProfile} className="mt-5 space-y-4">
                  <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-3.5">
                    {previewAvatar ? (
                      <img
                        src={previewAvatar}
                        alt="Preview"
                        className="h-14 w-14 shrink-0 rounded-full border-2 border-violet-500 object-cover"
                      />
                    ) : (
                      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-2 border-violet-500 bg-violet-600 text-sm font-bold text-white">
                        {initials}
                      </div>
                    )}
                    <div className="flex flex-wrap gap-2">
                      <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-violet-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-violet-500">
                        <HiOutlineUpload className="h-4 w-4" />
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
                          onClick={() => setAvatarUrl(null)}
                          className="inline-flex items-center gap-1 rounded-xl border border-rose-500/30 bg-rose-500/10 px-2.5 py-1.5 text-xs font-semibold text-rose-300"
                        >
                          <HiOutlineTrash className="h-3.5 w-3.5" />
                          <span>Auto</span>
                        </button>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-300">
                      Username
                    </label>
                    <input
                      type="text"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      required
                      className="w-full rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-sm text-white focus:border-violet-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-300">
                      Display Name
                    </label>
                    <input
                      type="text"
                      value={displayName}
                      onChange={(e) => setDisplayName(e.target.value)}
                      className="w-full rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-sm text-white focus:border-violet-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-300">
                      Bio
                    </label>
                    <textarea
                      rows={3}
                      value={bio}
                      onChange={(e) => setBio(e.target.value)}
                      className="w-full rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-sm text-white focus:border-violet-500 focus:outline-none"
                    />
                  </div>

                  {profileError && (
                    <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-3.5 py-2 text-xs text-rose-300">
                      {profileError}
                    </div>
                  )}

                  {profileMsg && (
                    <div className="flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-2 text-xs text-emerald-300">
                      <HiOutlineCheckCircle className="h-4 w-4 shrink-0" />
                      <span>{profileMsg}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={savingProfile || compressingAvatar}
                    className="w-full rounded-xl bg-violet-600 py-2.5 text-sm font-semibold text-white transition hover:bg-violet-500 disabled:opacity-50"
                  >
                    {savingProfile ? 'Saving...' : 'Save Profile'}
                  </button>
                </form>
              </section>

              <section className="rounded-3xl border border-white/10 bg-white/4 p-6 backdrop-blur-xl lg:col-span-7">
                <LinkManager
                  profileId={profile?.id ?? null}
                  initialLinks={initialLinks}
                  plan={plan}
                />
              </section>
            </div>
          )}

          {/* TAB 3: INSIGHTS */}
          {activeTab === 'insights' && (
            <div className="mt-7 space-y-5 rounded-3xl border border-white/10 bg-white/4 p-6 backdrop-blur-xl">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-bold text-white">Link Performance</h2>
                  <p className="text-xs text-slate-400">
                    {activePlan.hasAnalytics
                      ? 'Per-link click breakdown unlocked on your plan.'
                      : 'Free plan shows link summary. Upgrade to Pro for full analytics.'}
                  </p>
                </div>
                <span className="rounded-full bg-violet-600/25 px-3 py-1 text-xs font-bold text-violet-300">
                  {totalClicks} total clicks
                </span>
              </div>

              <div className="space-y-2.5">
                {initialLinks.length === 0 ? (
                  <p className="py-8 text-center text-sm text-slate-400">
                    No links added yet.
                  </p>
                ) : (
                  initialLinks.map((link) => {
                    const clicks = Number(
                      (link as ProfileLink & { click_count?: number }).click_count ?? 0
                    );
                    return (
                      <div
                        key={link.id}
                        className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3"
                      >
                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold text-white">
                            {link.title}
                          </p>
                          <p className="truncate text-xs text-slate-400">{link.url}</p>
                        </div>
                        <span className="ml-4 shrink-0 rounded-xl bg-violet-600/20 px-3 py-1 text-xs font-bold text-violet-200">
                          {clicks} clicks
                        </span>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          )}

          {/* TAB 4: PLANS & ACTIVE PLAN */}
          {activeTab === 'plans' && (
            <div className="mt-7 rounded-3xl border border-white/10 bg-white/4 p-6 backdrop-blur-xl">
              <h2 className="text-lg font-bold text-white">Plans & Billing</h2>
              <p className="mt-0.5 text-xs text-slate-400">
                Your active plan is highlighted below.
              </p>

              <div className="mt-5 grid gap-4 md:grid-cols-3">
                {PLAN_ORDER.map((tier) => {
                  const p = PLANS[tier];
                  const isCurrent = plan === tier;
                  return (
                    <div
                      key={p.id}
                      className={`flex flex-col justify-between rounded-2xl border p-5 ${
                        isCurrent
                          ? 'border-violet-500 bg-violet-600/20'
                          : 'border-white/10 bg-white/5'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <h3 className="text-base font-bold text-white">{p.name}</h3>
                          {isCurrent && (
                            <span className="rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-[10px] font-bold uppercase text-emerald-300">
                              Active Plan
                            </span>
                          )}
                        </div>
                        <p className="mt-1 text-xs text-slate-400">{p.tagline}</p>
                        <p className="mt-4 text-2xl font-extrabold text-white">
                          {p.price}
                        </p>
                        <ul className="mt-4 space-y-2 text-xs text-slate-200">
                          {p.features.map((feat) => (
                            <li key={feat} className="flex items-center gap-2">
                              <HiCheck className="h-4 w-4 shrink-0 text-violet-400" />
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {isCurrent ? (
                        <div className="mt-5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 py-2.5 text-center text-xs font-semibold text-emerald-300">
                          Active Plan
                        </div>
                      ) : (
                        <a
                          href={upgradeHref}
                          className="mt-5 block rounded-xl bg-violet-600 py-2.5 text-center text-xs font-semibold text-white transition hover:bg-violet-500"
                        >
                          Switch to {p.name}
                        </a>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 5: SETTINGS & DANGER ZONE */}
          {activeTab === 'settings' && (
            <div className="mt-7 space-y-6">
              <section className="rounded-3xl border border-white/10 bg-white/4 p-6 backdrop-blur-xl">
                <h2 className="text-lg font-bold text-white">Account Settings</h2>
                <p className="mt-0.5 text-xs text-slate-400">
                  Manage your workspace preferences, session, and data export.
                </p>

                <div className="mt-5 divide-y divide-white/10 text-sm">
                  <div className="flex flex-wrap items-center justify-between gap-3 py-4">
                    <div>
                      <p className="font-semibold text-white">Signed-in Email</p>
                      <p className="text-xs text-slate-400">{userEmail || 'Unknown'}</p>
                    </div>
                    <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300">
                      Verified
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 py-4">
                    <div>
                      <p className="font-semibold text-white">Branding Badge</p>
                      <p className="text-xs text-slate-400">
                        {activePlan.showBadge
                          ? 'Free plan displays "Made with LinkFile" footer badge.'
                          : 'Branding badge removed on your current plan.'}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveTab('plans')}
                      className="rounded-xl border border-violet-500/40 bg-violet-600/20 px-3.5 py-1.5 text-xs font-semibold text-violet-200 hover:bg-violet-600/30"
                    >
                      Manage Plan
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 py-4">
                    <div>
                      <p className="font-semibold text-white">Export Workspace Data</p>
                      <p className="text-xs text-slate-400">
                        Download a JSON backup of your profile and links.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={handleExportJson}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/6 px-3.5 py-2 text-xs font-semibold text-white hover:bg-white/12"
                    >
                      <HiOutlineDownload className="h-4 w-4" />
                      <span>Export JSON</span>
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 py-4">
                    <div>
                      <p className="font-semibold text-white">Session</p>
                      <p className="text-xs text-slate-400">
                        Sign out of this browser session safely.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setLogoutModalOpen(true)}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/6 px-3.5 py-2 text-xs font-semibold text-white hover:bg-white/12"
                    >
                      <HiOutlineLogout className="h-4 w-4" />
                      <span>Logout</span>
                    </button>
                  </div>
                </div>
              </section>

              {/* Danger Zone: Permanent Account Deletion */}
              <section className="rounded-3xl border border-rose-500/35 bg-rose-950/20 p-6 backdrop-blur-xl">
                <div className="flex items-start gap-3">
                  <HiOutlineExclamation className="mt-0.5 h-6 w-6 shrink-0 text-rose-400" />
                  <div className="flex-1">
                    <h3 className="text-base font-bold text-rose-200">
                      Danger Zone — Delete Account Permanently
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-rose-200/80">
                      This permanently removes your login account, profile, links, click
                      history, and subscription record. This action cannot be undone.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setDeleteInput('');
                        setDeleteError(null);
                        setDeleteModalOpen(true);
                      }}
                      className="mt-4 inline-flex items-center gap-2 rounded-xl bg-rose-600 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-rose-500"
                    >
                      <HiOutlineTrash className="h-4 w-4" />
                      <span>Delete Account Permanently</span>
                    </button>
                  </div>
                </div>
              </section>
            </div>
          )}
        </div>
      </div>

      {/* LOGOUT CONFIRMATION MODAL */}
      <AnimatePresence>
        {logoutModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => !loggingOut && setLogoutModalOpen(false)}
              className="fixed inset-0 bg-black/75 backdrop-blur-xs"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              className="relative z-10 w-full max-w-md rounded-3xl border border-white/15 bg-[#121220] p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-white">Confirm Logout</h3>
                <button
                  type="button"
                  onClick={() => setLogoutModalOpen(false)}
                  className="rounded-lg p-1 text-slate-400 hover:bg-white/10 hover:text-white"
                >
                  <HiOutlineX className="h-5 w-5" />
                </button>
              </div>
              <p className="mt-2 text-sm text-slate-300">
                Are you sure you want to log out of your LinkFile workspace?
              </p>
              <div className="mt-6 flex justify-end gap-2.5">
                <button
                  type="button"
                  disabled={loggingOut}
                  onClick={() => setLogoutModalOpen(false)}
                  className="rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-slate-200 hover:bg-white/12"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  disabled={loggingOut}
                  onClick={handleConfirmLogout}
                  className="rounded-xl bg-violet-600 px-4 py-2 text-xs font-semibold text-white hover:bg-violet-500 disabled:opacity-50"
                >
                  {loggingOut ? 'Logging out...' : 'Yes, Logout'}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* PERMANENT DELETE CONFIRMATION MODAL (TYPE "DELETE") */}
      <AnimatePresence>
        {deleteModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => !deletingAccount && setDeleteModalOpen(false)}
              className="fixed inset-0 bg-black/80 backdrop-blur-xs"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              className="relative z-10 w-full max-w-md rounded-3xl border border-rose-500/40 bg-[#140E16] p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-rose-200">
                  Permanently Delete Account
                </h3>
                <button
                  type="button"
                  disabled={deletingAccount}
                  onClick={() => setDeleteModalOpen(false)}
                  className="rounded-lg p-1 text-slate-400 hover:bg-white/10 hover:text-white"
                >
                  <HiOutlineX className="h-5 w-5" />
                </button>
              </div>

              <p className="mt-2 text-xs leading-relaxed text-slate-300">
                To confirm permanent deletion, type{' '}
                <span className="rounded bg-rose-500/20 px-1.5 py-0.5 font-mono font-bold text-rose-200">
                  DELETE
                </span>{' '}
                below.
              </p>

              <input
                type="text"
                value={deleteInput}
                onChange={(e) => setDeleteInput(e.target.value)}
                placeholder="Type DELETE to confirm"
                className="mt-4 w-full rounded-xl border border-rose-500/40 bg-black/40 px-3.5 py-2.5 text-sm font-mono text-white placeholder:text-slate-500 focus:border-rose-400 focus:outline-none"
              />

              {deleteError && (
                <p className="mt-2 text-xs font-medium text-rose-300">{deleteError}</p>
              )}

              <div className="mt-6 flex justify-end gap-2.5">
                <button
                  type="button"
                  disabled={deletingAccount}
                  onClick={() => setDeleteModalOpen(false)}
                  className="rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-slate-200 hover:bg-white/12"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  disabled={deleteInput !== 'DELETE' || deletingAccount}
                  onClick={handlePermanentDelete}
                  className="rounded-xl bg-rose-600 px-4 py-2 text-xs font-bold text-white transition hover:bg-rose-500 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  {deletingAccount ? 'Deleting...' : 'Delete Forever'}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
