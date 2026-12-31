import { formatMoney } from '../lib/money.ts';
import { whatsappUrl } from '../lib/whatsapp.ts';

export interface OrderLine {
  name: string;
  quantity: number;
  cents: number;
}
export interface OrderDetails {
  customer: string;
  mode: 'delivery' | 'takeaway';
  zone?: string;
  address?: string;
  payment?: string;
  note?: string;
}

const formatLine = ({ name, quantity, cents }: OrderLine, symbol: string) =>
  `${quantity} × ${name} — ${formatMoney(cents * quantity, symbol)}`;
const sum = (lines: OrderLine[]) => lines.reduce((total, l) => total + l.cents * l.quantity, 0);

export function buildOrderMessage(
  lines: OrderLine[],
  details: OrderDetails,
  symbol: string,
): string {
  const { customer, mode, zone, address, payment, note } = details;
  const delivery = mode === 'delivery';
  return [
    'Hola, quiero hacer un pedido:',
    ...lines.map((line) => formatLine(line, symbol)),
    `Subtotal: ${formatMoney(sum(lines), symbol)}`,
    `Entrega: ${delivery ? `Delivery${zone ? ` a ${zone}` : ''}` : 'Retiro en local'}`,
    delivery && address && `Referencia: ${address}`,
    payment && `Pago: ${payment}`,
    note && `Nota: ${note}`,
    `Nombre: ${customer}`,
  ]
    .filter(Boolean)
    .join('\n');
}

/** Cotización: solo nombres y cantidades, porque los precios los envía el negocio. */
export function buildQuoteMessage(
  lines: Pick<OrderLine, 'name' | 'quantity'>[],
  { customer, company, address, note }: Record<'customer' | 'company' | 'address' | 'note', string>,
): string {
  return [
    'Hola, quiero una cotización:',
    ...lines.map((line) => `${line.quantity} × ${line.name}`),
    company && `Empresa: ${company}`,
    address && `Entregar en: ${address}`,
    note && `Nota: ${note}`,
    `Nombre: ${customer}`,
  ]
    .filter(Boolean)
    .join('\n');
}

const STORAGE_KEY = 'centrix-pedido';
const MAX_QUANTITY = 99;

