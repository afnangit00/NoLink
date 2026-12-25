import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

export async function POST(req: NextRequest) {
  try {
    const { linkId, profileId } = await req.json();
    if (!linkId || !profileId) {
      return NextResponse.json({ ok: false }, { status: 400 });
    }

    const supabase = await createClient();
    const referrer = req.headers.get('referer') || 'direct';
    const ua = req.headers.get('user-agent') || '';
    const deviceType = /mobile|android|iphone/i.test(ua) ? 'mobile' : 'desktop';

    await supabase.rpc('record_link_click', {
      p_link_id: linkId,
      p_profile_id: profileId,
      p_referrer: referrer,
      p_device_type: deviceType,
    });

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}
