import type { Handle } from '@sveltejs/kit';
import { env } from '$env/dynamic/private';

// Basic Auth para proteger la app en producción (o cuando se configuren las env vars)
// Configura en Vercel las variables:
// - BASIC_AUTH_USER
// - BASIC_AUTH_PASS

export const handle: Handle = async ({ event, resolve }) => {
	const user = env.BASIC_AUTH_USER;
	const pass = env.BASIC_AUTH_PASS;

	// Si no hay credenciales configuradas, no aplicar auth
	if (!user || !pass) {
		return resolve(event);
	}

	// Permitir assets internos del runtime sin auth (ej.: favicon, assets de SvelteKit)
	const url = new URL(event.request.url);
	const pathname = url.pathname;
	const allowlistPrefixes = [
		'/_app/',
		'/_svelte_/',
		'/favicon',
		'/robots.txt'
	];
    if (allowlistPrefixes.some((p) => pathname.startsWith(p))) {
		return resolve(event);
	}

    // Permitir rutas de login/API de auth
    if (pathname === '/logout') {
        event.cookies.delete('auth', { path: '/' });
        return Response.redirect(new URL('/login', event.url), 303);
    }
    if (pathname.startsWith('/login') || pathname.startsWith('/auth')) {
        return resolve(event);
    }

    // Fallback cookie basada en formulario (por si el navegador no muestra prompt Basic)
    const authCookie = event.cookies.get('auth');
    if (authCookie === '1') {
        return resolve(event);
    }

	const auth = event.request.headers.get('authorization') ?? '';
    if (!auth.startsWith('Basic ')) {
        // Redirigir al login amigable; el navegador podría no mostrar prompt en SPA
        return Response.redirect(new URL('/login', event.url), 303);
    }

    try {
        const base64 = auth.split(' ')[1] ?? '';
        const decoded = atob(base64);
        const [u, p] = decoded.split(':');
        if (u !== user || p !== pass) {
            return Response.redirect(new URL('/login', event.url), 303);
        }
	} catch {
		return new Response('Unauthorized', {
			status: 401,
			headers: { 'WWW-Authenticate': 'Basic realm="Restricted"' }
		});
	}

	return resolve(event);
};


