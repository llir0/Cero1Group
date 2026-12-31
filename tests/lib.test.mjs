import assert from 'node:assert/strict';
import { test } from 'node:test';
import { cero1group } from '../src/clients/cero1group/config.ts';
import { demoBase } from '../src/clients/demo-base/config.ts';
import { demoRestaurante } from '../src/clients/demo-restaurante/config.ts';
import { parseConfig } from '../src/config/schema.ts';
import { isOpen, summarizeHours } from '../src/lib/hours.ts';
import { formatMoney, toCents } from '../src/lib/money.ts';
import { whatsappUrl } from '../src/lib/whatsapp.ts';
import { buildOrderMessage, buildQuoteMessage } from '../src/scripts/order.ts';

const lines = [
  { name: 'Arroz con pollo', quantity: 2, cents: 450 },
  { name: 'Chicha de tamarindo', quantity: 1, cents: 150 },
];

test('mensaje de delivery con el formato acordado', () => {
  const message = buildOrderMessage(
    lines,
    {
      customer: 'Ana',
      mode: 'delivery',
      zone: 'La Arena',
      address: 'casa verde al lado de la tienda',
      payment: 'Yappy',
    },
    '$',
  );
  assert.equal(
    message,
    `Hola, quiero hacer un pedido:
2 × Arroz con pollo — $9.00
1 × Chicha de tamarindo — $1.50
Subtotal: $10.50
Entrega: Delivery a La Arena
Referencia: casa verde al lado de la tienda
Pago: Yappy
Nombre: Ana`,
  );
});

test('retiro en local omite zona y dirección aunque se hayan llenado antes', () => {
  const message = buildOrderMessage(
    lines,
    { customer: 'José', mode: 'takeaway', zone: 'La Arena', address: 'x' },
    '$',
  );
  assert.match(message, /Entrega: Retiro en local\nNombre: José$/);
});

test('el enlace conserva acentos, símbolos y saltos de línea', () => {
  const text = 'Carimañola × 2 — B/. 2.50\n¿50 % & más? #1';
  assert.equal(new URL(whatsappUrl('50760000000', text)).searchParams.get('text'), text);
});

test('dinero: dos decimales, símbolo configurable y sin errores de redondeo', () => {
  assert.equal(formatMoney(toCents(1.1) * 3, '$'), '$3.30');
  assert.equal(formatMoney(123450, 'B/.'), 'B/. 1,234.50');
});

test('abierto o cerrado en hora de Panamá (UTC-5)', () => {
  const { days } = demoBase.hours;
  assert.equal(isOpen(days, new Date('2026-12-28T12:00:00Z')), true); // lunes 7:00
  assert.equal(isOpen(days, new Date('2026-12-28T11:59:00Z')), false);
  assert.equal(isOpen(days, new Date('2026-12-28T23:00:00Z')), false); // lunes 18:00
  assert.equal(isOpen(days, new Date('2026-12-27T17:00:00Z')), false); // domingo
});

test('horario que cierra después de medianoche', () => {
  const days = { ...demoBase.hours.days, sábado: { open: '18:00', close: '02:00' } };
  assert.equal(isOpen(days, new Date('2026-12-27T06:30:00Z')), true); // domingo 1:30 a. m.
  assert.equal(isOpen(days, new Date('2026-12-27T07:00:00Z')), false); // domingo 2:00 a. m.
});

test('resume días seguidos con el mismo horario', () => {
  assert.deepEqual(
    summarizeHours(demoBase.hours.days).map((l) => l.replace(/\u00a0/g, ' ')),
    ['Lunes a sábado: 7:00 a. m. a 6:00 p. m.', 'Domingo: Cerrado'],
  );
});

const withRestaurant = (change) => {
  const config = structuredClone(demoRestaurante);
  change(config.vertical.restaurant);
  return () => parseConfig('prueba', config);
};

test('la configuración inválida explica qué corregir', () => {
  const brand = (colors) => () =>
    parseConfig('prueba', { ...demoBase, brand: { ...demoBase.brand, ...colors } });
  assert.throws(brand({ primaryColor: '#FFD700' }), /Cambia brand\.primaryColor/);
  assert.throws(brand({ accentColor: '#808080' }), /Cambia brand\.accentColor/);
  assert.throws(
    withRestaurant((r) => r.dailySpecials.days.lunes.push('no-existe')),
    /No hay ningún plato con id "no-existe"/,
  );
  assert.throws(
    withRestaurant((r) => r.menuCategories[1].items.push(r.menuCategories[0].items[0])),
    /repetido/,
  );
  assert.throws(() => parseConfig('prueba', { ...demoRestaurante, vertical: {} }), /falta llenar/);
});

test('mensaje de cotización: sin precios y sin las líneas vacías', () => {
  const message = buildQuoteMessage(
    [
      { name: 'Bolsa negra para basura, 18 × 18', quantity: 3 },
      { name: 'Cloro', quantity: 1 },
    ],
    { customer: 'Ana', company: 'Hotel Sol', address: '', note: '' },
  );
  assert.equal(
    message,
    `Hola, quiero una cotización:
3 × Bolsa negra para basura, 18 × 18
1 × Cloro
Empresa: Hotel Sol
Nombre: Ana`,
  );
});

test('la configuración de Cero1Group es válida y una distribuidora sin catálogo no', () => {
  assert.equal(parseConfig('cero1group', cero1group).location, undefined);
  assert.throws(
    () => parseConfig('x', { ...cero1group, vertical: undefined }),
    /vertical\.distributor/,
  );
});
