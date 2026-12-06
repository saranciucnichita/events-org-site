import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function proxy(request: NextRequest) {
  console.log('--- PROXY RUNNING ON:', request.nextUrl.pathname);

  const token = request.cookies.get('auth_token')?.value;
  console.log('--- TOKEN FOUND:', Boolean(token));

  if (token) {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/login', '/register'],
};