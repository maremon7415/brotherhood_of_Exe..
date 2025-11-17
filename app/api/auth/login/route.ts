import { NextRequest, NextResponse } from 'next/server';

// Mock authentication - replace with real backend in production
export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json();

    if (!email || !password) {
      return NextResponse.json(
        { error: 'Email and password required' },
        { status: 400 }
      );
    }

    // Mock user object - replace with database query
    const user = {
      id: '1',
      email,
      username: email.split('@')[0],
      role: 'member' as const,
      gamerTag: 'Player_' + Math.random().toString(36).substr(2, 9),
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
      { error: 'Authentication failed' },
      { status: 500 }
    );
  }
}
