import { Suspense } from 'react';
import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { DashboardClient } from '@/components/dashboard/DashboardClient';
import type { Profile, ProfileLink } from '@/types/database';
import type { PlanTier } from '@/lib/plans';

async function DashboardContent() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect('/login');
  }

  // 1. Fetch profile & subscription in parallel
  const [{ data: profile }, { data: subscription }] = await Promise.all([
    supabase
      .from('profiles')
      .select('*')
      .eq('id', user.id)
      .maybeSingle<Profile>(),
    supabase
      .from('subscriptions')
      .select('plan, status')
      .eq('user_id', user.id)
      .maybeSingle<{ plan: string; status: string }>(),
  ]);

  // 2. Safely determine current plan (defaults to 'free')
  const currentPlan: PlanTier =
    subscription?.status === 'active' &&
    (subscription.plan === 'pro' || subscription.plan === 'dfy')
      ? subscription.plan
      : 'free';

  // 3. Fetch links if profile exists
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

  // 4. Pass plan prop to DashboardClient
  return (
    <DashboardClient
     userId={user.id}
     userEmail={user.email}
     plan={currentPlan} // 'free' | 'pro' | 'dfy'
     initialProfile={profile ?? null}
     initialLinks={links}
    />
  );
}

export default function DashboardPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-violet-50/60 text-sm font-medium text-violet-700">
          Loading workspace...
        </div>
      }
    >
      <DashboardContent />
    </Suspense>
  );
}
