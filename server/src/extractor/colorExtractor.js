// This file contains functions to be executed inside the browser page (page.evaluate)

export const extractColors = () => {
  const elements = document.querySelectorAll('*');
  const maxElements = 3000;
  const colorMap = {
    backgrounds: {},
    text: {},
    interactive: {},
    borders: {},
    accents: {}
  };

  const skipTags = ['SCRIPT', 'STYLE', 'NOSCRIPT'];
  let count = 0;

  for (const el of elements) {
    if (count++ > maxElements) break;
    if (skipTags.includes(el.tagName)) continue;

    const style = window.getComputedStyle(el);
    const tagName = el.tagName.toLowerCase();
    
    const props = [
      { name: 'color', category: 'text' },
      { name: 'backgroundColor', category: 'backgrounds' },
      { name: 'borderColor', category: 'borders' },
      { name: 'outlineColor', category: 'accents' },
      { name: 'fill', category: 'accents' },
      { name: 'stroke', category: 'accents' }
    ];

    // Refinement: If it's a button/link, prioritize interactive category
    const isInteractive = ['a', 'button', 'input', 'select'].includes(tagName);

    props.forEach(prop => {
      const value = style[prop.name];
      if (value && value !== 'rgba(0, 0, 0, 0)' && value !== 'transparent') {
        const category = isInteractive ? 'interactive' : (prop.name === 'color' ? 'text' : (prop.name === 'borderColor' ? 'borders' : 'accents'));
        // Special case for major background containers
        let finalCategory = category;
        if (prop.name === 'backgroundColor' && ['body', 'main', 'header', 'footer', 'nav', 'section'].includes(tagName)) {
           finalCategory = 'backgrounds';
        }

        if (!colorMap[finalCategory][value]) colorMap[finalCategory][value] = 0;
        colorMap[finalCategory][value]++;
      }
    });
  }

  return colorMap;
};
