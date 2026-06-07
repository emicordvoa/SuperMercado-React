# SuperMarket MVP

SuperMarket MVP es una aplicación de supermercado desarrollada con React, Vite, JavaScript y Material UI. Permite administrar productos, categorías, punto de venta, ventas e inventario con persistencia en localStorage.

## Funcionalidades

- Dashboard con indicadores clave.
- Gestión de productos con búsqueda, filtros, creación, edición y eliminación.
- Gestión de categorías con validación de uso.
- Punto de venta con carrito, cálculo de IVA y registro de ventas.
- Historial de ventas con detalles.
- Inventario con ajustes manuales y movimientos.
- Configuración de modo claro/oscuro y porcentaje de IVA.
- Persistencia local en `localStorage`.

## Tecnologías

- React
- Vite
- JavaScript / JSX
- Material UI
- React Router

## Requisitos previos

- Node.js 20+.
- npm 9+.

## Instalación

```bash
npm install
```

## Scripts disponibles

- `npm run dev` - Inicia el servidor de desarrollo.
- `npm run build` - Genera la versión de producción.
- `npm run preview` - Previsualiza el build de producción.
- `npm run lint` - Ejecuta ESLint.
- `npm run format` - Formatea el código con Prettier.
- `npm run format:check` - Verifica el formato sin modificar archivos.

## Estructura del proyecto

- `src/app` - Enrutamiento de la aplicación.
- `src/providers` - Estado global con Context y reducer.
- `src/components` - Componentes reutilizables.
- `src/pages` - Páginas de la aplicación.
- `src/data` - Datos iniciales de ejemplo.
- `src/hooks` - Hooks personalizados.
- `src/theme` - Configuración de tema Material UI.
- `src/utils` - Utilidades de moneda, fechas, ids y cálculos.
- `src/types` - Modelos y JSDoc del dominio.

## Datos iniciales

Se cargan categorías y productos de ejemplo para un supermercado pequeño, incluyendo stock bajo en algunos artículos.

## Notas sobre localStorage

El estado de productos, categorías, ventas, movimientos, configuración y modo de tema se almacena localmente en el navegador.

## Limitaciones del MVP

- Sin backend ni autenticación.
- No emite facturas reales.
- No integra pasarelas de pago.
- No exporta PDF/Excel.
- No lee códigos de barras.

## Próximos pasos recomendados

- Agregar backend.
- Agregar autenticación y roles.
- Añadir reportes avanzados.
- Exportar facturas a PDF/Excel.
- Integrar lectura de códigos de barras.
- Añadir pruebas unitarias y E2E.
