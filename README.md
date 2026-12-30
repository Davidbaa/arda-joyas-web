<p align="center">
  <img src="docs/logo-arda-joyas.svg" alt="Arda Joyas" width="320">
</p>

# Arda Joyas: catálogo en línea

Página web de Arda Joyas, una joyería de oro y plata de Guadalajara, México. El proyecto se construye desde cero y se documenta desde la primera decisión.

**Estado:** en construcción.

## El problema

Arda Joyas se da a conocer por TikTok y por recomendación. Faltaba un lugar propio donde una persona pudiera ver las piezas, comparar precios, confiar en la marca y comprar.

## La solución

Un catálogo que funciona completo en celular y en computadora. Es un canal de venta propio y también el complemento de TikTok. El cliente encuentra la pieza, ve su precio y cierra la compra por WhatsApp.

## Funciones planeadas

- Diseño adaptable a celular, tableta y computadora.
- Tres entradas desde la portada: Para ella, Para él y Para regalar.
- Una página con enlace propio por pieza, para compartirla desde cada video.
- Precio calculado según el peso de la pieza y el precio de venta por gramo de su grupo.
- Fecha de la última actualización de precios a la vista.
- Botón de WhatsApp en cada pieza, con el mensaje ya escrito.
- Página de compra segura: garantía, entregas, envíos y cambios.

## Tecnología

| Herramienta | Uso |
|---|---|
| [Astro](https://astro.build) | Construcción de la página |
| GitHub | Código y documentación |
| Cloudflare Pages | Publicación |

El porqué de cada elección está en [docs/decisiones.md](docs/decisiones.md).

## Cómo verlo en tu computadora

Requiere Node.js 22.23.4 o posterior.

```bash
npm install
npm run dev
```

La página se abre en `http://localhost:4321`.

## Estructura

| Carpeta | Contenido |
|---|---|
| `src/pages` | Páginas del sitio |
| `src/layouts` | Estructura que comparten todas las páginas |
| `src/components` | Piezas reutilizables, como el encabezado y el pie |
| `src/styles` | Colores, letras y estilos generales |
| `docs` | Decisiones del proyecto |

## Avance

- [x] Objetivo, cliente y catálogo definidos
- [x] Logo, colores y letras
- [x] Tecnología elegida
- [x] Estructura del proyecto en Astro
- [ ] Portada
- [ ] Catálogo y página de pieza
- [ ] Cálculo de precios
- [ ] Compra segura y contacto
- [ ] Publicación con dominio propio

## Derechos

El código se muestra con fines de portafolio. El nombre, el logo, los textos y las fotografías pertenecen a Arda Joyas y no pueden usarse sin autorización.
