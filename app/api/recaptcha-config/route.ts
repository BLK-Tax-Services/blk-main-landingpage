import { NextResponse } from "next/server";

// The site key is public by design (it ships to every browser); only the
// secret key must stay server-side. Read at request time so a key change
// needs a restart, not a rebuild.
export const dynamic = "force-dynamic";

export function GET() {
  return NextResponse.json(
    { siteKey: process.env.RECAPTCHA_SITE_KEY || "" },
    { headers: { "Cache-Control": "public, max-age=300" } },
  );
}
