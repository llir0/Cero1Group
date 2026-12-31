import { distributor, restaurant } from '../config/index.ts';
import type { Restaurant } from '../config/schema.ts';
import type { Day } from './hours.ts';
import { toCents } from './money.ts';

type MenuItem = Restaurant['menuCategories'][number]['items'][number];
export type Dish = Omit<MenuItem, 'price'> & { cents: number };

const toDish = ({ price, ...item }: MenuItem): Dish => ({ ...item, cents: toCents(price) });

const dishCategories = (restaurant?.menuCategories ?? []).map((category) => ({
  ...category,
  items: category.items.map(toDish),
}));

/** Categorías del menú o del catálogo; solo una de las dos versiones está activa. */
export const categories = [
  ...dishCategories.map((c) => ({ ...c, dishes: c.items, products: [] })),
  ...(distributor?.categories ?? []).map((c) => ({ ...c, dishes: [], products: c.items })),
];

/** Platos de un día: los que apuntan al menú por id y los que solo existen ese día. */
export const specialsFor = (day: Day): Dish[] =>
  (restaurant?.dailySpecials.days[day] ?? []).map((special, i) =>
    typeof special === 'string'
      ? dishCategories.flatMap((c) => c.items).find((item) => item.id === special)!
      : toDish({ ...special, id: `especial-${day}-${i}`, tags: [], available: true }),
  );
