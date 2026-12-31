# Plantillas Centrix

Sitio web de una sola página para negocios locales de Chitré. Todos los clientes usan el mismo código; lo que cambia (textos, fotos, colores, horario, secciones) vive en una carpeta por cliente.

Hay tres versiones listas:

| Versión | `business.type` | Ejemplo | Qué agrega |
| --- | --- | --- | --- |
| Base | `base` | `demo-base` | Portada, nosotros, horario, ubicación, galería, reseñas y contacto |
| Restaurante o fonda | `restaurante` | `demo-restaurante` | Menú con precios, plato del día, delivery y pedido por WhatsApp |
| Distribuidora | `distribuidora` | `cero1group` (cliente real) | Catálogo sin precios y cotización por WhatsApp |

El tipo `salon` ya se acepta, pero por ahora muestra las secciones de la base.

## Requisitos

- Node.js 22.18 o superior.

## Instalación y comandos

```powershell
npm install
```

| Comando | Qué hace |
| --- | --- |
| `npm run dev` | Abre el sitio en `http://localhost:4321` mientras editas |
| `npm run build` | Genera el sitio final en `dist/` |
| `npm run preview` | Muestra lo que generó `build` |
| `npm run check` | Revisa los tipos |
| `npm test` | Prueba precios, horario, mensaje de WhatsApp y validación |
| `npm run format` | Ordena el código |

Para elegir el cliente, define `SITE_CLIENT` antes del comando. Sin esa variable se usa `cero1group`.

```powershell
$env:SITE_CLIENT = 'demo-restaurante'; npm run dev
```

En Mac o Linux: `SITE_CLIENT=demo-restaurante npm run dev`. La variable se lee del sistema, no de un archivo `.env`.

## Crear un cliente nuevo

1. Copia la carpeta `src/clients/demo-base/` (o la de la versión que necesites) con el nombre del cliente, por ejemplo `src/clients/panaderia-sol/`.
2. En su `config.ts`, cambia el nombre de la constante exportada: `export const panaderiaSol`.
3. Reemplaza las fotos de la carpeta ([docs/fotos.md](docs/fotos.md)).
4. Registra el cliente en `src/config/index.ts`: una línea de `import` y otra en `clients`. La clave debe ser igual al nombre de la carpeta.
5. Llena los datos ([docs/configuracion.md](docs/configuracion.md)).
6. Revisa con `$env:SITE_CLIENT = 'panaderia-sol'; npm run dev`.

Si falta un dato o está mal escrito, el build se detiene y dice qué campo corregir. La lista completa está en [docs/nuevo-cliente.md](docs/nuevo-cliente.md).

## Desplegar en Vercel

Cada cliente es un proyecto de Vercel distinto conectado al mismo repositorio.

1. Sube este proyecto a un repositorio de GitHub.
2. En Vercel: **Add New → Project** e importa el repositorio. Vercel detecta Astro solo.
3. En **Environment Variables** agrega `SITE_CLIENT` con el nombre del cliente, por ejemplo `panaderia-sol`.
4. Presiona **Deploy**.
5. Para otro cliente, importa el mismo repositorio otra vez con otro nombre de proyecto y otro `SITE_CLIENT`.

Si cambias `SITE_CLIENT` después, vuelve a desplegar: la variable se lee al compilar. Cada cambio que subas al repositorio vuelve a publicar todos los clientes.

## Desplegar en Cloudflare

1. En Cloudflare: **Workers & Pages → Create → Import a repository** y elige el repositorio.
2. Nombre del proyecto: `cero1group`, igual que `name` en `wrangler.jsonc`.
3. Build command: `npm run build`. Publica `cero1group`; para otro cliente, `SITE_CLIENT=<cliente> npm run build`.
4. Deploy command: `npx wrangler deploy`.

Si usas Pages en lugar de Workers, el mismo comando sirve y la carpeta de salida es `dist`. Los encabezados están en `public/_headers` y la versión de Node en `.node-version`.

## Conectar un dominio

1. En el proyecto: **Settings → Domains** (en Cloudflare, **Domains & Routes**) y escribe el dominio.
2. Copia los registros DNS que te muestre en el proveedor donde se compró el dominio.
3. Cambia `seo.siteUrl` en la configuración del cliente por la dirección final (con `https://`) y despliega. De ahí salen la URL canónica, el sitemap y la imagen para redes.

## Documentación

- [docs/configuracion.md](docs/configuracion.md): todos los campos.
- [docs/version-restaurante.md](docs/version-restaurante.md): menú, plato del día y pedidos.
- [docs/version-distribuidora.md](docs/version-distribuidora.md): catálogo y cotizaciones.
- [docs/plantilla-menu.ts](docs/plantilla-menu.ts): menú en blanco para copiar.
- [docs/nuevo-cliente.md](docs/nuevo-cliente.md): lista de entrega.
- [docs/fotos.md](docs/fotos.md): tamaños y texto alternativo.
- [docs/accesibilidad.md](docs/accesibilidad.md): revisión manual.
- [docs/resultados-lighthouse.md](docs/resultados-lighthouse.md): mediciones.

## Animaciones

Casi todo el movimiento es CSS ligado al scroll, sin librerías. Las entradas comunes están en `src/styles/motion.css`: agrega `reveal`, `reveal-left`, `reveal-pop` o `reveal-tilt` a cualquier elemento. Las propias de una sección (portada, moto del delivery, mapa) están en su componente.

- Funciona en Chrome, Edge y Samsung Internet recientes, y en Safari 26 o superior. En navegadores sin `animation-timeline` se ve la entrada de la portada y el resto aparece quieto y completo.
- Con "Reducir movimiento" activado en el dispositivo no se anima nada.
- No pongas estas clases en un contenedor que tenga dentro algo fijo (`position: sticky` o `fixed`), como el menú o el panel del pedido.

## Cómo está organizado

```
src/clients/<cliente>/   config.ts y fotos de cada cliente
src/config/       esquema y elección del cliente activo
src/components/   layout, sections, ui, restaurant y distributor
src/scripts/      order.ts: el pedido y la cotización por WhatsApp
src/lib/          horario, precios, SEO, datos estructurados, secciones
src/styles/       tokens, base y utilidades
```

`robots.txt` se genera en `src/pages/robots.txt.ts` porque incluye la dirección de cada cliente.
