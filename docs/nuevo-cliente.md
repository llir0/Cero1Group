# De la demo a un cliente real

## Pedir al cliente

- [ ] Nombre, eslogan y dos o tres frases sobre el negocio
- [ ] WhatsApp, teléfono, correo y redes
- [ ] Dirección, referencia y enlace de Google Maps
- [ ] Horario por día
- [ ] Logo, foto de portada, una foto cuadrada desde arriba de su producto estrella y de 3 a 12 fotos
- [ ] Colores de marca
- [ ] Enlace a sus reseñas de Google
- [ ] Restaurantes: menú con precios, platos del día, zonas y costo de delivery, métodos de pago
- [ ] Distribuidoras: catálogo con medidas y una foto por producto con fondo transparente

## Montar

- [ ] Copiar la demo, reemplazar las fotos y registrar el cliente ([README](../README.md#crear-un-cliente-nuevo))
- [ ] Llenar todos los campos ([configuracion.md](configuracion.md))
- [ ] Borrar los comentarios `// DATOS DE MUESTRA` a medida que reemplazas cada dato
- [ ] Reemplazar las reseñas inventadas por reales, o borrar `reviews`
- [ ] Cambiar `seo.siteUrl` y `creditUrl`

## Revisar

- [ ] `npm run build` y `npm run check` sin errores
- [ ] Buscar `DATOS DE MUESTRA`, `example.com` y `60000000` en el archivo del cliente: no debe quedar nada
- [ ] Tocar cada botón de WhatsApp y el de llamar desde un celular real
- [ ] "Cómo llegar" y "Ver mapa" muestran el lugar correcto
- [ ] Restaurantes y distribuidoras: enviar un pedido de prueba y confirmar que llega bien
- [ ] Lista de [accesibilidad.md](accesibilidad.md)
- [ ] Lighthouse con las fotos reales
- [ ] El cliente aprobó textos y precios

## Publicar

- [ ] Proyecto en Vercel con su `SITE_CLIENT` ([README](../README.md#desplegar-en-vercel))
- [ ] Dominio conectado y `seo.siteUrl` actualizado
- [ ] Datos estructurados sin errores en <https://validator.schema.org>
- [ ] Compartir el enlace por WhatsApp y ver que sale la imagen correcta
