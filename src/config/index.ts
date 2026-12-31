import { cero1group } from '../clients/cero1group/config.ts';
import { demoBase } from '../clients/demo-base/config.ts';
import { demoRestaurante } from '../clients/demo-restaurante/config.ts';
import { parseConfig, type SiteConfigInput } from './schema.ts';

/** Registra aquí cada cliente nuevo. La clave es el valor de SITE_CLIENT y el nombre de su carpeta en src/clients. */
const clients: Record<string, SiteConfigInput> = {
  'demo-base': demoBase,
  'demo-restaurante': demoRestaurante,
  cero1group,
};

export const clientId = process.env.SITE_CLIENT || 'cero1group';

const input = clients[clientId];
if (!input) {
  throw new Error(
    `SITE_CLIENT="${clientId}" no existe. Clientes registrados: ${Object.keys(clients).join(', ')}`,
  );
}

export const site = parseConfig(clientId, input);

/** Datos del menú; undefined si el cliente no es un restaurante. */
export const restaurant =
  site.business.type === 'restaurante' ? site.vertical?.restaurant : undefined;

/** Catálogo sin precios; undefined si el cliente no es una distribuidora. */
export const distributor =
  site.business.type === 'distribuidora' ? site.vertical?.distributor : undefined;
