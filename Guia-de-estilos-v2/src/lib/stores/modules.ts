import { writable, derived } from 'svelte/store';
import type { EmailModule, ModuleCategories } from '../utils/moduleParser.js';
import { filterModules, generateCategories, searchModules } from '../utils/moduleParser.js';

// Store principal con todos los módulos
export const allModules = writable<EmailModule[]>([]);

// Filtros activos
export const selectedCategory = writable<string | null>(null);
export const selectedSubcategory = writable<string | null>(null);
export const selectedSubsubcategory = writable<string | null>(null);
export const searchTerm = writable<string>('');

// Módulos filtrados (derived store)
export const filteredModules = derived(
  [allModules, selectedCategory, selectedSubcategory, selectedSubsubcategory, searchTerm],
  ([$allModules, $selectedCategory, $selectedSubcategory, $selectedSubsubcategory, $searchTerm]) => {
    const normalizedSubsub = $selectedSubsubcategory && $selectedSubsubcategory.toLowerCase() !== 'undefined'
      ? $selectedSubsubcategory
      : null;

    let filtered = filterModules(
      $allModules,
      $selectedCategory,
      $selectedSubcategory,
      normalizedSubsub
    );
    filtered = searchModules(filtered, $searchTerm);
    return filtered;
  }
);

// Categorías disponibles con contadores
export const categories = derived(
  allModules,
  ($allModules) => generateCategories($allModules)
);

// Loading state
export const isLoading = writable<boolean>(true);

// Módulo seleccionado para vista previa
export const selectedModule = writable<EmailModule | null>(null);

// Funciones helper
export function resetFilters() {
  selectedCategory.set(null);
  selectedSubcategory.set(null);
  selectedSubsubcategory.set(null);
  searchTerm.set('');
}

export function setCategory(category: string | null) {
  selectedCategory.set(category);
  // Reset subcategory when changing category
  selectedSubcategory.set(null);
  selectedSubsubcategory.set(null);
}

export function setSubcategory(subcategory: string | null) {
  selectedSubcategory.set(subcategory);
}

export function setSubsubcategory(subsubcategory: string | null) {
  selectedSubsubcategory.set(subsubcategory);
}

export function setSearchTerm(term: string) {
  searchTerm.set(term);
}
