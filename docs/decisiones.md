# Registro de decisiones

Cada decisión se tomó antes de escribir código. Aquí queda qué se eligió y por qué.

## 1. Función principal

**Decisión:** catálogo para celular y computadora que cierra la venta por WhatsApp. Es un canal de venta propio y también el complemento de TikTok. Los pagos en línea quedan para una etapa posterior.

**Por qué:** permite confirmar la disponibilidad de cada pieza antes de cobrar y dar trato directo a quien compra por primera vez.

**Pantallas:** la página ofrece el mismo contenido y las mismas funciones en celular, tableta y computadora. El acomodo cambia según el espacio disponible.

## 2. Cliente

**Decisión:** una persona adulta, hombre o mujer, que busca una pieza de oro o plata para sí misma o para regalar.

**Por qué:** definir al cliente por lo que viene a buscar, y no por género, evita dejar fuera a quien compra un regalo. De ahí salen las tres entradas de la portada: Para ella, Para él y Para regalar.

## 3. Confianza

**Decisión:** la página se apoya en tres pruebas: kilataje garantizado por escrito, peso exacto en cada pieza, y fotos y videos reales.

**Por qué:** quien compra oro a una marca que no conoce necesita datos que pueda comprobar. La pieza es la protagonista de la página.

## 4. Catálogo

**Decisión:** lanzar con unas 30 piezas entre cadenas, pulsos, anillos, dijes, medallas y aretes. Cada pieza se registra una sola vez, con etiquetas de categoría, metal y para quién es.

**Por qué:** un catálogo corto se mantiene al día. Con las etiquetas, una pieza aparece en varias secciones sin duplicarse.

## 5. Precio

**Decisión:** el precio siempre está a la vista y lo calcula la página.

> Precio de la pieza = peso en gramos × precio de venta por gramo de su grupo

Los grupos dependen del metal y del tipo de pieza. Los precios se actualizan cada semana y muestran su fecha.

**Por qué:** el precio del oro cambia. Así basta con modificar un número por grupo, sin editar pieza por pieza.

## 6. Tecnología

**Decisión:** Astro para construir, GitHub para documentar y Cloudflare Pages para publicar.

**Por qué:**

- Astro se escribe casi todo en HTML y CSS, y genera una página por pieza a partir de un solo diseño.
- GitHub Pages no permite alojar negocios en línea, por eso la publicación va en Cloudflare Pages.

**Alternativas descartadas:**

- Plataforma ya hecha: implica una suscripción mensual y menos control sobre el cálculo de precios.
- Filtros en React: agregan complejidad que el lanzamiento no necesita. Pueden sumarse después.

## 7. Imagen de la marca

**Decisión:** estilo claro y cálido, con el logo redibujado en formato vectorial.

| Uso | Color | Código |
|---|---|---|
| Fondo de la página | Marfil | `#FBF8F4` |
| Secciones y fondo de fotos | Arena claro | `#F0E8DD` |
| Botones | Café grisáceo | `#6F6064` |
| Títulos y textos | Café oscuro | `#4F4448` |
| Detalles | Arena oscuro | `#A3835A` |
| Precios | Dorado oscuro | `#83643B` |

**Letras:** Marcellus en títulos y Nunito Sans en textos y precios.

**Por qué:** el arena del logo original casi no se distinguía sobre blanco. Se oscureció para que se lea bien en un celular.
