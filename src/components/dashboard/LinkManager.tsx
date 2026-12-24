'use client';

import { useState, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FiPlus as Plus,
  FiTrash2 as Trash2,
  FiArrowUp as ArrowUp,
  FiArrowDown as ArrowDown,
  FiLoader as CiLoader,
  FiLink as Link2,
} from 'react-icons/fi';
import { createClient } from '@/lib/supabase/client';
import { normalizeUrl } from '@/lib/validation';
import { getLinkIcon } from '@/lib/icons';
import type { ProfileLink } from '@/types/database';

type LinkManagerProps = {
  profileId: string | null;
  initialLinks: ProfileLink[];
};

const ICON_OPTIONS = [
  { label: 'Website', value: 'website' },
  { label: 'Instagram', value: 'instagram' },
  { label: 'YouTube', value: 'youtube' },
  { label: 'LinkedIn', value: 'linkedin' },
  { label: 'GitHub', value: 'github' },
  { label: 'WhatsApp', value: 'whatsapp' },
  { label: 'Email', value: 'email' },
];

export function LinkManager({ profileId, initialLinks }: LinkManagerProps) {
  const [links, setLinks] = useState<ProfileLink[]>(initialLinks);
  const [title, setTitle] = useState('');
  const [url, setUrl] = useState('');
  const [icon, setIcon] = useState('website');
  const [adding, setAdding] = useState(false);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleAddLink = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!profileId) {
      setErrorMsg('Please save your username & profile first.');
      return;
    }

    const cleanTitle = title.trim();
    const cleanUrl = normalizeUrl(url);

    if (!cleanTitle || !cleanUrl) {
      setErrorMsg('Please enter both a title and a valid URL.');
      return;
    }

    setAdding(true);
    const supabase = createClient();
    const nextPosition =
      links.length > 0 ? Math.max(...links.map((l) => l.position)) + 1 : 0;

    const { data, error } = await supabase
      .from('links')
      .insert({
        profile_id: profileId,
        title: cleanTitle,
        url: cleanUrl,
        icon,
        position: nextPosition,
        is_active: true,
      })
      .select('*')
      .single<ProfileLink>();

    setAdding(false);

    if (error) {
      setErrorMsg(error.message);
      return;
    }

    if (data) {
      setLinks((prev) => [...prev, data]);
      setTitle('');
      setUrl('');
    }
  };

  const handleToggleActive = async (link: ProfileLink) => {
    setBusyId(link.id);
    const supabase = createClient();
    const nextActive = !link.is_active;

    const { error } = await supabase
      .from('links')
      .update({ is_active: nextActive })
      .eq('id', link.id);

    setBusyId(null);

    if (!error) {
      setLinks((prev) =>
        prev.map((item) =>
          item.id === link.id ? { ...item, is_active: nextActive } : item
        )
      );
    }
  };

  const handleMove = async (index: number, direction: 'up' | 'down') => {
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= links.length) return;

    const updated = [...links];
    const currentItem = updated[index];
    const swapItem = updated[targetIndex];

    const tempPos = currentItem.position;
    currentItem.position = swapItem.position;
    swapItem.position = tempPos;

    updated[index] = swapItem;
    updated[targetIndex] = currentItem;

    setLinks(updated);
    setBusyId(currentItem.id);

    const supabase = createClient();
    await Promise.all([
      supabase
        .from('links')
        .update({ position: currentItem.position })
        .eq('id', currentItem.id),
      supabase
        .from('links')
        .update({ position: swapItem.position })
        .eq('id', swapItem.id),
    ]);

    setBusyId(null);
  };

  const handleDelete = async (id: string) => {
    setBusyId(id);
    const supabase = createClient();

    const { error } = await supabase.from('links').delete().eq('id', id);

    setBusyId(null);

    if (!error) {
      setLinks((prev) => prev.filter((item) => item.id !== id));
    }
  };

  return (
    <div className="rounded-3xl bg-white border border-black/8 p-6 shadow-xs space-y-6">
      <div>
        <h2 className="text-base font-semibold text-neutral-900">Your Links</h2>
        <p className="text-xs text-neutral-500 mt-0.5">
          Add, reorder, toggle visibility, or remove links on your profile.
        </p>
      </div>

      {/* Add Link Form */}
      <form onSubmit={handleAddLink} className="space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Link title (e.g. YouTube)"
            className="rounded-xl border border-neutral-200 bg-neutral-50/60 px-3.5 py-2.5 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-neutral-900 focus:bg-white focus:outline-none transition"
          />
          <input
            type="text"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="youtube.com/@username"
            className="rounded-xl border border-neutral-200 bg-neutral-50/60 px-3.5 py-2.5 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-neutral-900 focus:bg-white focus:outline-none transition"
          />
          <select
            value={icon}
            onChange={(e) => setIcon(e.target.value)}
            aria-label="Link icon"
            className="rounded-xl border border-neutral-200 bg-neutral-50/60 px-3 py-2.5 text-sm text-neutral-900 focus:border-neutral-900 focus:bg-white focus:outline-none transition"
          >
            {ICON_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        {errorMsg && (
          <p className="text-xs font-medium text-red-600">{errorMsg}</p>
        )}

        <motion.button
          type="submit"
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.98 }}
          disabled={adding }
          className="inline-flex items-center gap-2 rounded-full bg-neutral-900 text-white text-sm font-medium px-5 py-2.5 hover:bg-neutral-800 disabled:opacity-50 transition"
        >
          {adding ? (
            <CiLoader className="w-4 h-4 animate-spin" />
          ) : (
            <Plus className="w-4 h-4" />
          )}
          <span>Add Link</span>
        </motion.button>
      </form>

      {/* Links List */}
      <div className="space-y-2.5">
        {links.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-neutral-200 py-8 text-center text-sm text-neutral-400 flex flex-col items-center gap-2">
            <Link2 className="w-5 h-5" />
            <span>No links added yet.</span>
          </div>
        ) : (
          <AnimatePresence initial={false}>
            {links.map((link, index) => {
              const Icon = getLinkIcon(link.icon, link.title);
              const isBusy = busyId === link.id;

              return (
                <motion.div
                  key={link.id}
                  layout
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  className="flex items-center justify-between gap-3 rounded-2xl border border-neutral-200/80 bg-neutral-50/50 px-4 py-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="w-9 h-9 rounded-full bg-white border border-black/8 flex items-center justify-center text-neutral-800 shrink-0">
                      <Icon className="w-4 h-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-neutral-900 truncate">
                        {link.title}
                      </p>
                      <p className="text-xs text-neutral-500 truncate">
                        {link.url}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      disabled={index === 0 || isBusy}
                      onClick={() => handleMove(index, 'up')}
                      aria-label="Move link up"
                      className="p-2 rounded-lg text-neutral-600 hover:bg-neutral-200/60 disabled:opacity-30 transition"
                    >
                      <ArrowUp className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      disabled={index === links.length - 1 || isBusy}
                      onClick={() => handleMove(index, 'down')}
                      aria-label="Move link down"
                      className="p-2 rounded-lg text-neutral-600 hover:bg-neutral-200/60 disabled:opacity-30 transition"
                    >
                      <ArrowDown className="w-4 h-4" />
                    </button>

                    <button
                      type="button"
                      disabled={isBusy}
                      onClick={() => handleToggleActive(link)}
                      className={`ml-1 rounded-full px-3 py-1 text-xs font-medium transition ${
                        link.is_active
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-neutral-200 text-neutral-600'
                      }`}
                    >
                      {link.is_active ? 'Active' : 'Hidden'}
                    </button>

                    <button
                      type="button"
                      disabled={isBusy}
                      onClick={() => handleDelete(link.id)}
                      aria-label="Delete link"
                      className="p-2 rounded-lg text-red-600 hover:bg-red-50 disabled:opacity-40 transition"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        )}
      </div>
    </div>
  );
}