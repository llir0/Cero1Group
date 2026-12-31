# Revisión manual de accesibilidad

El objetivo es WCAG 2.2 AA. Haz esta lista antes de entregar cada sitio, porque los textos, colores y fotos cambian.

## Teclado

- [ ] El primer Tab muestra "Saltar al contenido" y Enter lleva al contenido.
- [ ] Todo se alcanza con Tab y Shift+Tab, en orden, con el foco siempre visible.
- [ ] En celular o ventana angosta, el menú abre con Enter, cierra con Escape y el foco vuelve al botón.
- [ ] La galería abre con Enter, cierra con Escape y el foco vuelve a la foto.
- [ ] Restaurante: se puede agregar platos, revisar el pedido y enviarlo sin el mouse.

## Lector de pantalla (TalkBack en Android o NVDA en Windows)

- [ ] Los títulos se recorren en orden y hay un solo título principal.
- [ ] Cada foto tiene una descripción útil.
- [ ] Los enlaces externos avisan que abren otra pestaña.
- [ ] Las estrellas se oyen como "4.7 de 5".
- [ ] Restaurante: cada plato se lee como nombre, precio y descripción.
- [ ] Restaurante: al tocar "+" o "−" se anuncian la cantidad y el total.
- [ ] Restaurante: al enviar sin nombre, se oye el error y el foco va al campo.

## Zoom y tamaño

- [ ] Con zoom al 200 % todo se lee y se usa.
- [ ] Con la letra del sistema al máximo no se corta texto.
- [ ] A 320 px de ancho no hay que desplazarse hacia los lados.
- [ ] Funciona en vertical y en horizontal.

## Movimiento

- [ ] Con "Reducir movimiento" activado en el sistema, la página se ve completa y quieta.
- [ ] Nada se mueve solo: las animaciones avanzan con el scroll o duran menos de 2 segundos.

## Contraste

- [ ] Los colores de marca ya se validan en el build. Revisa a ojo la portada con la foto real.
- [ ] Con `darkMode: true`, revisa también el tema oscuro.

## Automático

Lighthouse detecta solo una parte de los problemas; no reemplaza esta lista. Ver [resultados-lighthouse.md](resultados-lighthouse.md).
