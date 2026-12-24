import { api } from "@/util/admin-data.json";
import { NextRequest, NextResponse } from 'next/server';
import { adminCredentials, sessionLifetime, signSession } from '@/lib/adminAuth';

export async function POST(request: NextRequest) {
  try {
    const { username, password } = await request.json();

    if (!username || !password) {
      return NextResponse.json(
        { error: api.required },
        { status: 400 }
      );
    }

    const credentials = adminCredentials();
    if (!credentials) {
      return NextResponse.json({ error: api.unconfigured }, { status: 503 });
    }
    if (username === credentials.username && password === credentials.password) {
      const token = signSession(credentials, Date.now() + sessionLifetime * 1000);

      const response = NextResponse.json(
        { success: true, message: api.login },
        { status: 200 }
      );

      response.cookies.set('adminSession', token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict',
        maxAge: sessionLifetime,
      });

      return response;
    }

    return NextResponse.json(
      { error: api.invalid },
      { status: 401 }
    );
  } catch {
    return NextResponse.json(
      { error: api.failed },
      { status: 500 }
    );
  }
}

export async function DELETE() {
  // Logout endpoint
  const response = NextResponse.json(
    { success: true, message: api.logout },
    { status: 200 }
  );

  response.cookies.set('adminSession', '', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    maxAge: 0, // Expire immediately
  });

  return response;
}
