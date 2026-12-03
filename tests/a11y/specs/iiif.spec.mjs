// Every IIIF part on the fixture's components page draws what it is given, and says no
// error: each Viewer, the Slider, the Image and Scroll. An empty or failed part has
// nothing for axe or the keyboard walk to find, so they pass it either way. The page's
// Collection Viewer is given a site's own path (`/api/facet/…`), as the docs teach, which
// Clover reads as a URL only once Canopy has made it whole (`ui/src/iiif/iiif-content.js`).

import { expect, test } from '@playwright/test';
import { openPage } from '../lib/findings.mjs';
import { hasPage } from '../lib/sites.mjs';

test.use({ viewport: { width: 1280, height: 900 } });

const PAGE = '/components.html';

// Each part's placeholder, and what it holds once Clover has drawn it.
const PARTS = [
  ['viewer', '.clover-canvas'],
  ['slider', '.clover-items-item'],
  ['image', '.clover-canvas'],
  ['scroll', '.clover-canvas'],
];

test(`IIIF on ${PAGE}: each part draws what it is given, with no error`, async ({ page }, testInfo) => {
  test.skip(!hasPage(testInfo.project.name, PAGE), 'Not a page of this site');
  await openPage(page, PAGE);
  for (const [part, drawn] of PARTS) {
    const placeholders = page.locator(`[data-canopy-${part}]`);
    const count = await placeholders.count();
    expect(count, `a ${part} on the page`).toBeGreaterThan(0);
    for (let index = 0; index < count; index += 1) {
      const placeholder = placeholders.nth(index);
      await placeholder.scrollIntoViewIfNeeded();
      await expect(placeholder.locator(drawn).first(), `${part} ${index + 1} draws`).toBeAttached();
      await expect(placeholder.getByRole('alert'), `${part} ${index + 1} says no error`).toHaveCount(0);
    }
  }
});

test(`IIIF on ${PAGE}: the Viewer given a site's own Collection path shows the Collection`, async ({ page }, testInfo) => {
  test.skip(!hasPage(testInfo.project.name, PAGE), 'Not a page of this site');
  await openPage(page, PAGE);
  // Clover's Collection line, the Collection's label over its members' pager.
  const collectionLine = '.clover-template-default-collection';
  const line = page.locator(`[data-canopy-viewer] ${collectionLine}`);
  await expect(line).toHaveCount(1);
  await expect(line).toContainText('Bicycles');
  const viewer = page.locator('[data-canopy-viewer]').filter({ has: page.locator(collectionLine) });
  await expect(viewer.locator('.clover-canvas').first()).toBeAttached();
});
