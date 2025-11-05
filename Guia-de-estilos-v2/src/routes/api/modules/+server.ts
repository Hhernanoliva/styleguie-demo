import { json } from '@sveltejs/kit';
import { readdir, readFile } from 'fs/promises';
import { join } from 'path';
import type { RequestHandler } from './$types';
import { parseModuleName } from '$lib/utils/moduleParser.js';

const MODULES_DIR = 'src/lib/email-modules';

export const GET: RequestHandler = async () => {
  try {
    console.log('📂 Intentando leer directorio:', MODULES_DIR);
    
    // Leer archivos del directorio de módulos
    const files = await readdir(MODULES_DIR);
    console.log('📄 Archivos encontrados:', files);
    
    // Filtrar solo archivos HTML/HTM
    const htmlFiles = files.filter(file => 
      file.toLowerCase().endsWith('.html') || 
      file.toLowerCase().endsWith('.htm')
    );
    console.log('🌐 Archivos HTML/HTM:', htmlFiles);
    
    // Procesar cada archivo
    const modules = await Promise.all(
      htmlFiles.map(async (filename) => {
        try {
          const filePath = join(MODULES_DIR, filename);
          console.log('📖 Leyendo archivo:', filePath);
          
          const content = await readFile(filePath, 'utf-8');
          const { category, subcategory, subsubcategory, name } = parseModuleName(filename);
          
          const module = {
            id: filename.replace(/\.(html|htm)$/i, ''),
            filename,
            name,
            category,
            subcategory,
            subsubcategory,
            content: content.trim(),
            path: `/${MODULES_DIR}/${filename}`
          };
          
          console.log('✅ Módulo procesado:', { name, category, subcategory, subsubcategory });
          return module;
        } catch (error) {
          console.error(`❌ Error reading file ${filename}:`, error);
          return null;
        }
      })
    );
    
    // Filtrar archivos que no se pudieron leer
    const validModules = modules.filter(module => module !== null);
    
    console.log(`🎯 Módulos válidos encontrados: ${validModules.length}`);
    return json(validModules);
  } catch (error) {
    console.error('❌ Error reading modules directory:', error);
    return json({ error: 'Failed to load modules', details: error.message }, { status: 500 });
  }
};
