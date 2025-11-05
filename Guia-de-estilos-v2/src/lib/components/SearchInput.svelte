<script lang="ts">
  import type { HTMLInputAttributes } from 'svelte/elements';
  
  interface Props extends HTMLInputAttributes {
    value?: string;
    placeholder?: string;
  }
  
  let {
    value = $bindable(''),
    placeholder = 'Buscar módulos...',
    class: className = '',
    ...restProps
  }: Props = $props();
</script>

<div class="relative">
  <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
    <svg class="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
    </svg>
  </div>
  <input
    bind:value
    type="text"
    {placeholder}
    class="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-2 focus:ring-red-500 focus:border-red-500 sm:text-sm transition-colors {className}"
    {...restProps}
  />
  {#if value}
    <div class="absolute inset-y-0 right-0 pr-3 flex items-center">
      <button
        type="button"
        class="text-gray-400 hover:text-gray-600 transition-colors cursor-pointer"
        onclick={() => value = ''}
        aria-label="Limpiar búsqueda"
      >
        <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>
  {/if}
</div>
