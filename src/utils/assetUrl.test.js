/*
Program name : assetUrl.test.js
Description  : Check public asset paths and router prefixes on both hosts.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
*/

import { it, expect } from 'vitest'
import { assetUrl, routerBasename } from './assetUrl'

// Assets always resolve under the deployment prefix, including on deep links.
it('prefixes a relative asset on Pages', () => expect(assetUrl('gallery/a.webp', '/portfolio/')).toBe('/portfolio/gallery/a.webp'))
it('normalizes an absolute asset on Pages', () => expect(assetUrl('/gallery/a.webp', '/portfolio/')).toBe('/portfolio/gallery/a.webp'))
it('serves assets from the root on Vercel', () => expect(assetUrl('gallery/a.webp', '/')).toBe('/gallery/a.webp'))
it('drops the trailing slash in a repository basename', () => expect(routerBasename('/portfolio/')).toBe('/portfolio'))
it('keeps the root router basename', () => expect(routerBasename('/')).toBe('/'))
