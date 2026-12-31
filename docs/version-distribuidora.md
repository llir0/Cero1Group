# Versión distribuidora

Para negocios que venden por catálogo y cotizan, sin publicar precios. Se activa con `business.type: 'distribuidora'` y los datos en `vertical.distributor`. Ejemplo completo: `src/clients/cero1group/config.ts`.

El visitante agrega productos con "+", revisa la lista, escribe su nombre y, si quiere, su empresa, dirección y una nota. Al enviar se abre WhatsApp con el mensaje escrito. La página no guarda ni envía nada por su cuenta.

## Campos de `vertical.distributor`

| Campo | Obligatorio | Para qué |
| --- | --- | --- |
| `categories` | Sí | Grupos del catálogo: `{ id, name, description?, items }` |
| `steps` | Sí | De 2 a 4 pasos `{ title, text }` de la sección "Cómo comprar" |
| `note` | No | Frase debajo de los pasos |

Cada producto de `items`:

| Campo | Obligatorio | Para qué |
| --- | --- | --- |
| `id` | Sí | Único, en minúsculas y con guiones |
| `name` | Sí | Nombre que llega en el mensaje |
| `description` | No | Máximo 120 caracteres |
| `options` | No | Medidas o presentaciones, 2 o más. Cada una lleva su propia cantidad |
| `image`, `imageAlt` | Sí | PNG cuadrado de 500 × 500 con fondo transparente, y su descripción |

## Secciones

El catálogo usa el nombre `menu` y "Cómo comprar" usa `delivery` en `sections`. Orden: hero, about, menu, delivery, gallery, reviews, hours, location, contact.
