import type { RequestHandler } from './$types';
import { env } from '$env/dynamic/private';

export const POST: RequestHandler = async ({ request, cookies }) => {
  const { username, password } = await request.json();
  const user = env.BASIC_AUTH_USER;
  const pass = env.BASIC_AUTH_PASS;

  if (!user || !pass) {
    return new Response('Auth disabled', { status: 200 });
  }

  if (username === user && password === pass) {
    // Cookie liviana para el hook (no almacena credenciales)
    cookies.set('auth', '1', {
      httpOnly: true,
      sameSite: 'lax',
      path: '/',
      maxAge: 60 * 60 * 12 // 12h
    });
    return new Response('OK');
  }

  return new Response('Unauthorized', { status: 401 });
};


