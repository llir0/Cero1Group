# Configuración

Cada cliente tiene un archivo en `src/config/`. El esquema está en `src/config/schema.ts` y se valida al compilar: un campo mal escrito, vacío o desconocido detiene el build con un mensaje.

En las fotos se escribe solo el nombre del archivo (`'hero.jpg'`). Se buscan en `src/clients/<cliente>/`.

## business

| Campo | Tipo | Obligatorio | Ejemplo | Dónde se ve |
| --- | --- | --- | --- | --- |
| `name` | texto | Sí | `'Café La Esquina'` | Encabezado, pie, datos para Google |
| `slogan` | texto | Sí | `'Café de altura en Chitré'` | Pie |
| `shortDescription` | texto, máx. 160 | Sí | `'Café recién molido…'` | Datos para Google |
| `longDescription` | texto | Sí | `'Tostamos café…'` | Nosotros |
| `type` | `'base'`, `'restaurante'`, `'salon'`, `'distribuidora'` | Sí | `'base'` | Decide la versión y el tipo de negocio para Google |
| `logo` | archivo | No | `'logo.svg'` | Encabezado, en lugar del nombre |
| `icon` | archivo | No | `'icono.png'` | Pestaña del navegador |
| `foundedYear` | número | No | `2010` | Nosotros: "Desde 2010" |
| `highlights` | lista de textos, máx. 2 | No | `['Wifi gratis']` | Nosotros |

## brand

| Campo | Tipo | Obligatorio | Ejemplo | Dónde se ve |
| --- | --- | --- | --- | --- |
| `primaryColor` | color `#rrggbb` | Sí | `'#1F4E5F'` | Botones de WhatsApp y enlaces |
| `accentColor` | color `#rrggbb` | Sí | `'#E07A2E'` | Botón principal de la portada y detalles |
| `fontFamily` | `{ name, file }` | No | `{ name: 'Inter', file: 'inter.woff2' }` | Todo el sitio. El archivo va en `public/fonts/` |
| `radius` | `'none'`, `'sm'`, `'md'` | No (`'sm'`) | `'md'` | Esquinas de botones y tarjetas |
| `darkMode` | `true` / `false` | No (`false`) | `true` | Activa el tema oscuro en dispositivos que lo piden |

Contraste, siempre de 4.5:1 como mínimo:

- **Primario:** lleva texto blanco, así que debe ser oscuro.
- **Acento:** el sitio elige texto blanco u oscuro según cuál se lea mejor. Solo fallan algunos tonos medios.

Si un color no cumple, el build falla y dice cuál cambiar.

## contact

| Campo | Tipo | Obligatorio | Ejemplo | Dónde se ve |
| --- | --- | --- | --- | --- |
| `person` | texto | No | `'Jorge Sánchez'` | "Te atiende …" en Contacto |
| `whatsapp` | solo números, con código de país | Sí | `'50760000000'` | Todos los botones de WhatsApp |
| `whatsappDefaultMessage` | texto | Sí | `'Hola, vi su página…'` | Mensaje ya escrito al abrir WhatsApp |
| `phone` | con `+` y código de país | Sí | `'+507 6000-0000'` | Contacto |
| `email` | correo | No | `'hola@example.com'` | Contacto |
| `instagram`, `facebook`, `tiktok` | dirección completa | No | `'https://www.instagram.com/…'` | Contacto y pie |

## location (opcional)

Sin estos datos no aparece la sección Ubicación.

| Campo | Tipo | Obligatorio | Ejemplo | Dónde se ve |
| --- | --- | --- | --- | --- |
| `addressLine` | texto | Sí | `'Avenida Herrera'` | Ubicación y pie |
| `district`, `province` | texto | Sí | `'Chitré'`, `'Herrera'` | Ubicación y pie |
| `country` | 2 letras | Sí | `'PA'` | Datos para Google |
| `lat`, `lng` | números | Sí | `7.9608`, `-80.4291` | Mapa. En Google Maps: clic derecho sobre el local |
| `googleMapsUrl` | dirección | Sí | `'https://maps.app.goo.gl/…'` | Botón "Cómo llegar" |
| `reference` | texto | Sí | `'Frente al parque'` | Ubicación |

## hours (opcional)

Sin estos datos no aparece la sección Horario.

| Campo | Tipo | Obligatorio | Ejemplo |
| --- | --- | --- | --- |
| `days` | los 7 días, de `lunes` a `domingo` | Sí | `lunes: { open: '07:00', close: '18:00' }`, `domingo: 'cerrado'` |
| `note` | texto | No | `'En feriados el horario puede cambiar.'` |

Se ve en Horario, en el pie y en el aviso "Abierto ahora". Las horas van en formato de 24 horas. Se puede cerrar después de medianoche (`open: '18:00', close: '02:00'`). Cada día admite un solo turno; si cierran al mediodía, explícalo en `note`.

## hero

| Campo | Tipo | Obligatorio | Ejemplo | Dónde se ve |
| --- | --- | --- | --- | --- |
| `title` | texto | Sí | `'Café La Esquina'` | Título principal |
| `subtitle` | texto | Sí | `'Café recién molido…'` | Debajo del título |
| `image`, `imageAlt` | archivo y texto | Sí | `'hero.jpg'` | Foto de fondo |
| `ctaLabel` | texto | Sí | `'Escribir por WhatsApp'` | Botón de WhatsApp de la portada |
| `featured` | `{ image, imageAlt, spin? }` | No | `{ image: 'destacado.jpg', imageAlt: '…' }` | Foto redonda que gira en la portada (con `spin: false` solo gira el eslogan), con el eslogan alrededor |

