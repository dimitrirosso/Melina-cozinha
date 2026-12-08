import test from 'node:test';
import assert from 'node:assert/strict';
import { MENU_CATEGORIES } from '../data/menu';
import {
  buildGoogleMapsDirectionsUrl,
  buildWhatsAppUrl,
  countConfirmedDishes,
  formatMenuPrice,
  getVisibleMenuCategories,
} from './links';

test('buildWhatsAppUrl targets official number with encoded contextual message', () => {
  const reservationUrl = buildWhatsAppUrl('reservation');
  assert.ok(reservationUrl.startsWith('https://wa.me/5551999698110?text='));
  assert.ok(
    decodeURIComponent(reservationUrl).includes(
      'Olá! Gostaria de consultar a disponibilidade para fazer uma reserva no Melina Cozinha e Vinho.'
    )
  );

  const menuUrl = buildWhatsAppUrl('menu');
  assert.ok(
    decodeURIComponent(menuUrl).includes(
      'Olá! Gostaria de obter mais informações sobre o cardápio do Melina.'
    )
  );
});

test('buildGoogleMapsDirectionsUrl encodes official Santa Cruz do Sul address', () => {
  const url = buildGoogleMapsDirectionsUrl();
  assert.ok(url.startsWith('https://www.google.com/maps/dir/?api=1&destination='));
  assert.ok(decodeURIComponent(url).includes('Rua Borges de Medeiros, 534'));
  assert.ok(decodeURIComponent(url).includes('96810-130'));
});

test('formatMenuPrice preserves confirmed integer prices and pending confirmation labels', () => {
  assert.equal(formatMenuPrice(75), 'R$ 75');
  assert.equal(formatMenuPrice(105), 'R$ 105');
  assert.equal(formatMenuPrice(null, 'A confirmar'), 'A confirmar');
  assert.equal(formatMenuPrice(null), 'Consulte');
});

test('MENU_CATEGORIES has exact verified item counts and keeps unconfirmed data uninvented', () => {
  const counts = Object.fromEntries(MENU_CATEGORIES.map((c) => [c.id, c.items.length]));
  assert.deepEqual(counts, {
    files: 8,
    carnes: 5,
    entrecot: 2,
    peixes: 6,
    sobremesas: 0,
    cervejas: 8,
  });

  assert.equal(countConfirmedDishes(), 21);

  const files = MENU_CATEGORIES.find((c) => c.id === 'files')!;
  assert.equal(files.items[0].description, null);
  assert.equal(files.items[0].descriptionPending, true);
  assert.equal(files.items[1].description, null);
  assert.equal(files.items[1].descriptionPending, true);

  const peixes = MENU_CATEGORIES.find((c) => c.id === 'peixes')!;
  const pirarucu = peixes.items.find((item) => item.id === 'pirarucu')!;
  assert.equal(pirarucu.price, null);
  assert.equal(pirarucu.priceNote, 'A confirmar');

  const cervejas = MENU_CATEGORIES.find((c) => c.id === 'cervejas')!;
  assert.ok(cervejas.items.every((beer) => beer.price === null));
});

test('getVisibleMenuCategories filters single tab or returns full menu', () => {
  const single = getVisibleMenuCategories('peixes', false);
  assert.equal(single.length, 1);
  assert.equal(single[0].id, 'peixes');

  const all = getVisibleMenuCategories('peixes', true);
  assert.equal(all.length, 6);
});
