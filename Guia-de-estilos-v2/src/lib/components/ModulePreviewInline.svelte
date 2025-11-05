<script lang="ts">
  import { onMount } from 'svelte';
  import type { EmailModule } from '../utils/moduleParser.js';
  
  interface Props {
    module: EmailModule;
  }
  
  let { module }: Props = $props();
  let previewFrame = $state<HTMLIFrameElement>();
  let isLoading = $state(true);
  let isExpanded = $state(false);
  let previewMode = $state<'desktop' | 'mobile'>('desktop');
  const frameWidth = $derived(() => (previewMode === 'mobile' ? 375 : 800));
  
  // Cargar CSS de shell una sola vez
  let shellCSS = $state('');
  
  // Cargar shell CSS al montar
  onMount(async () => {
    try {
      const response = await fetch('/api/shell-css');
      if (response.ok) {
        shellCSS = await response.text();
      }
    } catch (error) {
      console.error('Error loading shell CSS:', error);
    }
  });

  // Generar HTML completo para la vista previa
  const generatePreviewHTML = (module: EmailModule) => {
    return `
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Vista Previa - ${module.name}</title>
    <style>
        ${shellCSS}
    </style>
    <style>
        /* Contenedor que replica el canvas típico de email (máximo 600px) */
        body {
            margin: 0;
            padding: 10px;
            background-color: #f9fafb;
            font-family: Arial, sans-serif;
        }
        .email-container {
            max-width: 600px; /* <= 600px es mobile, 601px+ es desktop */
            margin: 0 auto;
            background-color: #ffffff;
            box-shadow: 0 1px 3px rgba(0,0,0,0.1);
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        .module-wrapper {
            width: 100%;
        }
    </style>
</head>
<body>
    <div class="email-container">
        <table class="module-wrapper" cellspacing="0" cellpadding="0" border="0">
            <tbody>
                ${module.content}
            </tbody>
        </table>
    </div>
</body>
</html>`;
  };
  
  // Actualizar el contenido del iframe cuando cambia el módulo o se carga el CSS
  $effect(() => {
    if (module && previewFrame && shellCSS) {
      isLoading = true;
      const htmlContent = generatePreviewHTML(module);
      
      // Escribir el contenido en el iframe
      const doc = previewFrame.contentDocument || previewFrame.contentWindow?.document;
      if (doc) {
        doc.open();
        doc.write(htmlContent);
        doc.close();
        
        // Esperar a que cargue
        previewFrame.onload = () => {
          isLoading = false;
        };
      }
    }
  });
  
  // Copiar contenido al portapapeles
  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(module.content);
      // TODO: Mostrar toast de éxito
      console.log('Contenido copiado al portapapeles');
    } catch (err) {
      console.error('Error al copiar:', err);
    }
  };
  
  const toggleExpanded = () => {
    isExpanded = !isExpanded;
  };
</script>

<div class="bg-white border border-gray-200 rounded-lg overflow-hidden">
  <!-- Header del módulo -->
  <div class="px-6 py-4 border-b border-gray-200 bg-gray-50">
    <div class="flex items-center justify-between">
      <div class="flex-1">
        <div class="flex items-center space-x-3">
          <h3 class="text-lg font-semibold text-gray-900">
            {module.name}
          </h3>
          <div class="flex items-center space-x-2">
            <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
              {module.category}
            </span>
            <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
              {module.subcategory}
            </span>
            {#if module.subsubcategory}
              <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                {module.subsubcategory}
              </span>
            {/if}
          </div>
        </div>
        <p class="mt-1 text-sm text-gray-600">
          {module.filename}
        </p>
      </div>
      
      <!-- Acciones -->
      <div class="flex items-center space-x-2">
        <div class="hidden sm:flex items-center rounded-md border border-gray-300 overflow-hidden">
          <button
            class="px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer {previewMode === 'desktop' ? 'bg-gray-100 text-gray-900' : 'bg-white text-gray-600 hover:bg-gray-50'}"
            onclick={() => (previewMode = 'desktop')}
            aria-pressed={previewMode === 'desktop'}
          >
            Desktop
          </button>
          <button
            class="px-3 py-1.5 text-xs font-medium transition-colors border-l border-gray-300 cursor-pointer {previewMode === 'mobile' ? 'bg-gray-100 text-gray-900' : 'bg-white text-gray-600 hover:bg-gray-50'}"
            onclick={() => (previewMode = 'mobile')}
            aria-pressed={previewMode === 'mobile'}
          >
            Mobile
          </button>
        </div>
        <button
          onclick={copyToClipboard}
          class="inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-colors cursor-pointer"
        >
          <svg class="mr-2 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
          </svg>
          Copiar HTML
        </button>
        
        <button
          onclick={toggleExpanded}
          class="inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-colors cursor-pointer"
        >
          <svg class="mr-2 h-4 w-4 transition-transform {isExpanded ? 'rotate-180' : ''}" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
          </svg>
          {isExpanded ? 'Contraer' : 'Ver código'}
        </button>
      </div>
    </div>
  </div>
  
  <!-- Vista previa -->
  <div class="relative">
    {#if isLoading}
      <div class="flex items-center justify-center py-12 bg-gray-50">
        <div class="flex items-center space-x-2 text-gray-500">
          <svg class="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          <span class="text-sm">Cargando vista previa...</span>
        </div>
      </div>
    {/if}
    
    <div class="p-4 bg-gray-50 flex items-center justify-center min-h-[600px]">
      <div class="rounded bg-white shadow-sm border border-gray-200 flex items-center justify-center" style={`width:${frameWidth()}px; height: 560px;`}>
        <iframe
          bind:this={previewFrame}
          class="w-full h-full border-0 rounded"
          title="Vista previa del módulo {module.name} ({previewMode})"
          class:hidden={isLoading}
        ></iframe>
      </div>
    </div>
  </div>
  
  <!-- Código fuente (expandible) -->
  {#if isExpanded}
    <div class="border-t border-gray-200">
      <div class="px-6 py-3 bg-gray-50 border-b border-gray-200">
        <h4 class="text-sm font-medium text-gray-900">Código HTML</h4>
      </div>
      <div class="p-4 bg-gray-900 overflow-auto max-h-96">
        <pre class="text-sm text-gray-100 font-mono leading-relaxed"><code>{module.content}</code></pre>
      </div>
    </div>
  {/if}
</div>
