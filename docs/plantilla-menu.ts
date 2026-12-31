// PLANTILLA DE MENÚ EN BLANCO
// Copia el bloque "vertical" dentro de la configuración del cliente (src/config/<cliente>.ts)
// y pon business.type: 'restaurante'. Este archivo no se compila: es solo para copiar.

import type { SiteConfigInput } from '../src/config/schema.ts';

export const vertical: SiteConfigInput['vertical'] = {
  restaurant: {
    currencySymbol: '$', // o 'B/.'
    servesCuisine: ['Panameña'],
    priceRange: '$1 - $10', // del plato más barato al más caro
    acceptsReservations: false,

    menuCategories: [
      {
        id: 'almuerzos', // minúsculas y guiones, sin acentos
        name: 'Almuerzos',
        // description: 'Incluyen arroz y ensalada.',
        items: [
          {
            id: 'nombre-del-plato', // no se puede repetir en todo el menú
            name: 'Nombre del plato',
            description: 'Qué trae, en máximo 120 caracteres.',
            price: 1, // sin símbolo
            // image: 'plato.jpg', // en src/clients/<cliente>/
            // imageAlt: 'Qué se ve en la foto',
            // tags: ['picante', 'vegetariano', 'sin gluten', 'más pedido'],
            // available: false, // muestra "Agotado hoy"
          },
        ],
      },
    ],

    dailySpecials: {
      enabled: false, // true cuando llenes los días
      title: 'Plato del día',
      days: {
        lunes: [], // ['nombre-del-plato'] o [{ name: '', description: '', price: 1 }]
        martes: [],
        miércoles: [],
        jueves: [],
        viernes: [],
        sábado: [],
        domingo: [],
      },
    },

    delivery: {
      enabled: false, // para activarlo, escribe al menos una zona
      zones: [], // ['Chitré centro', 'La Arena']
      // minimumOrder: 5,
      // fee: 1.5, // 0 muestra "Gratis"
      // hours: 'Lunes a sábado de 10:30 a. m. a 2:30 p. m.',
      // note: 'El costo puede variar según la distancia.',
    },
    takeaway: { enabled: true },
    paymentMethods: ['Efectivo', 'Yappy'], // también 'Tarjeta' y 'ACH'
  },
};
