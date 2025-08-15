import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { sessionOptions } from '../../../../lib/session';
import { sealData } from 'iron-session';
import axios from '../../../../api/axios';

export async function POST(req: Request) {
    const { email, password } = await req.json();

    try {
        const response = await axios.post('/login', { email, password });
        const user = response.data.data.user;
        const accessToken = response.data.data.token;

        const session = {
            user: {
                id: user.id,
                email: user.email,
                name: user.name,
                role: user.role,
                accessToken,
            },
        };

        const seal = await sealData(session, sessionOptions);
        cookies().set(sessionOptions.cookieName, seal, sessionOptions.cookieOptions);

        return NextResponse.json({ success: true, user: session.user });
    } catch (error) {
        return NextResponse.json({ success: false, error: 'Invalid credentials' }, { status: 401 });
    }
}