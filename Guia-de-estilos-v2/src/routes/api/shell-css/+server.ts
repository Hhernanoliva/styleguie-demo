import { json } from '@sveltejs/kit';
import { readFile } from 'fs/promises';
import type { RequestHandler } from './$types';

const SHELL_CSS_PATH = 'src/lib/email-modules/shell.css';

export const GET: RequestHandler = async () => {
  try {
    const shellCss = await readFile(SHELL_CSS_PATH, 'utf-8');
    
    return new Response(shellCss, {
      headers: {
        'Content-Type': 'text/css',
        'Cache-Control': 'public, max-age=3600'
      }
    });
  } catch (error) {
    console.error('Error reading shell.css:', error);
    return json({ error: 'Failed to load shell CSS' }, { status: 500 });
  }
};
