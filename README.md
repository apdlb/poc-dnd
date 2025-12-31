# Portfolio Header - Drag & Drop Interactive

Un header interactivo para tu portfolio que usa drag & drop. Arrastra elementos a una cesta de compra y descubre un ticket con tu información de perfil.

## 🚀 Demo

Los usuarios pueden arrastrar 3 elementos (cámara de video, peluche, cámara de fotos) a una cesta de la compra vista desde arriba. Los elementos quedan dispersos de forma natural en la cesta. Una vez todos los elementos estén en la cesta, aparece un "ticket de compra" con la información del perfil.

## 🛠️ Tecnologías

- **React 19** + **TypeScript**
- **Vite 7** - Build tool
- **@dnd-kit** - Librería de drag & drop
- **Tailwind CSS 4** - Estilos

## 📦 Instalación

```bash
npm install
npm run dev
```

## 🎨 Personalización

Edita el archivo `src/App.tsx` para personalizar:

### Información del perfil

```typescript
const PROFILE: ProfileInfo = {
  name: 'Tu Nombre',
  title: 'Desarrollador & Creativo',
  email: 'tu@email.com',
  website: 'tuportfolio.com',
  tagline: 'Transformando ideas en experiencias digitales',
};
```

### Items arrastrables

```typescript
const ITEMS: DraggableItemType[] = [
  {
    id: 'video-camera',
    name: 'Cámara',
    emoji: '🎥',
    price: '∞€',
    description: 'Producción audiovisual',
  },
  // ... más items
];
```

## 🌐 Despliegue en Vercel

1. Sube el proyecto a GitHub
2. Conecta el repositorio en [Vercel](https://vercel.com)
3. Vercel detectará automáticamente que es un proyecto Vite
4. ¡Listo! Tu app estará desplegada

## 📱 Integración con WordPress (iframe)

Una vez desplegado en Vercel, puedes incrustar el header en tu portfolio de WordPress usando un iframe:

```html
<iframe 
  src="https://tu-proyecto.vercel.app" 
  width="100%" 
  height="600" 
  frameborder="0"
  style="border: none; overflow: hidden;"
></iframe>
```

### Shortcode personalizado

Si prefieres un shortcode en WordPress, añade esto a tu `functions.php`:

```php
function portfolio_header_shortcode() {
    return '<iframe 
        src="https://tu-proyecto.vercel.app" 
        width="100%" 
        height="600" 
        frameborder="0"
        style="border: none; overflow: hidden;">
    </iframe>';
}
add_shortcode('portfolio_header', 'portfolio_header_shortcode');
```

Y úsalo así: `[portfolio_header]`

## 📝 Licencia

MIT
