// app/api/user/route.ts
import { getServerSession } from "next-auth/next";
import { authOptions } from "../auth/[...nextauth]/route";
import { NextResponse } from 'next/server';

export async function GET() {
    const session = await getServerSession(authOptions);

    if (session) {
        return NextResponse.json({
            user: session.user,
            role: session.user.role
        });
    } else {
        return NextResponse.json({ message: "Not authenticated" }, { status: 401 });
    }
}