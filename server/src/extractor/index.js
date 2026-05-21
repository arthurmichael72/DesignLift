import puppeteer from 'puppeteer';
import { normalizeToHex } from '../utils/colorUtils.js';
import { normalizeFontFamily, mergeByTolerance } from '../utils/deduplicator.js';
import { extractColors } from './colorExtractor.js';
import { extractTypography } from './typographyExtractor.js';
import { extractSpacing } from './spacingExtractor.js';
import { extractShadows } from './shadowExtractor.js';
import { extractBorders } from './borderExtractor.js';
import { extractBreakpoints } from './breakpointExtractor.js';
import { extractStructure } from './structureExtractor.js';

let browser;

const getBrowser = async () => {
  let isConnected = false;
  try {
    isConnected = browser && typeof browser.isConnected === 'function' && browser.isConnected();
  } catch (e) {
    isConnected = false;
  }

  if (!isConnected) {
    browser = await puppeteer.launch({
      headless: true,
      args: ['--no-sandbox', '--disable-setuid-sandbox']
    });
  }
  return browser;
};

export const orchestrateExtraction = async (url) => {
  const currentBrowser = await getBrowser();
  const page = await currentBrowser.newPage();
  
  try {
    await page.setUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/119.0.0.0 Safari/537.36');
    await page.setViewport({ width: 1440, height: 900 });

    const response = await page.goto(url, {
      waitUntil: 'networkidle2',
      timeout: 30000
    });

    if (!response || !response.ok()) {
      const status = response ? response.status() : 'Unknown';
      if (status === 403 || status === 401) {
        throw new Error(`The site blocked access (Status ${status})`);
      }
      throw new Error(`Failed to load page: ${status}`);
    }

    // Check for Cloudflare or common bot protection markers
    const content = await page.content();
    if (content.includes('cf-browser-verification') || content.includes('Cloudflare')) {
      throw new Error('Blocked by Cloudflare bot protection');
    }

    const title = await page.title();
    const elementCount = await page.evaluate(() => document.querySelectorAll('*').length);
    const isTruncated = elementCount > 3000;

    // Run extractors in the page context
    const rawTokens = await page.evaluate(() => {
      const results = {};
      const els = Array.from(document.querySelectorAll('*')).slice(0, 3000);
      const skipTags = ['SCRIPT', 'STYLE', 'NOSCRIPT', 'SVG'];
      
      const colors = { backgrounds: {}, text: {}, interactive: {}, borders: {}, accents: {} };
      const typography = { families: {}, scale: {} };
      const spacing = { values: {}, rootFontSize: '16px' };
      const shadows = { box: {}, text: {} };
      const borders = { radii: {}, widths: {} };
      
      const rootFS = parseFloat(window.getComputedStyle(document.documentElement).fontSize) || 16;
      spacing.rootFontSize = rootFS + 'px';

      els.forEach(el => {
        if (skipTags.includes(el.tagName)) return;
        const style = window.getComputedStyle(el);
        const tag = el.tagName.toLowerCase();

        // Colors
        const colorProps = [
          { p: 'color', c: 'text' },
          { p: 'backgroundColor', c: 'backgrounds' },
          { p: 'borderColor', c: 'borders' }
        ];
        colorProps.forEach(cp => {
          const v = style[cp.p];
          if (v && v !== 'rgba(0, 0, 0, 0)' && v !== 'transparent') {
            const isInt = ['a', 'button', 'input'].includes(tag);
            let cat = isInt ? 'interactive' : cp.c;
            if (cp.p === 'backgroundColor' && ['body', 'main', 'section'].includes(tag)) cat = 'backgrounds';
            colors[cat][v] = (colors[cat][v] || 0) + 1;
          }
        });

        // Typography
        if (el.innerText && el.innerText.trim()) {
          const f = style.fontFamily;
          const s = style.fontSize;
          if (f) typography.families[f] = (typography.families[f] || 0) + 1;
          if (s) {
            if (!typography.scale[s]) typography.scale[s] = { count: 0, w: {}, lh: {} };
            typography.scale[s].count++;
            typography.scale[s].w[style.fontWeight] = (typography.scale[s].w[style.fontWeight] || 0) + 1;
            typography.scale[s].lh[style.lineHeight] = (typography.scale[s].lh[style.lineHeight] || 0) + 1;
          }
        }

        // Spacing
        ['marginTop', 'paddingTop'].forEach(p => {
          const v = style[p];
          if (v && v !== '0px' && v !== 'auto') spacing.values[v] = (spacing.values[v] || 0) + 1;
        });

        // Shadows
        const bs = style.boxShadow;
        if (bs && bs !== 'none') shadows.box[bs] = (shadows.box[bs] || 0) + 1;

        // Borders
        const br = style.borderRadius;
        if (br && br !== '0px') borders.radii[br] = (borders.radii[br] || 0) + 1;
      });

      return { colors, typography, spacing, shadows, borders };
    });

    // Breakpoints need access to stylesheets (can be handled in page.evaluate too)
    const breakpoints = await extractBreakpoints(page);
    const structure = await extractStructure(page);

    // Post-process tokens (Normalization, Labeling, Sanitizing)
    const tokens = {
      colors: {},
      typography: { families: [], scale: [] },
      spacing: { scale: [], baseFontSize: rawTokens.spacing.rootFontSize },
      shadows: { boxShadows: [], textShadows: [] },
      borders: { radii: [], widths: [] },
      breakpoints: breakpoints
    };

    // Color processing
    Object.keys(rawTokens.colors).forEach(cat => {
      tokens.colors[cat] = Object.entries(rawTokens.colors[cat])
        .map(([val, count]) => ({ value: normalizeToHex(val), count, original: val }))
        .filter(c => c.value)
        .sort((a, b) => b.count - a.count)
        .slice(0, 10);
    });

    // Typography processing
    tokens.typography.families = Object.entries(rawTokens.typography.families)
      .map(([val, count]) => ({ value: normalizeFontFamily(val), count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 3);
    
    tokens.typography.scale = Object.entries(rawTokens.typography.scale)
      .map(([size, data]) => {
        const topWeight = Object.entries(data.w).sort((a, b) => b[1] - a[1])[0]?.[0];
        const topLH = Object.entries(data.lh).sort((a, b) => b[1] - a[1])[0]?.[0];
        return { fontSize: size, fontWeight: topWeight, lineHeight: topLH, count: data.count };
      })
      .sort((a, b) => parseInt(a.fontSize) - parseInt(b.fontSize));

    // Spacing processing
    tokens.spacing.scale = Object.entries(rawTokens.spacing.values)
      .map(([val, count]) => ({ value: val, count }))
      .sort((a, b) => parseInt(a.value) - parseInt(b.value))
      .slice(0, 10);

    // Shadows
    tokens.shadows.boxShadows = Object.entries(rawTokens.shadows.box)
       .map(([val, count]) => ({ value: val, count }))
       .sort((a, b) => b.count - a.count)
       .slice(0, 5);

    // Borders
    tokens.borders.radii = Object.entries(rawTokens.borders.radii)
       .map(([val, count]) => ({ value: val, count }))
       .sort((a, b) => parseInt(a.value) - parseInt(b.value))
       .slice(0, 5);

    return {
      meta: {
        url,
        title,
        extractedAt: new Date().toISOString(),
        elementCount,
        truncated: isTruncated
      },
      tokens,
      structure
    };

  } finally {
    if (page) await page.close();
  }
};
