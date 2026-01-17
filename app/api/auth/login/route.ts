import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { cookies } from 'next/headers';

export async function POST(request: Request) {
    try {
        const { username, password } = await request.json();

        // Find user
        const user = await db.userSettings.findUnique({
            where: { username }
        });

        // Simple Plaintext Password Check (Prototype Only)
        // In production, use bcrypt/argon2
        if (!user || user.password !== password) {
            return NextResponse.json(
                { error: "Invalid credentials" },
                { status: 401 }
            );
        }

        // Set persistent session cookie (httpOnly)
        // Lasts 30 days
        const oneMonth = 30 * 24 * 60 * 60 * 1000;
        (await cookies()).set('auth_session', user.id, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax',
            path: '/',
            expires: Date.now() + oneMonth
        });

        return NextResponse.json({
            message: "Login successful",
            user: {
                name: user.name,
                username: user.username,
                role: user.role
            }
        });

    } catch (error) {
        console.error("Login error:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
