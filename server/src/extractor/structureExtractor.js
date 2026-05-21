/**
 * Structure Extractor
 * Extracts semantic structure, layout patterns, and content summaries from the DOM
 */

export const extractStructure = async (page) => {
  return await page.evaluate(() => {
    const results = {
      meta: {},
      navigation: {},
      sections: [],
      footer: {},
      page: {}
    };

    // 1. Metadata
    results.meta = {
      title: document.title,
      description: document.querySelector('meta[name="description"]')?.content || '',
      themeColor: document.querySelector('meta[name="theme-color"]')?.content || '',
      ogImage: document.querySelector('meta[property="og:image"]')?.content || ''
    };

    // 2. Navigation
    const nav = document.querySelector('nav') || document.querySelector('header');
    if (nav) {
      const links = Array.from(nav.querySelectorAll('a')).slice(0, 10);
      const logo = nav.querySelector('img, svg');
      const style = window.getComputedStyle(nav);
      
      results.navigation = {
        position: style.position,
        hasLogo: !!logo,
        logoAlt: logo?.getAttribute('alt') || '',
        items: links.map(l => ({ text: l.textContent?.trim() || '', href: l.getAttribute('href') || '#' })),
        ctaButton: Array.from(nav.querySelectorAll('a, button'))
          .find(el => el.textContent?.trim().length > 2 && (el.classList.contains('btn') || el.classList.contains('button') || el.tagName === 'BUTTON'))
          ?.textContent?.trim() || ''
      };
    }

    // 3. Sections
    const sectionSelectors = ['main > section', 'main > div', 'body > section', 'header', 'footer'];
    let sectionElements = Array.from(document.querySelectorAll(sectionSelectors.join(', ')));
    
    // If no explicit sections, try direct children of main or body
    if (sectionElements.length < 3) {
      const container = document.querySelector('main') || document.body;
      sectionElements = Array.from(container.children).filter(el => {
        const style = window.getComputedStyle(el);
        return style.display === 'block' || style.display === 'flex' || style.display === 'grid';
      }).slice(0, 8);
    }

    results.sections = sectionElements.map(section => {
      const style = window.getComputedStyle(section);
      const rect = section.getBoundingClientRect();
      
      return {
        tag: section.tagName.toLowerCase(),
        id: section.id || '',
        classes: Array.from(section.classList).slice(0, 3),
        headings: Array.from(section.querySelectorAll('h1, h2, h3, h4, h5, h6'))
          .map(h => ({ level: parseInt(h.tagName[1]), text: h.textContent?.trim() || '' }))
          .slice(0, 5),
        paragraphs: Array.from(section.querySelectorAll('p'))
          .map(p => p.textContent?.trim().substring(0, 100) + '...')
          .slice(0, 3),
        images: Array.from(section.querySelectorAll('img'))
          .map(img => ({ alt: img.alt || '', width: img.naturalWidth || img.width, height: img.naturalHeight || img.height }))
          .slice(0, 3),
        buttons: Array.from(section.querySelectorAll('button, a.btn, a.button'))
          .map(b => ({ text: b.textContent?.trim() || '' }))
          .slice(0, 5),
        layout: {
          display: style.display,
          flexDirection: style.flexDirection,
          justifyContent: style.justifyContent,
          alignItems: style.alignItems,
          gap: style.gap
        },
        background: {
          type: style.backgroundImage !== 'none' ? 'image/gradient' : 'solid',
          value: style.backgroundColor
        },
        dimensions: { width: rect.width, height: rect.height },
        spacing: { paddingTop: style.paddingTop, paddingBottom: style.paddingBottom }
      };
    });

    // 4. Footer
    const footer = document.querySelector('footer');
    if (footer) {
      const style = window.getComputedStyle(footer);
      results.footer = {
        text: footer.textContent?.substring(0, 200).trim() || '',
        layout: { display: style.display },
        background: style.backgroundColor
      };
    }

    // 5. Overall Page
    results.page = {
      totalHeight: document.documentElement.scrollHeight,
      bodyBackground: window.getComputedStyle(document.body).backgroundColor,
      containerMaxWidth: Array.from(document.querySelectorAll('*'))
        .find(el => {
          const s = window.getComputedStyle(el);
          return s.maxWidth !== 'none' && parseInt(s.maxWidth) > 800;
        })?.style.maxWidth || 'none'
    };

    return results;
  });
};
