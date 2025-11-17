import { NextRequest, NextResponse } from 'next/server';

// Mock auth check - replace with real JWT verification
export async function GET(request: NextRequest) {
  try {
    const token = request.cookies.get('auth-token');

    if (!token) {
      return NextResponse.json(
        { error: 'Not authenticated' },
        { status: 401 }
      );
    }

    // Mock user - replace with token verification and database lookup
    const user = {
      id: '1',
      email: 'user@example.com',
      username: 'user',
      role: 'member' as const,
      gamerTag: 'Player_123',
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    return NextResponse.json(user);
  } catch (error) {
    return NextResponse.json(
      { error: 'Auth check failed' },
      { status: 500 }
    );
  }
}
