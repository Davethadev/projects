import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { getIronSession } from 'iron-session';
import { sessionOptions, SessionData } from '../../../../lib/session';

export async function GET(req: Request) {
    const res = NextResponse.next();
    const session = await getIronSession<SessionData>(cookies(), sessionOptions);

    if (session.user) {
        return NextResponse.json({ user: session.user });
    } else {
        return NextResponse.json({ user: null }, { status: 401 });
    }
}