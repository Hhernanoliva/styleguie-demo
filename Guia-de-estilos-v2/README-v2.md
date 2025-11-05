# Guía de Módulos Email - SvelteKit

Sistema de gestión y visualización de módulos HTML para emails, construido con SvelteKit, Tailwind CSS y principios de Material Design.

## 📋 Tabla de Contenidos

- [Características](#características)
- [Tecnologías](#tecnologías)
- [Estructura del Proyecto](#estructura-del-proyecto)
- [Instalación](#instalación)
- [Uso](#uso)
- [Convención de Nombres](#convención-de-nombres)
- [Sistema de Filtros](#sistema-de-filtros)
- [Componentes Material Design](#componentes-material-design)
- [Shell CSS](#shell-css)
- [Desarrollo](#desarrollo)

## ✨ Características

- **Auto-descubrimiento de módulos**: Detecta automáticamente archivos `.html` y `.htm`
- **Doble categorización**: Sistema de filtros con categoría principal y subcategoría
- **Vista previa aislada**: Los módulos se renderizan con su propio CSS sin afectar la aplicación
- **Material Design**: Componentes y UX siguiendo las directrices de Google Material Design
- **UX Motion**: Transiciones y animaciones nativas de SvelteKit
- **Responsive**: Interfaz adaptable a diferentes tamaños de pantalla

## 🛠 Tecnologías

- **[SvelteKit](https://kit.svelte.dev/)** - Framework web moderno
- **[Tailwind CSS](https://tailwindcss.com/)** - Framework CSS utility-first
- **[Material Design](https://m3.material.io/)** - Sistema de diseño de Google
- **[Vite](https://vitejs.dev/)** - Build tool y dev server
- **TypeScript** - Tipado estático

## 📁 Estructura del Proyecto

```
Guia-de-estilos/
├── src/
│   ├── lib/
│   │   └── email-modules/          # Módulos HTML/HTM
│   │       ├── header-social-banda-cg-empresas.html
│   │       ├── footer-legal-icbc-empresas.htm
│   │       └── cta-promocion-tarjetas-credito.html
│   ├── routes/
│   │   ├── +layout.svelte          # Layout principal
│   │   ├── +page.svelte            # Página de inicio
│   │   └── email-modules/
│   │       └── +page.svelte        # Vista principal de módulos
│   ├── app.css                     # Estilos globales
│   └── app.html                    # Template HTML base
├── static/
│   └── email-modules/
│       └── shell.css               # CSS específico para módulos
├── package.json
├── svelte.config.js
├── tailwind.config.js
└── vite.config.ts
```

## 🚀 Instalación

1. **Clonar el repositorio**
```bash
git clone [url-del-repo]
cd Guia-de-estilos
```

2. **Instalar dependencias**
```bash
npm install
```

3. **Ejecutar en desarrollo**
```bash
npm run dev
```

4. **Abrir en el navegador**
```
http://localhost:5173
```

## 📖 Uso

### Agregar Módulos

1. Coloca tus archivos HTML o HTM en `src/lib/email-modules/`
2. Sigue la convención de nombres (ver siguiente sección)
3. Los módulos aparecerán automáticamente en la interfaz

### Visualizar Módulos

1. Ve a `/email-modules` en tu navegador
2. Usa los filtros de categoría para encontrar módulos específicos
3. Haz clic en un módulo para ver su vista previa
4. La vista previa incluye automáticamente el `shell.css`

## 📝 Convención de Nombres

Los archivos deben seguir esta estructura:

```
categoria1-categoria2-nombre-descripcion.html
```

### Ejemplos:

- `header-social-banda-cg-empresas.html`
  - **Categoría Principal**: Header
  - **Subcategoría**: Social
  - **Nombre**: "Banda Cg Empresas"

- `footer-legal-icbc-empresas.htm`
  - **Categoría Principal**: Footer
  - **Subcategoría**: Legal
  - **Nombre**: "Icbc Empresas"

- `cta-promocion-tarjetas-credito.html`
  - **Categoría Principal**: Cta
  - **Subcategoría**: Promocion
  - **Nombre**: "Tarjetas Credito"

## 🔍 Sistema de Filtros

### Categorías Principales
Ejemplos comunes:
- `header` - Cabeceras de email
- `footer` - Pies de página
- `cta` - Llamadas a la acción
- `banner` - Banners promocionales
- `content` - Contenido principal

### Subcategorías
Ejemplos comunes:
- `social` - Redes sociales
- `legal` - Información legal
- `promocion` - Promociones
- `navegacion` - Menús de navegación
- `contacto` - Información de contacto

### Funcionamiento

- **Filtro independiente**: Cada categoría se puede filtrar por separado
- **Filtro combinado**: Los módulos mostrados deben coincidir con ambos filtros
- **Contadores dinámicos**: Muestra la cantidad de módulos en cada categoría
- **"Todos"**: Opción para mostrar todos los módulos de una categoría

## 🎨 Componentes Material Design

### Principios Aplicados

1. **Jerarquía Visual**
   - Uso de elevación (sombras) para crear profundidad
   - Tipografía escalada según importancia
   - Espaciado consistente basado en grid de 8dp

2. **Colores y Contraste**
   - Paleta de colores accesible (contraste AA)
   - Estados visuales claros (hover, focus, active, disabled)
   - Uso coherente de colores primarios y secundarios

3. **Interactividad**
   - Feedback visual inmediato en interacciones
   - Estados de loading y transiciones suaves
   - Ripple effects en botones (implementado con CSS)

### Componentes Personalizados

#### Botones
```svelte
<!-- Botón primario -->
<button class="px-4 py-2 bg-primary-500 text-white rounded-md shadow-md hover:shadow-lg transition-all duration-200 hover:bg-primary-600 focus:ring-2 focus:ring-primary-300">
  Texto del botón
</button>

<!-- Botón secundario -->
<button class="px-4 py-2 border border-primary-500 text-primary-500 rounded-md hover:bg-primary-50 transition-colors duration-200">
  Texto del botón
</button>
```

#### Cards
```svelte
<div class="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden">
  <div class="p-6">
    <!-- Contenido -->
  </div>
</div>
```

#### Filtros
```svelte
<button class="px-3 py-1 rounded-full text-sm transition-all duration-200 
  {selected ? 'bg-primary-500 text-white shadow-md' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}">
  Filtro
</button>
```

## 🎭 UX Motion (Animaciones)

### Transiciones Nativas de SvelteKit

```svelte
<script>
  import { fade, slide, scale } from 'svelte/transition';
  import { quintOut } from 'svelte/easing';
</script>

<!-- Fade in/out -->
{#if visible}
  <div transition:fade={{ duration: 300 }}>
    Contenido
  </div>
{/if}

<!-- Slide -->
{#if expanded}
  <div transition:slide={{ duration: 400, easing: quintOut }}>
    Contenido expandible
  </div>
{/if}

<!-- Scale -->
{#if selected}
  <div transition:scale={{ duration: 200, start: 0.95 }}>
    Elemento seleccionado
  </div>
{/if}
```

### Principios de Motion Design

1. **Duración**: 200-400ms para micro-interacciones
2. **Easing**: Curvas naturales (`quintOut`, `cubicOut`)
3. **Propósito**: Cada animación debe tener un propósito funcional
4. **Consistencia**: Mismas duraciones y easings en elementos similares

## 🎨 Shell CSS

El archivo `static/email-modules/shell.css` contiene estilos específicos para la renderización de módulos de email:

### Características

- **Reset de estilos** para compatibilidad con clientes de email
- **Estilos para Outlook** con conditional comments
- **Media queries** para responsive design
- **Clases utilitarias** específicas para emails

### Estructura

```css
/* Reset de estilos base */
body, table, td, a {
  -webkit-text-size-adjust: 100%;
  -ms-text-size-adjust: 100%;
}

/* Estilos para Outlook */
table, td {
  mso-table-lspace: 0pt;
  mso-table-rspace: 0pt;
}

/* Media queries responsive */
@media screen and (max-width: 600px) {
  .mobile-hide {
    display: none !important;
  }
  
  .img-max {
    width: 100% !important;
    max-width: 100% !important;
  }
}
```

### Aplicación Automática

- Se aplica automáticamente a la vista previa de módulos
- **Aislado**: No afecta los estilos de la aplicación principal
- **Compatible**: Funciona con todos los clientes de email principales

## 🛠 Desarrollo

### Comandos Disponibles

```bash
# Desarrollo
npm run dev

# Build para producción
npm run build

# Vista previa del build
npm run preview

# Linting
npm run lint

# Formateo de código
npm run format

# Type checking
npm run check
```

### Protegiendo el proyecto con Basic Auth (SvelteKit)

Para evitar accesos no autorizados en producción (Vercel):

1. Crea variables de entorno en Vercel:
   - `BASIC_AUTH_USER` = tu usuario
   - `BASIC_AUTH_PASS` = tu contraseña
2. Opcional en local: crea un archivo `.env.local` con:
   ```env
   BASIC_AUTH_USER=usuario
   BASIC_AUTH_PASS=contraseña
   ```
3. La protección se implementa en `src/hooks.server.ts`. Si las variables no están definidas, no se exigirá auth (útil para desarrollo).

### Agregar Nuevos Componentes

1. **Crear componente en `src/lib/components/`**
```svelte
<!-- Button.svelte -->
<script lang="ts">
  export let variant: 'primary' | 'secondary' = 'primary';
  export let size: 'sm' | 'md' | 'lg' = 'md';
  export let disabled = false;
</script>

<button 
  class="btn btn-{variant} btn-{size}" 
  {disabled}
  on:click
>
  <slot />
</button>

<style lang="postcss">
  @import "tailwindcss";
  
  .btn {
    @apply px-4 py-2 rounded-md font-medium transition-all duration-200 focus:ring-2 focus:ring-offset-2;
  }
  
  .btn-primary {
    @apply bg-blue-500 text-white hover:bg-blue-600 focus:ring-blue-300;
  }
  
  .btn-secondary {
    @apply border border-gray-300 text-gray-700 hover:bg-gray-50 focus:ring-gray-300;
  }
  
  .btn-sm {
    @apply px-3 py-1 text-sm;
  }
  
  .btn-lg {
    @apply px-6 py-3 text-lg;
  }
</style>
```

2. **Exportar en `src/lib/index.ts`**
```typescript
export { default as Button } from './components/Button.svelte';
```

3. **Usar en páginas**
```svelte
<script>
  import { Button } from '$lib';
</script>

<Button variant="primary" size="lg" on:click={handleClick}>
  Mi Botón
</Button>
```

### Personalizar Tema

Edita las variables CSS en `src/app.css`:

```css
:root {
  /* Colores primarios */
  --color-primary: #2563eb;
  --color-primary-hover: #1d4ed8;
  
  /* Colores secundarios */
  --color-secondary: #64748b;
  --color-secondary-hover: #475569;
  
  /* Espaciado */
  --spacing-xs: 0.25rem;
  --spacing-sm: 0.5rem;
  --spacing-md: 1rem;
  --spacing-lg: 1.5rem;
  --spacing-xl: 3rem;
  
  /* Tipografía */
  --font-sans: 'Inter', system-ui, sans-serif;
  --font-mono: 'JetBrains Mono', monospace;
  
  /* Sombras */
  --shadow-sm: 0 1px 2px 0 rgb(0 0 0 / 0.05);
  --shadow-md: 0 4px 6px -1px rgb(0 0 0 / 0.1);
  --shadow-lg: 0 10px 15px -3px rgb(0 0 0 / 0.1);
}
```

### Buenas Prácticas

1. **Componentes**
   - Un componente por archivo
   - Props tipados con TypeScript
   - Documentación con JSDoc
   - Eventos personalizados bien definidos

2. **Estilos**
   - Usar clases de Tailwind cuando sea posible
   - Variables CSS para valores reutilizables
   - Mobile-first responsive design
   - Accesibilidad (contraste, focus states)

3. **Performance**
   - Lazy loading para componentes pesados
   - Optimización de imágenes
   - Code splitting automático de SvelteKit
   - Preload de rutas críticas

## 📚 Recursos

- [SvelteKit Documentation](https://kit.svelte.dev/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Material Design Guidelines](https://m3.material.io/)
- [Svelte Transitions](https://svelte.dev/docs/svelte-transition)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

## 🤝 Contribución

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/nueva-funcionalidad`)
3. Commit tus cambios (`git commit -am 'Agregar nueva funcionalidad'`)
4. Push a la rama (`git push origin feature/nueva-funcionalidad`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.