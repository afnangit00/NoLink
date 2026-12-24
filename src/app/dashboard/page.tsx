import { Suspense } from 'react';
import { connection } from 'next/server';
import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { DashboardClient } from '@/components/dashboard/DashboardClient';
import type { Profile, ProfileLink } from '@/types/database';

async function DashboardContent() {
  await connection();
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect('/login');
  }

  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .single<Profile>();

  let links: ProfileLink[] = [];
  if (profile) {
    const { data: userLinks } = await supabase
      .from('links')
      .select('*')
      .eq('profile_id', profile.id)
      .order('position', { ascending: true })
      .returns<ProfileLink[]>();

    links = userLinks ?? [];
  }

  return (
    <DashboardClient
      userId={user.id}
      userEmail={user.email}
      initialProfile={profile ?? null}
      initialLinks={links}
    />
  );
}

export default function DashboardPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#f5f5f3] flex items-center justify-center">
          <div className="w-8 h-8 rounded-full border-2 border-neutral-300 border-t-neutral-900 animate-spin" />
        </div>
      }
    >
      <DashboardContent />
    </Suspense>
  );
}