# Versión restaurante o fonda

Se activa con `business.type: 'restaurante'` y los datos en `vertical.restaurant`. Ejemplo completo: `src/clients/demo-restaurante/config.ts`.

Todo cambio en la configuración necesita un despliegue nuevo para verse: en Vercel ocurre solo al subir el cambio al repositorio.

## Llenar el menú

1. Copia el contenido de [plantilla-menu.ts](plantilla-menu.ts) en el archivo del cliente.
2. Escribe cada categoría y sus platos. El `id` va en minúsculas y con guiones (`'arroz-con-pollo'`) y no se repite.
3. El precio es un número sin símbolo: `4.5` se muestra como `$4.50`. Para usar balboas: `currencySymbol: 'B/.'`.
4. La foto es opcional. Si la pones, escribe también `imageAlt`.

**Plato agotado:** agrega `available: false`. Se ve atenuado con "Agotado hoy" y no se puede pedir. Recuerda quitarlo cuando vuelva.

## Cambiar los platos del día

En `dailySpecials.days`, cada día lleva una lista:

```ts
days: {
  lunes: ['pollo-guisado'], // id de un plato del menú
  martes: [{ name: 'Guacho', description: 'Arroz caldoso con cerdo.', price: 5 }], // solo ese día
  domingo: [], // sin plato: el bloque no aparece
},
```

El sitio muestra el plato del día actual en hora de Panamá. Sin JavaScript se ven todos los días en una lista. Para ocultar el bloque: `dailySpecials.enabled: false`.

## El pedido por WhatsApp

La persona toca "+" en cada plato, abre "Revisar pedido", llena sus datos y toca "Enviar pedido por WhatsApp". Se abre WhatsApp con el mensaje escrito y **la persona debe tocar enviar allí**. El sitio no cobra ni guarda pedidos en ningún servidor.

Así llega el mensaje:

```
Hola, quiero hacer un pedido:
2 × Arroz con pollo — $9.00
1 × Chicha de tamarindo — $1.50
Subtotal: $10.50
Entrega: Delivery a La Arena
Referencia: casa verde al lado de la tienda
Pago: Yappy
Nombre: Ana
```

- Solo el nombre y el tipo de entrega son obligatorios. Lo que quede vacío no sale en el mensaje; si hay nota, aparece como `Nota:`.
- El subtotal no incluye el delivery. El sitio avisa que el precio final se confirma por WhatsApp.
- Si el pedido no llega al mínimo de delivery, se muestra un aviso, pero se puede enviar.
- El pedido queda guardado en el teléfono de la persona si recarga la página. Solo se guardan los platos y las cantidades, no sus datos.
- Los precios salen siempre de la página actual. Un plato agotado o quitado desaparece del pedido guardado.
- Sin JavaScript, cada plato tiene un enlace "Pedir por WhatsApp" que manda solo ese plato.

### Apagar el pedido

Pon los dos en `false`. El menú queda solo de consulta:

```ts
delivery: { enabled: false },
takeaway: { enabled: false },
```

Con uno solo activo, el pedido ofrece únicamente esa opción. Con `delivery.enabled: false` también desaparece la sección Delivery.
