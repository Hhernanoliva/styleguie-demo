<script lang="ts">
	import '../app.css';
	import favicon from '$lib/assets/favicon.svg';

	let { children } = $props();

	// Tema: auto por sistema, con toggle opcional via clase .dark en <html>
	let prefersDark = $state(false);
	$effect(() => {
		if (typeof window !== 'undefined') {
			const m = window.matchMedia('(prefers-color-scheme: dark)');
			prefersDark = m.matches;
		}
	});

const toggleTheme = () => {
  if (typeof document !== 'undefined') {
    const html = document.documentElement;
    html.classList.toggle('dark');
    const isDark = html.classList.contains('dark');
    try { localStorage.setItem('theme', isDark ? 'dark' : 'light'); } catch {}
  }
};

$effect(() => {
  if (typeof document !== 'undefined') {
    let saved: string | null = null;
    try { saved = localStorage.getItem('theme'); } catch {}
    if (saved === 'dark' || (!saved && prefersDark)) {
      document.documentElement.classList.add('dark');
    }
  }
});
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<meta name="viewport" content="width=device-width, initial-scale=1" />
	<meta name="description" content="Sistema de gestión y visualización de módulos HTML para emails - ICBC" />
	
	<!-- Preconnect para optimización -->
	<link rel="preconnect" href="https://fonts.googleapis.com" />
	<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous" />
	
	<!-- Google Fonts - Inter -->
	<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
</svelte:head>

<div class="min-h-screen" data-theme-root>
  {@render children?.()}
</div>
