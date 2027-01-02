import type { SiteConfigInput } from '../../config/schema.ts';

// Datos tomados del catálogo en PDF y del Instagram @cero1group.
// POR CONFIRMAR con el cliente: dominio, dirección, horario, zonas de entrega y formas de pago.
export const cero1group: SiteConfigInput = {
  business: {
    name: 'Cero1Group',
    slogan: '¡Lo mejor, a su alcance!',
    shortDescription:
      'Distribución de artículos de limpieza, desechables y dispensadores para empresas en Panamá.',
    longDescription:
      'Distribuimos artículos de limpieza y mucho más. Llevamos papel, desinfectantes, bolsas, desechables y dispensadores hasta la puerta de tu empresa.',
    type: 'distribuidora',
    logo: 'logo.png',
    icon: 'icono.png',
    highlights: ['Entrega en tu puerta', 'Precios negociables'],
  },
  brand: {
    primaryColor: '#234064',
    accentColor: '#F5D327',
    radius: 'md',
  },
  contact: {
    person: 'Jorge Sánchez',
    whatsapp: '50762174019',
    whatsappDefaultMessage: 'Hola, vi su página y quiero una cotización.',
    phone: '+507 6217-4019',
    email: 'cero1group@gmail.com',
    instagram: 'https://www.instagram.com/cero1group',
  },
  hero: {
    title: 'Artículos de limpieza para tu empresa',
    subtitle: 'Arma tu lista, pide la cotización por WhatsApp y recibe todo en tu puerta.',
    image: 'hero.jpg',
    imageAlt: 'Persona de limpieza con una canasta de productos entrando a una habitación',
    ctaLabel: 'Cotizar',
    featured: {
      image: 'destacado.jpg',
      imageAlt: 'Botellas de desinfectante, cloro y jabón con una esponja',
      spin: false,
    },
  },
  seo: {
    title: 'Artículos de limpieza para empresas en Panamá | Cero1Group',
    description:
      'Distribuidora de papel higiénico, desinfectantes, bolsas de basura, desechables y dispensadores. Cotiza por WhatsApp y recibe en tu puerta.',
    ogImage: 'og.jpg',
    // Al comprar el dominio propio, cámbialo aquí: de esto dependen Google y la vista previa en redes.
    siteUrl: 'https://cero1group.vercel.app',
    keywords: ['artículos de limpieza Panamá', 'distribuidora de limpieza', 'papel higiénico'],
  },
  vertical: {
    distributor: {
      categories: [
        {
          id: 'papel',
          name: 'Papel',
          items: [
            {
              id: 'papel-higienico',
              name: 'Papel higiénico para dispensador',
              options: ['Caja de 12 rollos', 'Caja de 6 rollos'],
              image: 'papel-higienico.png',
              imageAlt: 'Dos rollos grandes de papel higiénico',
            },
            {
              id: 'papel-toalla-rollo',
              name: 'Papel toalla en rollo',
              image: 'papel-toalla-rollo.png',
              imageAlt: 'Rollo de papel toalla blanco',
            },
            {
              id: 'papel-toalla-interfoliado',
              name: 'Papel toalla interfoliado',
              image: 'papel-toalla-interfoliado.png',
              imageAlt: 'Paquete de hojas de papel toalla dobladas',
            },
          ],
        },
        {
          id: 'desinfectantes',
          name: 'Desinfectantes y jabón',
          items: [
            {
              id: 'desinfectante',
              name: 'Desinfectante para pisos',
              image: 'desinfectantes.png',
              imageAlt: 'Botellas de productos de limpieza con una esponja',
            },
            {
              id: 'jabon-liquido',
              name: 'Jabón líquido',
              image: 'jabon-liquido.png',
              imageAlt: 'Botella blanca con tapa azul',
            },
            {
              id: 'cloro',
              name: 'Cloro',
              image: 'cloro.png',
              imageAlt: 'Galón blanco con tapa roja',
            },
            {
              id: 'polvo-limpiador',
              name: 'Polvo limpiador',
              image: 'polvo-limpiador.png',
              imageAlt: 'Envase de polvo limpiador Farola',
            },
          ],
        },
        {
          id: 'escobas',
          name: 'Escobas y lampazos',
          items: [
            {
              id: 'escobas-trapeadores',
              name: 'Escobas y trapeadores',
              description: 'También recogedores y cepillos de baño.',
              image: 'escobas.png',
              imageAlt: 'Escobas, trapeador, recogedor y cubo',
            },
            {
              id: 'lampazo',
              name: 'Lampazo',
              image: 'lampazo.png',
              imageAlt: 'Lampazo azul con flecos blancos',
            },
            {
              id: 'lampazo-microfibra',
              name: 'Lampazo flat de microfibra',
              image: 'lampazo-microfibra.png',
              imageAlt: 'Ilustración de un lampazo plano de microfibra',
            },
            {
              id: 'cepillo-barrer',
              name: 'Cepillo para barrer',
              description: 'Para superficies rústicas y metálicas.',
              image: 'cepillo.png',
              imageAlt: 'Ilustración de un cepillo de barrer con cerdas rojas',
            },
          ],
        },
        {
          id: 'bolsas',
          name: 'Bolsas y cestos',
          items: [
            {
              id: 'bolsa-negra',
              name: 'Bolsa negra para basura',
              options: ['18 × 18', '23 × 30', '32 × 40', '38 × 50', '50 × 50'],
              image: 'bolsa-negra.png',
              imageAlt: 'Rollos de bolsas negras apilados',
            },
            {
              id: 'bolsa-transparente',
              name: 'Bolsa transparente para basura',
              options: ['18 × 18', '23 × 30', '32 × 40', '38 × 50', '50 × 50'],
              image: 'bolsa-transparente.png',
              imageAlt: 'Ilustración de tres rollos de bolsas transparentes',
            },
            {
              id: 'cesto-basura',
              name: 'Cesto para basura',
              description: 'Hay de 8 galones y otros tamaños.',
              image: 'cesto-basura.png',
              imageAlt: 'Ilustración de un cesto gris con tapa',
            },
          ],
        },
        {
          id: 'desechables',
          name: 'Desechables y cocina',
          items: [
            {
              id: 'envases',
              name: 'Envases con tapa',
              image: 'envases.png',
              imageAlt: 'Envase blanco desechable abierto',
            },
            {
              id: 'vasos',
              name: 'Vasos desechables',
              image: 'vasos.png',
              imageAlt: 'Vasos blancos desechables apilados',
            },
            {
              id: 'cubiertos',
              name: 'Cubiertos empacados',
              description: 'Tenedor, cuchillo y cuchara.',
              image: 'cubiertos.png',
              imageAlt: 'Juego de cubiertos blancos en su empaque',
            },
            {
              id: 'papel-aluminio',
              name: 'Papel de aluminio',
              description: 'Rollo de 18 pulgadas × 1000 pies.',
              image: 'papel-aluminio.png',
              imageAlt: 'Caja abierta con un rollo de papel de aluminio',
            },
            {
              id: 'palillos-dientes',
              name: 'Palillos de dientes con menta',
              description: 'Caja de 1000, envueltos uno a uno.',
              image: 'palillos-menta.png',
              imageAlt: 'Caja verde de palillos de menta Handgards',
            },
            {
              id: 'palillos-sandwich',
              name: 'Palillos para sándwich',
              description: 'De madera, 3.5 pulgadas. Caja de 750.',
              image: 'palillos-sandwich.png',
              imageAlt: 'Caja azul de palillos para sándwich Handgards',
            },
            {
              id: 'palillos-bambu',
              name: 'Palillos de bambú decorados',
              description: 'Caja de 1000.',
              image: 'palillos-bambu.png',
              imageAlt: 'Ilustración de palillos de bambú con adornos de colores',
            },
          ],
        },
        {
          id: 'dispensadores',
          name: 'Dispensadores',
          description: 'Pregunta también por la instalación.',
          items: [
            {
              id: 'dispensador-toalla-foliado',
              name: 'Dispensador de papel toalla foliado',
              image: 'dispensador-toalla-foliado.png',
              imageAlt: 'Dispensador metálico para papel toalla doblado',
            },
            {
              id: 'dispensador-toalla-rollo',
              name: 'Dispensador de papel toalla en rollo',
              image: 'dispensador-toalla-rollo.png',
              imageAlt: 'Dispensador blanco con palanca para papel toalla en rollo',
            },
            {
              id: 'dispensador-higienico',
              name: 'Dispensador de papel higiénico',
              image: 'dispensador-higienico.png',
              imageAlt: 'Ilustración de un dispensador redondo de papel higiénico',
            },
            {
              id: 'dispensador-jabon',
              name: 'Dispensador de gel o jabón',
              image: 'dispensador-jabon.png',
              imageAlt: 'Dispensador blanco de jabón para manos',
            },
          ],
        },
        {
          id: 'carritos',
          name: 'Carritos y avisos',
          items: [
            {
              id: 'carrito-exprimidor',
              name: 'Carrito con exprimidor',
              image: 'cubo.png',
              imageAlt: 'Cubo amarillo con ruedas y exprimidor',
            },
            {
              id: 'caddy',
              name: 'Caddy organizador de limpieza',
              image: 'caddy.png',
              imageAlt: 'Caja organizadora gris con asa',
            },
            {
              id: 'aviso-piso-mojado',
              name: 'Aviso de piso mojado',
              image: 'aviso-piso-mojado.png',
              imageAlt: 'Ilustración de un aviso amarillo de precaución',
            },
          ],
        },
        {
          id: 'olores',
          name: 'Pastillas de olor',
          items: [
            {
              id: 'pastilla-desodorante',
              name: 'Pastilla desodorante',
              options: ['Canela', 'Vainilla'],
              image: 'pastillas.png',
              imageAlt: 'Pastillas desodorantes de canela y vainilla con gancho',
            },
            {
              id: 'rejilla-urinario',
              name: 'Rejilla con pastilla para urinario',
              image: 'rejilla-urinario.png',
              imageAlt: 'Rejilla blanca triangular con pastilla rosada',
            },
            {
              id: 'tapete-urinario',
              name: 'Tapete para urinario',
              image: 'tapete-urinario.png',
              imageAlt: 'Tapete redondo anaranjado para urinario',
            },
          ],
        },
        {
          id: 'oficina',
          name: 'Oficina',
          items: [
            {
              id: 'utiles-oficina',
              name: 'Útiles de oficina',
              description: 'Escribe en la nota qué necesitas.',
              image: 'utiles-oficina.png',
              imageAlt: 'Ilustración de lápices, cinta y notas adhesivas',
            },
          ],
        },
      ],
      steps: [
        { title: 'Arma tu lista', text: 'Agrega los productos y las cantidades que necesitas.' },
        { title: 'Recibe tu cotización', text: 'Te respondemos por WhatsApp con los precios.' },
        {
          title: 'Recibe en tu puerta',
          text: 'Entrega disponible un día después de que apruebes la cotización.',
        },
      ],
      note: 'Todos nuestros productos y precios están abiertos a negociación.',
    },
  },
  creditUrl: 'https://centrix.best/',
};
