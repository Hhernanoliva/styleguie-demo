<script lang="ts">
  import { goto } from '$app/navigation';
  import type { ModuleCategories } from '../utils/moduleParser.js';
  import { selectedCategory, selectedSubcategory, selectedSubsubcategory } from '../stores/modules.js';
  
  interface Props {
    categories: ModuleCategories;
    onCategorySelect: (category: string | null, subcategory?: string | null, subsubcategory?: string | null) => void;
  }
  
  let { categories, onCategorySelect }: Props = $props();
  
  // Expandir/colapsar categorías
  let expandedCategories = $state<Set<string>>(new Set(['Header', 'Footer', 'Cta']));
  
  const toggleCategory = (category: string) => {
    if (expandedCategories.has(category)) {
      expandedCategories.delete(category);
    } else {
      expandedCategories.add(category);
    }
    expandedCategories = new Set(expandedCategories);
  };
  
const selectCategory = (category: string | null, subcategory: string | null = null, subsubcategory: string | null = null) => {
  onCategorySelect(category, subcategory, subsubcategory);
};
  
  const getCategoryIcon = (category: string) => {
    const icons: { [key: string]: string } = {
      'Header': 'M4 6h16M4 12h16M4 18h16',
      'Footer': 'M19 14l-7 7m0 0l-7-7m7 7V3',
      'Cta': 'M13 10V3L4 14h7v7l9-11h-7z',
      'Banner': 'M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z',
      'Content': 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z'
    };
    return icons[category] || 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z';
  };

  // Tema oscuro: estado y toggle confiables
  let isDark = $state(false);
  $effect(() => {
    if (typeof document !== 'undefined') {
      try {
        const saved = localStorage.getItem('theme');
        isDark = saved ? saved === 'dark' : document.documentElement.classList.contains('dark');
      } catch {
        isDark = document.documentElement.classList.contains('dark');
      }
    }
  });

  function toggleTheme() {
    if (typeof document === 'undefined') return;
    const html = document.documentElement;
    html.classList.toggle('dark');
    isDark = html.classList.contains('dark');
    try { localStorage.setItem('theme', isDark ? 'dark' : 'light'); } catch {}
  }

  async function doLogout() {
    try {
      // Usar goto de SvelteKit para navegación programática
      // Esto asegura que SvelteKit maneje correctamente el routing
      await goto('/logout');
    } catch (error) {
      // Fallback: si goto falla, usar window.location como respaldo
      if (typeof window !== 'undefined') {
        window.location.href = '/logout';
      }
    }
  }
</script>

