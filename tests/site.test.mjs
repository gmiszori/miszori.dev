import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { runInNewContext } from 'node:vm';
import { formatProjectDate } from '../src/utils/date.ts';

const output = new URL('../dist/', import.meta.url);
const readOutput = (path) => readFileSync(new URL(path, output), 'utf8');
const pages = [
  ['index.html', 'en', 'Gergő Miszori'],
  ['notes/my-investing-strategy/index.html', 'en', 'My Investment Strategy'],
  ['404.html', 'en', 'Page not found'],
  ['privacy/index.html', 'en', 'Privacy policy'],
  ['datenschutz/index.html', 'de', 'Datenschutzerklärung'],
  ['security/index.html', 'en', 'Security policy'],
];

for (const [path, lang, heading] of pages) {
  test(`${path}: accessible landmarks, locales and CSP-compatible scripts`, () => {
    const html = readOutput(path);
    assert.match(html, new RegExp(`<html[^>]* lang="${lang}"`));
    assert.equal([...html.matchAll(/<main(?:\s|>)/g)].length, 1);
    if (heading) assert.ok(html.includes(heading));
    assert.ok(html.includes('<script src="/theme-init.js"></script>'));
    for (const script of html.matchAll(
      /<script\b([^>]*)>([\s\S]*?)<\/script>/g
    )) {
      if (script[1].includes('type="application/ld+json"')) {
        assert.doesNotThrow(() => JSON.parse(script[2]));
        continue;
      }
      assert.match(script[1], /\bsrc="/);
      assert.equal(script[2].trim(), '');
      const src = script[1].match(/\bsrc="([^"]+)"/)[1];
      if (src.startsWith('/')) assert.ok(readOutput(src.slice(1)).length > 0);
      else
        assert.equal(
          new URL(src).origin,
          'https://static.cloudflareinsights.com'
        );
    }
  });
}

test('CSP forbids executable inline scripts, base URLs, objects and forms', () => {
  const headers = readOutput('_headers');
  assert.match(
    headers,
    /script-src 'self' https:\/\/static\.cloudflareinsights\.com;/
  );
  for (const directive of [
    'script-src-attr',
    'base-uri',
    'object-src',
    'form-action',
    'frame-ancestors',
  ]) {
    assert.ok(headers.includes(`${directive} 'none';`));
  }
});

for (const [saved, dark, expected, blocked] of [
  ['light', true, 'light', false],
  ['dark', false, 'dark', false],
  [null, true, 'dark', false],
  [null, false, 'light', false],
  ['invalid', false, 'light', false],
  [null, true, 'dark', true],
  [null, false, 'light', true],
]) {
  test(`theme initialization: saved=${saved}, dark=${dark}, blocked=${blocked}`, () => {
    let actual;
    let bar;
    runInNewContext(readOutput('theme-init.js'), {
      localStorage: {
        getItem() {
          if (blocked) throw new Error('Storage unavailable');
          return saved;
        },
      },
      window: { matchMedia: () => ({ matches: dark }) },
      document: {
        documentElement: {
          setAttribute(name, value) {
            assert.equal(name, 'data-theme');
            actual = value;
          },
        },
        querySelector: () => ({
          setAttribute(name, value) {
            assert.equal(name, 'content');
            bar = value;
          },
        }),
      },
    });
    assert.equal(actual, expected);
    assert.equal(bar, expected === 'dark' ? '#000000' : '#ffffff');
  });
}

for (const blocked of [false, true]) {
  test(`theme toggle remains functional with storage blocked=${blocked}`, () => {
    const html = readOutput('index.html');
    const bundle = [
      ...html.matchAll(/<script\b[^>]*src="(\/_astro\/[^"]+)"/g),
    ][0][1];
    let theme = 'dark';
    let saved;
    let click;
    let pressed;
    let bar;
    runInNewContext(readOutput(bundle.slice(1)), {
      document: {
        getElementById: () => ({
          addEventListener: (_, handler) => {
            click = handler;
          },
          setAttribute: (name, value) => {
            assert.equal(name, 'aria-pressed');
            pressed = value;
          },
        }),
        documentElement: {
          getAttribute: () => theme,
          setAttribute: (_, value) => {
            theme = value;
          },
        },
        querySelector: () => ({
          setAttribute: (_, value) => {
            bar = value;
          },
        }),
      },
      localStorage: {
        setItem(_, value) {
          if (blocked) throw new Error('Storage unavailable');
          saved = value;
        },
      },
    });
    assert.equal(pressed, 'true');
    click();
    assert.equal(theme, 'light');
    assert.equal(pressed, 'false');
    assert.equal(bar, '#ffffff');
    if (!blocked) assert.equal(saved, 'light');
    click();
    assert.equal(theme, 'dark');
    assert.equal(pressed, 'true');
    assert.equal(bar, '#000000');
  });
}

test('English is the only locale', () => {
  const html = readOutput('index.html');
  assert.ok(html.includes('<meta property="og:locale" content="en_US"'));
  assert.ok(!html.includes('hreflang'));
  assert.ok(!html.includes('og:locale:alternate'));
});

test('pages share the large social preview image', () => {
  const html = readOutput('notes/my-investing-strategy/index.html');
  assert.ok(html.includes('content="https://miszori.dev/og-image.png"'));
  assert.ok(html.includes('content="summary_large_image"'));
  assert.ok(!html.includes('hreflang'));
  assert.ok(readFileSync(new URL('og-image.png', output)).length > 0);
});

