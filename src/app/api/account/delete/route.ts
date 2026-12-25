import { NextRequest, NextResponse } from 'next/server';
import { createClient as createServerSupabase } from '@/lib/supabase/server';
import { createClient as createAdminSupabase } from '@supabase/supabase-js';

export async function POST(req: NextRequest) {
  try {
    const { confirmText } = await req.json();
    if (confirmText !== 'DELETE') {
      return NextResponse.json(
        { error: 'Please type DELETE to confirm.' },
        { status: 400 }
      );
    }

    const supabase = await createServerSupabase();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

    if (!url || !serviceKey) {
      return NextResponse.json(
        { error: 'Server delete configuration missing.' },
        { status: 500 }
      );
    }

    const admin = createAdminSupabase(url, serviceKey);

    // Best-effort cleanup of related rows before auth deletion
    await admin.from('link_clicks').delete().eq('profile_id', user.id);
    await admin.from('links').delete().eq('profile_id', user.id);
    await admin.from('profiles').delete().eq('id', user.id);
    await admin.from('subscriptions').delete().eq('user_id', user.id);

    const { error: deleteError } = await admin.auth.admin.deleteUser(user.id);
    if (deleteError) {
      return NextResponse.json({ error: deleteError.message }, { status: 500 });
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: 'Failed to delete account.' }, { status: 500 });
  }
}
