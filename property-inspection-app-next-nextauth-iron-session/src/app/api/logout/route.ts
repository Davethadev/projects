import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { sessionOptions } from '../../../../lib/session';

export async function GET() {
    cookies().delete(sessionOptions.cookieName);
    return NextResponse.json({ success: true });
}