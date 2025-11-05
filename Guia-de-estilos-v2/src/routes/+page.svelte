<script lang="ts">
  import { onMount } from 'svelte';
  import { fade, slide } from 'svelte/transition';
  import { quintOut } from 'svelte/easing';
  
  // Stores
  import { 
    allModules, 
    filteredModules, 
    categories, 
    selectedCategory, 
    selectedSubcategory, 
    isLoading,
    setCategory,
    setSubcategory,
    resetFilters,
    selectedSubsubcategory,
    setSubsubcategory
  } from '$lib/stores/modules.js';
  
  // Componentes
  import DocumentationSidebar from '$lib/components/DocumentationSidebar.svelte';
  import ModulePreviewInline from '$lib/components/ModulePreviewInline.svelte';
  import SearchInput from '$lib/components/SearchInput.svelte';
  
  let searchTerm = $state('');
  
  // Cargar módulos al montar el componente
  onMount(async () => {
    try {
      console.log('🔄 Iniciando carga de módulos...');
      const response = await fetch('/api/modules');
      console.log('📡 Response status:', response.status);
      
      if (response.ok) {
        const modules = await response.json();
        console.log('📦 Módulos cargados:', modules.length);
        console.log('📋 Módulos:', modules);
        allModules.set(modules);
      } else {
        console.error('❌ Error loading modules:', response.statusText);
        const errorText = await response.text();
        console.error('❌ Error details:', errorText);
      }
    } catch (error) {
      console.error('❌ Error loading modules:', error);
    } finally {
      isLoading.set(false);
      console.log('✅ Carga de módulos completada');
    }
  });
  
  // Manejar selección de categoría desde sidebar
  const handleCategorySelect = (category: string | null, subcategory: string | null = null, subsubcategory: string | null = null) => {
    setCategory(category);
    setSubcategory(subcategory);
    setSubsubcategory(subsubcategory);
  };
  
  // Filtrar módulos por búsqueda local
  const searchFilteredModules = $derived(() => {
    console.log('🔍 Filtrando módulos. Total disponibles:', $filteredModules.length);
    console.log('🔍 Término de búsqueda:', searchTerm);
    
    if (!searchTerm.trim()) {
      console.log('🔍 Sin término de búsqueda, devolviendo todos:', $filteredModules.length);
      return $filteredModules;
    }
    
    const term = searchTerm.toLowerCase();
    const filtered = $filteredModules.filter(module => 
      module.name.toLowerCase().includes(term) ||
      module.category.toLowerCase().includes(term) ||
      module.subcategory.toLowerCase().includes(term) ||
      module.filename.toLowerCase().includes(term)
    );
    
    console.log('🔍 Módulos filtrados:', filtered.length);
    return filtered;
  });
  
  // Título dinámico basado en filtros
  const pageTitle = $derived(() => {
    if ($selectedCategory && $selectedSubcategory && $selectedSubsubcategory) {
      return `${$selectedCategory} - ${$selectedSubcategory} - ${$selectedSubsubcategory}`;
    } else if ($selectedCategory && $selectedSubcategory) {
      return `${$selectedCategory} - ${$selectedSubcategory}`;
    } else if ($selectedCategory) {
      return $selectedCategory;
    } else {
      return 'Todos los módulos';
    }
  });
  
  // Descripción dinámica
  const pageDescription = $derived(() => {
    if ($selectedCategory && $selectedSubcategory) {
      return `Módulos de ${$selectedCategory.toLowerCase()} tipo ${$selectedSubcategory.toLowerCase()}.`;
    } else if ($selectedCategory) {
      return `Todos los módulos de ${$selectedCategory.toLowerCase()}.`;
    } else {
      return `Catálogo completo de módulos HTML para emails.`;
    }
  });
</script>

<svelte:head>
  <title>{pageTitle()} - Guía de Módulos Email ICBC</title>
  <meta name="description" content={pageDescription()} />
</svelte:head>