export function initOrder() {
  const $ = <T extends HTMLElement>(selector: string) => document.querySelector<T>(selector)!;
  const panel = $('[data-order]');
  const dialog = $<HTMLDialogElement>('[data-order-dialog]');
  const form = $<HTMLFormElement>('[data-order-form]');
  const live = $('[data-order-live]');
  const { phone, symbol, minimum } = panel.dataset as Record<string, string>;
  const quote = 'quote' in panel.dataset;
  const page = document.documentElement;

  // Un mismo plato puede salir en el menú y en los platos del día.
  const dishes = [...document.querySelectorAll<HTMLElement>('[data-dish]')].filter((dish) => {
    const day = dish.closest<HTMLElement>('[data-special-day]')?.dataset.specialDay;
    return !day || day === page.dataset.today;
  });
  const catalog = new Map(
    dishes.map((d) => [
      d.dataset.dish!,
      { name: d.dataset.name!, cents: Number(d.dataset.cents ?? 0) },
    ]),
  );
  const cart = new Map<string, number>();

  // Solo se guardan ids y cantidades: los precios y la disponibilidad salen siempre de la página.
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}');
    for (const [id, quantity] of Object.entries(saved)) {
      if (catalog.has(id) && Number.isInteger(quantity) && Number(quantity) > 0) {
        cart.set(id, Math.min(Number(quantity), MAX_QUANTITY));
      }
    }
  } catch {
    // Almacenamiento bloqueado o dañado: el pedido empieza vacío.
  }

  const getLines = (): OrderLine[] =>
    [...cart].map(([id, quantity]) => ({ ...catalog.get(id)!, quantity }));

  function render() {
    const lines = getLines();
    const count = lines.reduce((total, l) => total + l.quantity, 0);
    const noun = quote ? 'producto' : 'plato';
    const countText = `${count} ${noun}${count === 1 ? '' : 's'}`;
    const subtotal = quote ? '' : formatMoney(sum(lines), symbol!);

    for (const dish of dishes) {
      const quantity = cart.get(dish.dataset.dish!) ?? 0;
      dish.querySelector('[data-quantity]')!.textContent = String(quantity);
      dish.querySelector('.quantity')!.toggleAttribute('data-empty', !quantity);
    }
    page.toggleAttribute('data-has-order', count > 0);
    $('[data-order-count]').textContent = countText;
    document.querySelectorAll('[data-order-subtotal]').forEach((el) => (el.textContent = subtotal));
    $('[data-order-lines]').replaceChildren(
      ...lines.map((line) => {
        const li = document.createElement('li');
        li.textContent = quote ? `${line.quantity} × ${line.name}` : formatLine(line, symbol!);
        return li;
      }),
    );
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(Object.fromEntries(cart)));
    } catch {
      // Sin almacenamiento el pedido funciona igual, pero no sobrevive a una recarga.
    }
    return quote ? `Total: ${countText}` : `Total: ${countText}, ${subtotal}`;
  }

  /** El plato agregado vuela hasta el pedido. Es adorno: el aviso accesible va en `live`. */
  function celebrate(dish: HTMLElement, add: HTMLElement) {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const bump = { scale: [1, 1.5, 1] };
    dish.querySelector('[data-quantity]')!.animate(bump, 300);
    const from = add.getBoundingClientRect();
    const to = $('[data-order-count]').getBoundingClientRect();
    const dot = document.createElement('span');
    dot.className = 'order-dot';
    dot.style.left = `${from.left + from.width / 2 - 14}px`;
    dot.style.top = `${from.top + from.height / 2 - 14}px`;
    document.body.append(dot);
    const x = to.left - from.left;
    const y = to.top - from.top;
    dot.animate(
      { translate: ['0 0', `${x / 2}px ${y / 2 - 90}px`, `${x}px ${y}px`], scale: [1, 1.3, 0.4] },
      { duration: 550, easing: 'ease-in' },
    ).onfinish = () => {
      dot.remove();
      $('[data-order-count]').parentElement!.animate({ scale: [1, 1.12, 1] }, 250);
    };
  }

  for (const dish of dishes) {
    const id = dish.dataset.dish!;
    const add = dish.querySelector<HTMLButtonElement>('[data-add]')!;
    const change = (delta: number) => {
      const quantity = Math.min((cart.get(id) ?? 0) + delta, MAX_QUANTITY);
      if (quantity > 0) cart.set(id, quantity);
      else {
        cart.delete(id);
        add.focus(); // El botón "−" desaparece al llegar a cero.
      }
      const total = render();
      if (delta > 0) celebrate(dish, add);
      live.textContent = `${quantity > 0 ? quantity : 'Ningún'} ${dish.dataset.name}. ${total}`;
    };
    add.addEventListener('click', () => change(1));
    dish.querySelector('[data-remove]')!.addEventListener('click', () => change(-1));
  }

  /* ---------- Resumen ---------- */

  const field = (name: string) =>
    String(new FormData(form).get(name) ?? '')
      .replace(/\s+/g, ' ')
      .trim();

  function updateMode() {
    if (quote) return;
    const delivery = field('mode') === 'delivery';
    $('[data-delivery-fields]').hidden = !delivery;
    const missing = Number(minimum) - sum(getLines());
    const warning = $('[data-minimum-warning]');
    warning.hidden = !(delivery && missing > 0);
    warning.textContent = `El pedido mínimo para delivery es ${formatMoney(Number(minimum), symbol!)}. Te faltan ${formatMoney(missing, symbol!)}.`;
  }

  function showError(name: string, invalid: boolean) {
    $(`#error-${name}`).hidden = !invalid;
    form
      .querySelectorAll(`[name="${name}"]`)
      .forEach((el) => el.setAttribute('aria-invalid', String(invalid)));
    return invalid;
  }

  $('[data-order-review]').addEventListener('click', () => {
    updateMode();
    $('[data-order-sent]').textContent = '';
    dialog.showModal();
  });
  $('[data-order-close]').addEventListener('click', () => dialog.close());
  const askClear = (asking: boolean) => {
    $('[data-order-confirm]').hidden = !asking;
    $('[data-order-actions]').hidden = asking;
  };
  $('[data-order-clear]').addEventListener('click', () => {
    askClear(true);
    $('[data-order-clear-no]').focus(); // La opción que no borra nada.
    $('[data-order-confirm]').scrollIntoView({ block: 'nearest' });
  });
  $('[data-order-clear-no]').addEventListener('click', () => {
    askClear(false);
    $('[data-order-clear]').focus();
  });
  dialog.addEventListener('close', () => askClear(false));
  $('[data-order-clear-yes]').addEventListener('click', async () => {
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const exits = [...$('[data-order-lines]').children].map((line, i) =>
        line.animate(
          { opacity: [1, 0], translate: ['0 0', '3rem 0'] },
          { duration: 220, delay: Math.min(i, 6) * 45, easing: 'ease-in', fill: 'both' },
        ),
      );
      await Promise.all(exits.map((exit) => exit.finished));
    }
    cart.clear();
    render();
    dialog.close();
    live.textContent = quote ? 'Lista vacía' : 'Pedido vacío';
    $('#contenido').focus({ preventScroll: true });
  });
  form.addEventListener('change', (e) => {
    const { name } = e.target as HTMLInputElement;
    if (name === 'mode') updateMode();
    if ((name === 'mode' || name === 'customer') && field(name)) showError(name, false);
  });
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const required = quote ? ['customer'] : ['customer', 'mode'];
    const invalid = required.filter((name) => showError(name, !field(name)));
    if (invalid.length) {
      form.querySelector<HTMLElement>(`[name="${invalid[0]}"]`)!.focus();
      return;
    }
    const message = quote
      ? buildQuoteMessage(getLines(), {
          customer: field('customer'),
          company: field('company'),
          address: field('address'),
          note: field('note'),
        })
      : buildOrderMessage(
          getLines(),
          {
            customer: field('customer'),
            mode: field('mode') as OrderDetails['mode'],
            zone: field('zone'),
            address: field('address'),
            payment: field('payment'),
            note: field('note'),
          },
          symbol!,
        );
    window.open(whatsappUrl(phone!, message), '_blank', 'noopener');
    $('[data-order-sent]').textContent =
      `Abrimos WhatsApp con ${quote ? 'tu lista escrita' : 'tu pedido escrito'}. Toca enviar allí para que nos llegue.`;
  });

  render();
}
