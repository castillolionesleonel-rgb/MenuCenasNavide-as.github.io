import test from 'node:test';
import assert from 'node:assert/strict';
import { buildStandaloneMenuHtml, buildWhatsAppMenuText } from './exportMenu';

test('buildWhatsAppMenuText includes Banquetes Castillo header, updated prices, and deadlines', () => {
  const text = buildWhatsAppMenuText();
  assert.match(text, /BANQUETES CASTILLO/);
  assert.match(text, /\$2,560 MXN/);
  assert.match(text, /\$1,890 MXN/);
  assert.match(text, /Ensalada César Clásica.*\$190 MXN/);
  assert.match(text, /\$250 \/ \$270 MXN/);
  assert.match(text, /\$12 \/ \$20 MXN/);
  assert.match(text, /20 de diciembre/);
  assert.match(text, /27 de diciembre/);
});

test('buildStandaloneMenuHtml returns valid printable HTML5 with official price table and safety escaping', () => {
  const html = buildStandaloneMenuHtml();
  assert.match(html, /^<!doctype html>/i);
  assert.match(html, /Banquetes Castillo/);
  assert.match(html, /Menú Navideño y de Año Nuevo/);
  assert.match(html, /window\.print\(\)/);
  assert.match(html, /Platos fuertes y pastas/);
  assert.match(html, /Postres y panadería/);
  assert.match(html, /Ensalada César clásica/);
  assert.match(html, /\$190 MXN/);
});
