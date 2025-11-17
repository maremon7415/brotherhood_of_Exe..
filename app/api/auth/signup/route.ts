import { NextRequest, NextResponse } from 'next/server';

// Mock authentication - replace with real backend in production
export async function POST(request: NextRequest) {
  try {
    const { email, password, username, gamerTag } = await request.json();

    if (!email || !password || !username || !gamerTag) {
      return NextResponse.json(
        { error: 'All fields required' },
        { status: 400 }
      );
    }

    // Mock user object - replace with database operation
    const user = {
      id: Math.random().toString(36).substr(2, 9),
      email,
      username,
      role: 'member' as const,
      gamerTag,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    // In production: create JWT token
    const response = NextResponse.json(user);
    response.cookies.set('auth-token', 'mock-token', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
    });

    return response;
  } catch (error) {
    return NextResponse.json(
      { error: 'Signup failed' },
      { status: 500 }
    );
  }
}
