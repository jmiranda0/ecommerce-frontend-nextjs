# E-commerce Modern Frontend

Interfaz de usuario moderna y reactiva para una tienda en línea, construida con **Next.js 16** y **TypeScript**. Este proyecto consume una API Laravel externa y gestiona el estado de la aplicación en el lado del cliente.

## 🛠️ Stack Tecnológico

- **Framework:** Next.js 16
- **Lenguaje:** TypeScript
- **Estilos:** Tailwind CSS
- **Estado Global:** Zustand (con persistencia en LocalStorage)
- **HTTP Client:** Fetch API nativa

## ✅ Funcionalidades Implementadas

### Experiencia de Compra
- **Catálogo Dinámico:** Grid de productos con animaciones y datos en tiempo real desde la API.
- **Buscador:** Filtrado de productos mediante parámetros de URL.
- **Carrito de Compras:** Lógica completa en el cliente (Añadir, Eliminar, Calcular Totales) persistente al recargar la página.
- **Checkout:** Formulario de envío integrado con la API de pedidos del backend.

### Gestión de Usuario
- **Autenticación:** Login y Registro conectados a Laravel Sanctum.
- **Protección de Rutas:** Middleware/Hooks para proteger páginas como Checkout o Dashboard.
- **Dashboard de Cliente:** Vista de historial de pedidos y estado actual de cada compra.
- **Gestión de Perfil:** Interfaz para actualizar datos personales y contraseña.

### UI/UX
- **Diseño Responsivo:** Adaptado a móviles y escritorio.
- **Feedback Visual:** Alertas de éxito/error al interactuar con el carrito o formularios.
- **Tipado Estricto:** Uso de Interfaces TypeScript para evitar errores de datos.

## 🚀 Instalación Local

1. **Clonar el repositorio:**
   ```bash
   git clone https://github.com/jmiranda0/ecommerce-frontend-nextjs.git
   ```

2. **Instalar dependencias:**
   ```bash
   npm install
   ```

3. **Configurar entorno:**
   Crea un archivo `.env.local` en la raíz:
   ```env
   NEXT_PUBLIC_API_URL=http://127.0.0.1:8000/api
   ```

4. **Ejecutar servidor de desarrollo:**
   ```bash
   npm run dev
   ```
   Abre http://localhost:3000 en tu navegador.

## 🗺️ Roadmap (Próximos Pasos)

- [ ] UI para aplicar Cupones.
- [ ] Sección de Productos Favoritos (Wishlist).
- [ ] Mejoras de SEO (Metadata dinámica).
- [ ] Skeletons de carga (Loading States).
- [ ] Integración visual de Pagos con Tarjeta.

---
*Desarrollado por Jahzeel Miranda Pérez*