En restaurantes el botón principal es "Ver el menú" y `ctaLabel` pasa a ser el secundario.

La cinta en movimiento debajo de la portada usa `business.slogan`, `business.highlights` y, en restaurantes, los nombres de las categorías.

## gallery (opcional)

Lista de 3 a 12 fotos: `{ image, alt, caption? }`. Con 3, 6, 9 o 12 fotos, la primera se ve grande en escritorio. Sin este campo no hay galería.

## reviews (opcional)

| Campo | Tipo | Ejemplo |
| --- | --- | --- |
| `averageRating` | 1 a 5 | `4.7` |
| `totalReviews` | número | `86` |
| `googleReviewsUrl` | dirección | enlace a las reseñas |
| `items` | de 3 a 6 reseñas | `{ author, rating: 5, text, date: '2026-10-12', source: 'Google' }` |

Usa solo reseñas reales. Si el cliente todavía no tiene, borra el campo completo y la sección desaparece.

## seo

| Campo | Tipo | Obligatorio | Dónde se ve |
| --- | --- | --- | --- |
| `title` | texto | Sí | Pestaña del navegador y Google |
| `description` | texto, máx. 160 | Sí | Google y redes |
| `ogImage` | archivo | Sí | Vista previa al compartir (1200 × 630) |
| `siteUrl` | dirección | Sí | URL canónica, sitemap y robots |
| `keywords` | lista | No | Etiqueta `keywords` |

Para comprobar los datos estructurados, publica el sitio y pega su dirección en <https://validator.schema.org>. También sirve pegar el contenido de `dist/index.html` en la pestaña de código.

## sections (opcional)

```ts
sections: {
  gallery: false, // apaga la galería: sale de la página y del menú
  order: ['hero', 'about', 'location', 'hours', 'reviews', 'contact'],
},
```

- Todas están activas por defecto. Nombres: `hero`, `about`, `hours`, `location`, `gallery`, `reviews`, `contact` y, en restaurantes, `dailySpecials`, `menu`, `delivery`.
- Si escribes `order`, solo aparecen las secciones de esa lista.
- Orden de la base: hero, about, hours, location, gallery, reviews, contact.
- Orden de distribuidora: ver [version-distribuidora.md](version-distribuidora.md).
- Orden de restaurante: hero, dailySpecials, menu, delivery, gallery, reviews, hours, location, contact. `about` no se muestra salvo que lo agregues a `order`.

## creditUrl (opcional)

Enlace de "Sitio hecho por Centrix" en el pie. Las demos usan `https://example.com`; cámbialo por la página de Centrix.

## vertical.restaurant (obligatorio si `type` es `'restaurante'`)

| Campo | Tipo | Obligatorio | Ejemplo | Dónde se ve |
| --- | --- | --- | --- | --- |
| `currency` | 3 letras | No (`'USD'`) | `'USD'` | Datos para Google |
| `currencySymbol` | texto | No (`'$'`) | `'B/.'` | Todos los precios |
| `servesCuisine` | lista | Sí | `['Panameña']` | Datos para Google |
| `priceRange` | texto | Sí | `'$1 - $12'` | Datos para Google |
| `acceptsReservations` | `true` / `false` | Sí | `false` | Datos para Google |
| `menuCategories` | lista de categorías | Sí | ver abajo | Menú |
| `dailySpecials` | `{ enabled, title?, days }` | Sí | ver abajo | Plato del día |
| `delivery` | objeto | Sí | ver abajo | Delivery y pedido |
| `takeaway` | `{ enabled }` | Sí | `{ enabled: true }` | Opción "Retiro en local" |
| `paymentMethods` | `'Efectivo'`, `'Yappy'`, `'Tarjeta'`, `'ACH'` | Sí | `['Efectivo', 'Yappy']` | Delivery y pedido |

**Categoría:** `{ id, name, description?, items }`.

**Plato** (dentro de `items`):

| Campo | Tipo | Obligatorio | Ejemplo |
| --- | --- | --- | --- |
| `id` | minúsculas, números y guiones; no se repite | Sí | `'arroz-con-pollo'` |
| `name` | texto | Sí | `'Arroz con pollo'` |
| `description` | texto, máx. 120 | Sí | `'Con ensalada de papa.'` |
| `price` | número, máx. 2 decimales | Sí | `4.5` |
| `image`, `imageAlt` | archivo y texto | No (con foto, `imageAlt` es obligatorio) | `'arroz.jpg'` |
| `tags` | `'picante'`, `'vegetariano'`, `'sin gluten'`, `'más pedido'` | No | `['más pedido']` |
| `available` | `true` / `false` | No (`true`) | `false` muestra "Agotado hoy" |

**dailySpecials.days:** por cada día, una lista con ids del menú o platos propios `{ name, description, price }`. Un día sin platos se deja vacío o se omite.

**delivery:**

| Campo | Tipo | Obligatorio | Ejemplo |
| --- | --- | --- | --- |
| `enabled` | `true` / `false` | Sí | `true` |
| `zones` | lista | Sí, si está activo | `['Chitré centro', 'La Arena']` |
| `minimumOrder` | número | No | `5` |
| `fee` | número; `0` muestra "Gratis" | No | `1.5` |
| `hours`, `note` | texto | No | `'De 10:30 a. m. a 2:30 p. m.'` |

La guía de uso está en [version-restaurante.md](version-restaurante.md).
