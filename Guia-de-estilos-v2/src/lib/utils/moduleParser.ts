export interface EmailModule {
  id: string;
  filename: string;
  name: string;
  category: string;
  subcategory: string;
  subsubcategory: string;
  content: string;
  path: string;
}

export interface ModuleCategories {
  [key: string]: {
    count: number;
    subcategories: {
      [key: string]: {
        count: number;
        subsubcategories: {
          [key: string]: number;
        }
      };
    };
  };
}

/**
 * Parsea el nombre del archivo para extraer categoría, subcategoría y nombre
 * Formato: categoria1-categoria2-nombre-descripcion.html
 */
export function parseModuleName(filename: string): {
  category: string;
  subcategory: string;
  subsubcategory: string;
  name: string;
} {
  // Remover extensión
  const nameWithoutExt = filename.replace(/\.(html|htm)$/i, '');
  
  // Dividir por guiones
  const parts = nameWithoutExt.split('-');
  
  if (parts.length < 3) {
    return {
      category: 'otros',
      subcategory: 'general',
      subsubcategory: 'default',
      name: nameWithoutExt
    };
  }
  
  const category = parts[0].toLowerCase();
  const subcategory = parts[1].toLowerCase();
  const subsubcategory = (parts[2] || 'default').toLowerCase();
  const name = parts.slice(3)
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
  
  return {
    category: capitalizeFirst(category),
    subcategory: capitalizeFirst(subcategory),
    subsubcategory: capitalizeFirst(subsubcategory),
    name
  };
}

/**
 * Capitaliza la primera letra de una cadena
 */
function capitalizeFirst(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

/**
 * Genera las categorías y subcategorías disponibles con contadores
 */
export function generateCategories(modules: EmailModule[]): ModuleCategories {
  const categories: ModuleCategories = {};
  
  modules.forEach(module => {
    const { category, subcategory, subsubcategory } = module;
    
    if (!categories[category]) {
      categories[category] = {
        count: 0,
        subcategories: {}
      };
    }
    
    categories[category].count++;

    if (!categories[category].subcategories[subcategory]) {
      categories[category].subcategories[subcategory] = {
        count: 0,
        subsubcategories: {}
      };
    }

    categories[category].subcategories[subcategory].count++;

    if (!categories[category].subcategories[subcategory].subsubcategories[subsubcategory]) {
      categories[category].subcategories[subcategory].subsubcategories[subsubcategory] = 0;
    }

    categories[category].subcategories[subcategory].subsubcategories[subsubcategory]++;
  });
  
  return categories;
}

/**
 * Filtra módulos por categoría y subcategoría
 */
export function filterModules(
  modules: EmailModule[],
  selectedCategory: string | null,
  selectedSubcategory: string | null,
  selectedSubsubcategory: string | null
): EmailModule[] {
  return modules.filter(module => {
    const categoryMatch = !selectedCategory || 
                         selectedCategory === 'todos' || 
                         module.category.toLowerCase() === selectedCategory.toLowerCase();
    
    const subcategoryMatch = !selectedSubcategory || 
                            selectedSubcategory === 'todos' || 
                            module.subcategory.toLowerCase() === selectedSubcategory.toLowerCase();

    const subsubcategoryMatch = !selectedSubsubcategory ||
                                selectedSubsubcategory === 'todos' ||
                                module.subsubcategory.toLowerCase() === selectedSubsubcategory.toLowerCase();
    
    return categoryMatch && subcategoryMatch && subsubcategoryMatch;
  });
}

/**
 * Busca módulos por texto
 */
export function searchModules(modules: EmailModule[], searchTerm: string): EmailModule[] {
  if (!searchTerm.trim()) return modules;
  
  const term = searchTerm.toLowerCase();
  
  return modules.filter(module => 
    module.name.toLowerCase().includes(term) ||
    module.category.toLowerCase().includes(term) ||
    module.subcategory.toLowerCase().includes(term) ||
    module.filename.toLowerCase().includes(term)
  );
}