<div class="min-h-screen bg-gray-50 flex">
  <!-- Sidebar de navegación -->
  {#if !$isLoading}
    <DocumentationSidebar 
      categories={$categories}
      onCategorySelect={handleCategorySelect}
    />
  {:else}
    <!-- Skeleton del sidebar -->
    <aside class="w-80 bg-white border-r border-gray-200 h-screen">
      <div class="p-6 border-b border-gray-200 animate-pulse">
        <div class="flex items-center space-x-3">
          <div class="w-8 h-8 bg-gray-200 rounded"></div>
          <div class="space-y-2">
            <div class="h-4 bg-gray-200 rounded w-24"></div>
            <div class="h-3 bg-gray-200 rounded w-20"></div>
          </div>
        </div>
      </div>
      <div class="p-4 space-y-3">
        {#each Array(6) as _}
          <div class="h-8 bg-gray-200 rounded animate-pulse"></div>
        {/each}
      </div>
    </aside>
  {/if}
  
  <!-- Contenido principal -->
  <div class="flex-1 flex flex-col">
    <!-- Header del contenido -->
    <header class="bg-white border-b border-gray-200 sticky top-0 z-30 min-h-[80px] w-full">
      <div class="max-w-7xl mx-auto px-6 py-4 w-full">
        <!-- Línea principal del header -->
        <div class="flex items-center justify-between w-full">
          <!-- Filtros y buscador -->
          <div class="flex items-center justify-between space-x-4 w-full">
            <!-- Filtros activos -->
            {#if $selectedCategory || $selectedSubcategory || $selectedSubsubcategory}
              <div class="flex items-center space-x-2">
                <span class="text-sm text-gray-500 font-medium">Filtros:</span>
                
                {#if $selectedCategory}
                  <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                    {$selectedCategory}
                    <button
                      onclick={() => setCategory(null)}
                      class="ml-1.5 inline-flex items-center justify-center w-4 h-4 rounded-full hover:bg-red-200 transition-colors cursor-pointer"
                      aria-label="Quitar filtro de categoría"
                    >
                      <svg class="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </span>
                {/if}
                
                {#if $selectedSubcategory}
                  <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                    {$selectedSubcategory}
                    <button
                      onclick={() => setSubcategory(null)}
                      class="ml-1.5 inline-flex items-center justify-center w-4 h-4 rounded-full hover:bg-blue-200 transition-colors cursor-pointer"
                      aria-label="Quitar filtro de subcategoría"
                    >
                      <svg class="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </span>
                {/if}

                {#if $selectedSubsubcategory}
                  <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                    {$selectedSubsubcategory}
                    <button
                      onclick={() => setSubsubcategory(null)}
                      class="ml-1.5 inline-flex items-center justify-center w-4 h-4 rounded-full hover:bg-purple-200 transition-colors cursor-pointer"
                      aria-label="Quitar filtro de sub-subcategoría"
                    >
                      <svg class="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </span>
                {/if}
              </div>
            {/if}
            <div class="flex-1"></div>
            <!-- Buscador -->
            <div class="w-80">
              <SearchInput
                bind:value={searchTerm}
                placeholder="Buscar módulos..."
              />
            </div>
          </div>
        </div>

      </div>
    </header>
    
    <!-- Contenido de módulos -->
    <main class="flex-1 overflow-auto">
      <div class="max-w-7xl mx-auto px-6 py-8">
      {#if $isLoading}
        <!-- Loading state -->
        <div class="space-y-8">
          {#each Array(3) as _}
            <div class="bg-white border border-gray-200 rounded-lg overflow-hidden animate-pulse">
              <div class="px-6 py-4 border-b border-gray-200 bg-gray-50">
                <div class="flex items-center justify-between" >
                  <div class="flex-1">
                    <div class="h-6 bg-gray-200 rounded w-48 mb-2"></div>
                    <div class="h-4 bg-gray-200 rounded w-64"></div>
                  </div>
                  <div class="flex space-x-2">
                    <div class="h-8 bg-gray-200 rounded w-24"></div>
                    <div class="h-8 bg-gray-200 rounded w-20"></div>
                  </div>
                </div>
              </div>
              <div class="p-4 bg-gray-50">
                <div class="h-96 bg-gray-200 rounded"></div>
              </div>
            </div>
          {/each}
        </div>
      {:else if searchFilteredModules().length === 0}
        <!-- Empty state -->
        <div class="text-center py-16" in:fade={{ duration: 300 }}>
          <div class="mx-auto w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-6">
            <svg class="w-12 h-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <h3 class="text-lg font-medium text-gray-900 mb-2">No se encontraron módulos</h3>
          <p class="text-gray-600 mb-6">
            {#if searchTerm}
              No hay módulos que coincidan con "{searchTerm}" en la categoría seleccionada.
            {:else if $selectedCategory || $selectedSubcategory}
              No hay módulos disponibles en esta categoría.
            {:else}
              No hay módulos disponibles en el sistema.
            {/if}
          </p>
          <button
            onclick={() => { resetFilters(); searchTerm = ''; }}
            class="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-colors cursor-pointer"
          >
            Ver todos los módulos
          </button>
        </div>
      {:else}
        <!-- Lista de módulos con previsualización -->
        <div class="space-y-8" in:slide={{ duration: 400, easing: quintOut }}>
          {#each searchFilteredModules() as module (module.id)}
            <div in:fade={{ duration: 200, delay: Math.random() * 100 }}>
              <ModulePreviewInline {module} />
            </div>
          {/each}
        </div>
        
      {/if}
      </div>
    </main>
  </div>
</div>