test('404 page is not indexed or listed in the sitemap', () => {
  assert.ok(readOutput('404.html').includes('content="noindex"'));
  assert.ok(!readOutput('sitemap-0.xml').includes('404'));
});

test('every page links to both policies, and the privacy policy to its German version', () => {
  for (const [path] of pages) {
    assert.ok(readOutput(path).includes('href="/privacy/"'), path);
    assert.ok(readOutput(path).includes('href="/security/"'), path);
  }
  assert.ok(readOutput('privacy/index.html').includes('href="/datenschutz/"'));
  assert.ok(
    readOutput('datenschutz/index.html').includes(
      '<meta property="og:locale" content="de_CH"'
    )
  );
});

// RFC 9116 wants Expires less than a year ahead, so this fails once it needs renewing.
test('security.txt points to the policy and has not expired', () => {
  const txt = readOutput('.well-known/security.txt');
  assert.match(txt, /^Contact: mailto:gergo@miszori\.dev$/m);
  assert.match(txt, /^Policy: https:\/\/miszori\.dev\/security\/$/m);
  assert.match(txt, /^Canonical: https:\/\/miszori\.dev\/\.well-known\/security\.txt$/m);
  const expires = new Date(txt.match(/^Expires: (.+)$/m)[1]);
  assert.ok(expires > new Date(), 'security.txt has expired; set a new Expires date');
  assert.ok(readOutput('security/index.html').includes('mailto:gergo@miszori.dev'));
});

test('legacy locale routes redirect permanently', () => {
  const redirects = readOutput('_redirects');
  for (const from of [
    '/en',
    '/en/projects',
    '/de',
    '/de/projects',
    '/hu',
    '/hu/projects',
  ]) {
    assert.match(redirects, new RegExp(`^${from}\\s+/\\S*\\s+301$`, 'm'));
  }
});

test('the old projects page and its notes redirect permanently', () => {
  const redirects = readOutput('_redirects');
  assert.match(redirects, /^\/projects\s+\/#projects\s+301$/m);
  assert.match(redirects, /^\/projects\/\s+\/#projects\s+301$/m);
  assert.match(redirects, /^\/projects\/\*\s+\/notes\/:splat\s+301$/m);
  assert.throws(() => readOutput('projects/index.html'));
});

test('every project shows as a sheet in its palette colour, with a preview image', () => {
  const html = readOutput('index.html');
  for (const [id, color] of [
    ['mensa', 'green'],
    ['canis', 'indigo'],
    ['vault', 'blue'],
    ['amoeba', 'orange'],
  ]) {
    assert.match(html, new RegExp(`class="[^"]*sheet--${color}`));
    assert.ok(readFileSync(new URL(`og/${id}.png`, output)).length > 0);
  }
});

test('projects appear in their set order, with CANIS second and archived', () => {
  const html = readOutput('index.html');
  const order = ['mensa', 'canis', 'vault', 'amoeba'].map((id) =>
    html.indexOf(`href="https://${id}.miszori.dev"`)
  );
  assert.ok(order.every((i) => i >= 0), String(order));
  assert.deepEqual([...order].sort((x, y) => x - y), order);
  assert.match(html, /<h3 class="sheet-title"[^>]*>CANIS<\/h3>\s*<span class="sheet-status"[^>]*>archived<\/span>/);
});

test('four projects sit in a 2×2 grid instead of leaving a near-empty row', () => {
  const html = readOutput('index.html');
  const sheets = [...html.matchAll(/class="sheet sheet--/g)].length;
  assert.equal(
    /<ul class="sheets sheets--square"/.test(html),
    sheets === 4,
    `${sheets} projects`
  );
});

test('project dates are ISO, in UTC, and empty when missing', () => {
  assert.equal(formatProjectDate(), '');
  assert.equal(
    formatProjectDate(new Date('2026-01-01T00:30:00+02:00')),
    '2025-12-31'
  );
});

test('notes are marked as articles; other pages as the website', () => {
  const note = readOutput('notes/my-investing-strategy/index.html');
  assert.ok(note.includes('<meta property="og:type" content="article"'));
  assert.ok(note.includes('<meta property="article:published_time" content="2026-09-06'));
  const ld = JSON.parse(
    note.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]
  );
  const post = ld['@graph'].find((n) => n['@type'] === 'BlogPosting');
  assert.equal(post.headline, 'My Investment Strategy');
  assert.equal(post.datePublished.slice(0, 10), '2026-09-06');
  const home = readOutput('index.html');
  assert.ok(home.includes('<meta property="og:type" content="website"'));
  assert.ok(!home.includes('BlogPosting'));
});

test('every page has a skip link to <main>, with the header outside it', () => {
  for (const [path] of pages) {
    const html = readOutput(path);
    assert.ok(html.includes('href="#content"'), path);
    assert.match(html, /<main id="content"/, path);
    if (html.includes('<header class="site-header')) {
      assert.ok(
        html.indexOf('<header class="site-header') < html.indexOf('<main'),
        path
      );
    }
  }
});

test('notes link back to the list at the end, under a header that slides back in on scroll up', () => {
  const note = readOutput('notes/my-investing-strategy/index.html');
  assert.equal([...note.matchAll(/href="\/#notes" class="tlink/g)].length, 1);
  assert.match(note, /<footer class="article-end"[^>]*><a href="\/#notes"/);
  assert.match(note, /<header class="site-header auto-hide/);
  assert.doesNotMatch(readOutput('index.html'), /auto-hide/);
});
