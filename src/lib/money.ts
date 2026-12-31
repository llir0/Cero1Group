// También se usa en el navegador. Los montos se suman en centavos para evitar errores de redondeo.

export const toCents = (price: number) => Math.round(price * 100);

const number = new Intl.NumberFormat('es-PA', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

/** (900, "$") → "$9.00"; (900, "B/.") → "B/. 9.00" */
export const formatMoney = (cents: number, symbol: string) =>
  `${symbol}${symbol.endsWith('.') ? ' ' : ''}${number.format(cents / 100)}`;
