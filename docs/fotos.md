# Fotos

Van en `src/clients/<cliente>/`. En la configuración se escribe solo el nombre del archivo.

| Uso | Tamaño recomendado | Notas |
| --- | --- | --- |
| Portada (`hero`) | 1920 × 1080 | Horizontal. En celular se recortan los lados: deja lo importante al centro |
| Destacada (`hero.featured`) | 1000 × 1000 | Cuadrada, tomada desde arriba y con el plato o producto al centro: se recorta en círculo y gira |
| Galería | 1200 × 900 | Se muestran recortadas a 4:3; al ampliar se ven completas |
| Platos | 600 × 600 | Cuadradas, desde arriba: se recortan en círculo |
| Redes (`ogImage`) | 1200 × 630 | Nombre del negocio grande y legible |
| Logo | SVG, o PNG de 400 px de ancho | Fondo transparente |

- **Formato:** sube JPG (PNG solo para el logo). El sitio genera AVIF y WebP en varios tamaños.
- **Peso:** hasta 2 MB por foto original está bien; el visitante recibe una versión reducida.
- **Nombres:** minúsculas, sin espacios ni acentos: `galeria-1.jpg`.
- Usa fotos propias del cliente o con permiso por escrito.

Las imágenes de las demos son ilustraciones de muestra. Después de poner las reales, vuelve a medir con Lighthouse: pesan más.

## Texto alternativo

Es lo que oye una persona ciega y lo que se ve si la foto no carga.

- Describe lo que se ve y por qué importa, en una frase corta.
- No empieces con "Foto de" ni repitas el nombre del negocio en todas.

| Mal | Bien |
| --- | --- |
| `foto1` | `Plato de sancocho con arroz blanco y ñame` |
| `Imagen del local` | `Mesas de madera en la terraza, con vista al parque` |
