'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  FaInstagram,
  FaWhatsapp,
  FaYoutube,
  FaGithub,
  FaGlobe,
  FaLinkedin,
  FaTwitter,
} from 'react-icons/fa';
import {
  HiOutlineSparkles,
  HiOutlineChartBar,
  HiBadgeCheck,
  HiArrowRight,
  HiLockClosed,
} from 'react-icons/hi';
import type { Profile, ProfileLink } from '@/types/database';
import type { PlanTier } from '@/lib/plans';
import { pickAutoAvatarFromLinks } from '@/lib/avatar';

type ProfileViewProps = {
  profile: Profile;
  links: ProfileLink[];
  plan?: PlanTier;
};

function getPlatformIcon(url: string, title: string) {
  const text = `${url} ${title}`.toLowerCase();
  if (text.includes('instagram')) return FaInstagram;
  if (text.includes('whatsapp') || text.includes('wa.me')) return FaWhatsapp;
  if (text.includes('youtube') || text.includes('youtu.be')) return FaYoutube;
  if (text.includes('github')) return FaGithub;
  if (text.includes('linkedin')) return FaLinkedin;
  if (text.includes('twitter') || text.includes('x.com')) return FaTwitter;
  return FaGlobe;
}

export function ProfileView({ profile, links, plan = 'free' }: ProfileViewProps) {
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

  const isPro = plan === 'pro' || plan === 'dfy';
  const totalClicks = links.reduce(
    (sum, l) => sum + Number((l as ProfileLink & { click_count?: number }).click_count ?? 0),
    0
  );

  const whatsappLink = links.find((l) =>
    `${l.url} ${l.title}`.toLowerCase().includes('whatsapp') || l.url.includes('wa.me')
  );

  const handleLinkClick = (linkId: string) => {
    const payload = JSON.stringify({ linkId, profileId: profile.id });
    if (typeof navigator !== 'undefined' && navigator.sendBeacon) {
      navigator.sendBeacon(
        '/api/click',
        new Blob([payload], { type: 'application/json' })
      );
      return;
    }
    fetch('/api/click', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: payload,
      keepalive: true,
    }).catch(() => {});
  };

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#0B0B14] px-4 py-6 text-white sm:py-10">
      {/* Ambient Violet Glow */}
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute -left-24 top-0 h-96 w-96 rounded-full bg-violet-600/25 blur-[120px]" />
        <div className="absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-indigo-600/20 blur-[120px]" />
      </div>

      <div className="mx-auto max-w-5xl space-y-5">
        {/* Top Floating Glass Nav */}
        <header className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/4 px-4 py-3 backdrop-blur-xl">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-violet-600 text-white shadow-sm">
              <HiOutlineSparkles className="h-4 w-4" />
            </span>
            <span className="text-sm font-bold tracking-tight">LinkFile</span>
          </Link>

          <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/4 px-3 py-1 text-xs text-slate-300">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            <span>@{profile.username}</span>
          </div>

          <Link
            href="/login"
            className="rounded-xl bg-violet-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-violet-500"
          >
            Create Free Page
          </Link>
        </header>

        {/* Main Bento Grid */}
        <div className="grid gap-5 lg:grid-cols-12">
          {/* Left Column: Profile Hero + Links */}
          <div className="space-y-5 lg:col-span-8">
            {/* Profile Bento Card */}
            <motion.section
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="flex flex-col items-center gap-6 rounded-3xl border border-white/10 bg-white/4 p-6 backdrop-blur-xl sm:flex-row sm:items-start"
            >
              <div className="shrink-0">
                {activeAvatarSrc ? (
                  <img
                    src={activeAvatarSrc}
                    alt={displayName}
                    onError={() =>
                      setCandidateIndex((prev) =>
                        prev + 1 < candidates.length ? prev + 1 : candidates.length
                      )
                    }
                    className="h-28 w-28 rounded-full border-4 border-violet-500/80 object-cover shadow-[0_0_30px_rgba(139,92,246,0.35)]"
                  />
                ) : (
                  <div className="flex h-28 w-28 items-center justify-center rounded-full border-4 border-violet-500/80 bg-linear-to-tr from-violet-600 to-indigo-500 text-2xl font-bold text-white shadow-[0_0_30px_rgba(139,92,246,0.35)]">
                    {initials}
                  </div>
                )}
              </div>

              <div className="flex-1 text-center sm:text-left">
                <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-start">
                  <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                    {displayName}
                  </h1>
                  {isPro && (
                    <HiBadgeCheck
                      className="h-6 w-6 text-violet-400"
                      title="Verified Pro Profile"
                    />
                  )}
                </div>

                <p className="mt-1 text-sm font-medium text-violet-300">
                  @{profile.username}
                </p>

                {profile.bio && (
                  <p className="mt-3 max-w-lg text-sm leading-relaxed text-slate-300">
                    {profile.bio}
                  </p>
                )}

                {whatsappLink && (
                  <a
                    href={whatsappLink.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => handleLinkClick(whatsappLink.id)}
                    className="mt-5 inline-flex items-center justify-center gap-2 rounded-2xl bg-violet-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-600/25 transition hover:bg-violet-500"
                  >
                    <FaWhatsapp className="h-4 w-4" />
                    <span>Connect on WhatsApp</span>
                  </a>
                )}
              </div>
            </motion.section>

            {/* Social & Portfolio Links Bento Card */}
            <motion.section
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.08 }}
              className="space-y-3 rounded-3xl border border-white/10 bg-white/4 p-5 backdrop-blur-xl"
            >
              {links.length === 0 ? (
                <p className="py-10 text-center text-sm text-slate-400">
                  No links published yet.
                </p>
              ) : (
                links.map((link) => {
                  const Icon = getPlatformIcon(link.url, link.title);
                  const clicks = Number(
                    (link as ProfileLink & { click_count?: number }).click_count ?? 0
                  );

                  return (
                    <motion.a
                      key={link.id}
                      whileHover={{ y: -2, scale: 1.01 }}
                      whileTap={{ scale: 0.99 }}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => handleLinkClick(link.id)}
                      className="group flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/4 px-4 py-3.5 transition hover:border-violet-500/60 hover:bg-white/8"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-600/20 text-violet-300 transition group-hover:bg-violet-600 group-hover:text-white">
                          <Icon className="h-5 w-5" />
                        </span>
                        <span className="truncate text-sm font-semibold text-white">
                          {link.title}
                        </span>
                      </div>

                      <div className="flex shrink-0 items-center gap-2.5">
                        {isPro && (
                          <span className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] font-medium text-violet-300">
                            {clicks} clicks
                          </span>
                        )}
                        <HiArrowRight className="h-4 w-4 text-slate-400 transition group-hover:text-violet-300" />
                      </div>
                    </motion.a>
                  );
                })
              )}
            </motion.section>
          </div>

          {/* Right Column: Analytics & CTA Bento Widgets */}
          <div className="space-y-5 lg:col-span-4">
            {/* Analytics Card */}
            <motion.aside
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.12 }}
              className="rounded-3xl border border-white/10 bg-white/4 p-6 backdrop-blur-xl"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="rounded-md bg-violet-600 px-2 py-0.5 text-[10px] font-bold uppercase text-white">
                    Pro
                  </span>
                  <h2 className="text-sm font-bold text-white">Analytics</h2>
                </div>
                <HiOutlineChartBar className="h-5 w-5 text-violet-400" />
              </div>

              {isPro ? (
                <div className="mt-5 space-y-5">
                  <div>
                    <p className="text-xs text-slate-400">Total Link Clicks</p>
                    <p className="mt-1 text-4xl font-extrabold text-white">
                      {totalClicks.toLocaleString()}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-400">Active Links</p>
                    <p className="mt-1 text-2xl font-bold text-violet-300">
                      {links.length}
                    </p>
                  </div>
                  {/* Simple Decorative Spark Bar */}
                  <div className="flex h-16 items-end gap-1.5 pt-2">
                    {[35, 55, 42, 70, 62, 88, 100].map((h, i) => (
                      <div
                        key={i}
                        style={{ height: `${h}%` }}
                        className="flex-1 rounded-t-md bg-linear-to-t from-violet-600/40 to-violet-400"
                      />
                    ))}
                  </div>
                </div>
              ) : (
                <div className="mt-5 rounded-2xl border border-white/10 bg-white/3 p-4 text-center">
                  <HiLockClosed className="mx-auto h-6 w-6 text-violet-400" />
                  <p className="mt-2 text-xs font-semibold text-white">
                    Pro Analytics Locked
                  </p>
                  <p className="mt-1 text-[11px] text-slate-400">
                    Upgrade to Pro to unlock real-time click tracking.
                  </p>
                </div>
              )}
            </motion.aside>

            {/* Quick CTA Card */}
            <div className="rounded-3xl border border-violet-500/30 bg-linear-to-br from-violet-600/20 to-indigo-600/10 p-6 backdrop-blur-xl">
              <h3 className="text-sm font-bold text-white">Build yours in 60s</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                Create a single-page Bento portfolio for your brand or personal profile.
              </p>
              <Link
                href="/login"
                className="mt-4 block w-full rounded-xl bg-violet-600 py-2.5 text-center text-xs font-semibold text-white transition hover:bg-violet-500"
              >
                Create Free Page
              </Link>
            </div>
          </div>
        </div>

        {/* Footer Badge (Only for Free Users) */}
        {!isPro && (
          <footer className="pt-4 text-center">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/4 px-4 py-1.5 text-xs font-medium text-slate-300 backdrop-blur-md transition hover:border-violet-400/50 hover:text-white"
            >
              <HiOutlineSparkles className="h-3.5 w-3.5 text-violet-400" />
              <span>Made with LinkFile • Create Your Bento Page</span>
            </Link>
          </footer>
        )}
      </div>
    </div>
  );
}
