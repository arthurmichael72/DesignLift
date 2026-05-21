export const extractSpacing = () => {
  const elements = document.querySelectorAll('*');
  const maxElements = 3000;
  const spacingValues = {};
  
  const rootFontSize = parseFloat(window.getComputedStyle(document.documentElement).fontSize) || 16;
  
  const skipTags = ['SCRIPT', 'STYLE', 'NOSCRIPT'];
  let count = 0;

  for (const el of elements) {
    if (count++ > maxElements) break;
    if (skipTags.includes(el.tagName)) continue;

    const style = window.getComputedStyle(el);
    const props = [
      'marginTop', 'marginRight', 'marginBottom', 'marginLeft',
      'paddingTop', 'paddingRight', 'paddingBottom', 'paddingLeft'
    ];

    props.forEach(prop => {
      const val = style[prop];
      if (val && val !== '0px' && val !== 'auto') {
        if (!spacingValues[val]) spacingValues[val] = 0;
        spacingValues[val]++;
      }
    });
  }

  return { spacingValues, rootFontSize: rootFontSize + 'px' };
};
