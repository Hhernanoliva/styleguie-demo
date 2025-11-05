import type { RequestHandler } from './$types';

export const GET: RequestHandler = async ({ cookies, url }) => {
  cookies.delete('auth', { path: '/' });
  return Response.redirect(new URL('/login', url), 303);
};