<aside class="w-80 bg-white border-r border-gray-200 h-screen overflow-y-auto sticky top-0 z-20">
  <!-- Header -->
  <div class="min-h-[80px] border-b border-gray-200 flex items-center justify-between px-6 ">
    <!-- Logo y título -->
    <div class="flex items-center space-x-3">
      <div class="w-10 h-10 bg-red-600 rounded-lg flex items-center justify-center shadow-sm">
        <svg class="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      </div>
      <div>
        <h1 class="text-lg font-semibold text-gray-900">Módulos Email</h1>
        <p class="text-sm text-gray-500">ICBC Argentina</p>
      </div>
    </div>
    
    <!-- Actions -->
    <div class="flex items-center gap-1">
      <!-- Toggle tema -->
      <button 
        onclick={toggleTheme} 
        class="p-2 rounded-lg hover:bg-gray-100 hover:shadow-sm transition-all duration-200 cursor-pointer group"
        title={isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
        aria-label={isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
      >
        <svg class="w-5 h-5 text-gray-600 group-hover:text-gray-800" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          {#if isDark}
            <!-- Sol (modo claro) -->
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
          {:else}
            <!-- Luna (modo oscuro) -->
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
          {/if}
        </svg>
      </button>
      
      <!-- Logout -->
      <button 
        onclick={doLogout} 
        class="p-2 rounded-lg hover:bg-gray-100 hover:shadow-sm transition-all duration-200 cursor-pointer group"
        title="Cerrar sesión"
        aria-label="Cerrar sesión"
      >
        <svg class="w-5 h-5 text-gray-600 group-hover:text-gray-800" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
        </svg>
      </button>
    </div>
  </div>
  
  
  <!-- Navigation -->
  <nav class="p-4">
    <!-- Inicio -->
    <div class="mb-6">
      
      <button
        onclick={() => selectCategory(null)}
        class="w-full flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-all duration-200 cursor-pointer {!$selectedCategory ? 'bg-red-50 text-red-700 shadow-sm' : 'text-gray-700 hover:bg-gray-100 hover:shadow-sm'}"
      >
        <svg class="mr-3 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2z" />
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 5a2 2 0 012-2h4a2 2 0 012 2v2H8V5z" />
        </svg>
        Todos los módulos
      </button>
    </div>
    
    <!-- Categorías -->
    <div class="space-y-1">
      <div class="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">
        Categorías
      </div>
      
      {#each Object.entries(categories) as [category, data]}
        <div>
          <!-- Categoría principal -->
          <button
            onclick={() => toggleCategory(category)}
            class="w-full flex items-center justify-between px-3 py-2 text-sm font-medium text-gray-700 rounded-lg hover:bg-gray-100 hover:shadow-sm transition-all duration-200 cursor-pointer"
          >
            <div class="flex items-center">
              <svg class="mr-3 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d={getCategoryIcon(category)} />
              </svg>
              {category}
            </div>
            <svg 
              class="h-4 w-4 transition-transform {expandedCategories.has(category) ? 'rotate-90' : ''}"
              fill="none" 
              viewBox="0 0 24 24" 
              stroke="currentColor"
            >
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
            </svg>
          </button>
          
          <!-- Subcategorías -->
  {#if expandedCategories.has(category)}
    <div class="ml-6 mt-1 space-y-1">
      {#each Object.entries(data.subcategories) as [subcategory, subdata]}
        <div>
          <button
            onclick={() => selectCategory(category, subcategory)}
            class="w-full flex items-center justify-between px-3 py-2 text-sm rounded-lg transition-all duration-200 cursor-pointer {$selectedCategory === category && $selectedSubcategory === subcategory && !$selectedSubsubcategory ? 'bg-red-50 text-red-700 shadow-sm' : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900 hover:shadow-sm'}"
          >
            <span class="capitalize">{subcategory}</span>
          </button>
          <!-- Sub-subcategorías -->
          <div class="ml-4 mt-1 space-y-1">
            {#each Object.entries(subdata.subsubcategories) as [subsubcategory, count]}
              <button
                onclick={() => selectCategory(category, subcategory, subsubcategory)}
                class="w-full flex items-center justify-between px-3 py-1.5 text-xs rounded-lg transition-all duration-200 cursor-pointer {$selectedCategory === category && $selectedSubcategory === subcategory && $selectedSubsubcategory === subsubcategory ? 'bg-red-50 text-red-700 shadow-sm' : 'text-gray-500 hover:bg-gray-100 hover:text-gray-700 hover:shadow-sm'}"
              >
                <span class="capitalize">{subsubcategory}</span>
              </button>
            {/each}
          </div>
        </div>
      {/each}
    </div>
  {/if}
        </div>
      {/each}
    </div>
    
    <!-- Información adicional -->
    <div class="mt-8 pt-6 border-t border-gray-200">
      <div class="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">
        Recursos
      </div>
      
      <div class="space-y-2">
        <button type="button" class="w-full flex items-center px-3 py-2 text-sm text-gray-600 hover:bg-gray-100 hover:text-gray-900 rounded-lg transition-all duration-200 cursor-pointer">
          <svg class="mr-3 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
          </svg>
          Guía de uso
        </button>
        
        <button type="button" class="w-full flex items-center px-3 py-2 text-sm text-gray-600 hover:bg-gray-100 hover:text-gray-900 rounded-lg transition-all duration-200 cursor-pointer">
          <svg class="mr-3 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          FAQ
        </button>
        
        <button type="button" class="w-full flex items-center px-3 py-2 text-sm text-gray-600 hover:bg-gray-100 hover:text-gray-900 rounded-lg transition-all duration-200 cursor-pointer">
          <svg class="mr-3 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
          </svg>
          Ejemplos de código
        </button>
      </div>
    </div>
  </nav>
</aside>
