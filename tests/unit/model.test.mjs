import test from 'node:test';
import assert from 'node:assert/strict';
import { currency, isLocale, locales, path, tr } from '../../src/lib/i18n.ts';
import { villas } from '../../src/lib/inventory.ts';
import { comparisonLimit, contentRoutes, findVillas, isUnavailable, parseSelection, shiftDay, stay, toggleSelection, validDay } from '../../src/lib/model.ts';

test('content has stable localized routes and unique properties', () => {
  assert.equal(villas.length, 12);
  assert.equal(new Set(contentRoutes).size, contentRoutes.length);
  for (const locale of locales) assert.equal(path(locale, 'villas/azure-cliff-residence'), `/${locale}/villas/azure-cliff-residence/`);
  assert.equal(isLocale('fr'), false);
  assert.equal(tr('az', ['Azərbaycan', 'Азербайджан', 'Azerbaijan']), 'Azərbaycan');
});

test('search matches translated destinations and accent-folded Azerbaijani', () => {
  assert.deepEqual(findVillas('az', new URLSearchParams('q=Qebele')).map(villa => villa.destination), ['gabala-highlands', 'gabala-highlands']);
  assert.deepEqual(findVillas('ru', new URLSearchParams('q=каспия&type=coastal')).map(villa => villa.slug), ['azure-cliff-residence', 'caspian-horizon-villa', 'horizon-glass-villa']);
});

test('catalog combines price, capacity, bedrooms, amenities, region and sort', () => {
  const result = findVillas('en', new URLSearchParams('type=coastal&min=800&max=1200&guests=8&beds=4&amenity=pool&amenity=sea&sort=low'));
  assert.deepEqual(result.map(villa => villa.price), [940, 980, 1180]);
  assert.equal(findVillas('en', new URLSearchParams('preference=secluded')).every(villa => villa.secluded), true);
  assert.equal(findVillas('en', new URLSearchParams('max=100')).length, 0);
});

test('collections and sorting select the right catalog order', () => {
  assert.equal(findVillas('en', new URLSearchParams(), 'signature').length, 4);
  assert.equal(findVillas('en', new URLSearchParams('sort=high'))[0].price, 1420);
  assert.equal(findVillas('en', new URLSearchParams('sort=capacity'))[0].guests, 12);
  assert.equal(findVillas('en', new URLSearchParams('sort=name'))[0].name, 'Aurelia Coast House');
});

test('saved selections reject legacy invalid IDs and remove duplicates', () => {
  const [id, other] = villas.map(item => item.slug);
  assert.deepEqual(parseSelection(JSON.stringify([id, id, 1, 'missing', other])), [id, other]);
  assert.deepEqual(parseSelection('corrupt-json'), []);
  assert.deepEqual(toggleSelection([id], id), []);
  assert.deepEqual(toggleSelection([], id), [id]);
});

test('comparison protects the three-property limit and still allows removal', () => {
  const ids = villas.map(villa => villa.slug);
  const three = parseSelection(JSON.stringify(ids), comparisonLimit);
  assert.equal(toggleSelection(three, ids[3], comparisonLimit), null);
  assert.deepEqual(toggleSelection(three, ids[1], comparisonLimit), [ids[0], ids[2]]);
});

test('price formatting uses AZN and zero fractional digits in every language', () => {
  for (const locale of locales) {
    const formatted = currency(locale, 900);
    assert.match(formatted, /900/);
    assert.match(formatted, /AZN|₼/);
    assert.doesNotMatch(formatted, /[.,]00/);
  }
});

test('stay validates calendar dates, past ranges, night limits and blackout crossings', () => {
  const villa = villas[0];
  const today = '2026-12-03';
  const calendar = Array.from({ length: 25 }, (_, index) => shiftDay(today, index));
  const available = calendar.find(day => !isUnavailable(day, villa.availabilitySeed));
  const blocked = calendar.find(day => day > available && isUnavailable(day, villa.availabilitySeed));
  assert.equal(validDay('2026-02-30'), false);
  assert.equal(validDay('2028-02-29'), true);
  assert.deepEqual(stay(villa, available, shiftDay(available, 1), today), { nights: 1, total: villa.price });
  assert.equal(stay(villa, available, shiftDay(blocked, 1), today), null);
  assert.equal(stay(villa, shiftDay(today, -1), today, today), null);
  assert.equal(stay(villa, today, shiftDay(today, 31), today), null);
  assert.equal(stay(villa, today, today, today), null);
});
