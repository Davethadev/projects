import { SessionOptions } from 'iron-session';

export const sessionOptions: SessionOptions = {
    password: process.env.SECRET_COOKIE_PASSWORD as string,
    cookieName: '_auth',
    cookieOptions: {
        secure: process.env.NODE_ENV === 'production',
    },
};

export interface SessionData {
    user: {
        id: number;
        email: string;
        name: string;
        role: number;
        accessToken: string;
    } | null;
}

declare module 'iron-session' {
    interface IronSessionData {
        user?: SessionData['user'];
    }
}