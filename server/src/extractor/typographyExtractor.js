export const extractTypography = () => {
  const elements = document.querySelectorAll('*');
  const maxElements = 3000;
  const families = {};
  const scaleValues = {};

  const skipTags = ['SCRIPT', 'STYLE', 'NOSCRIPT', 'SVG'];
  let count = 0;

  for (const el of elements) {
    if (count++ > maxElements) break;
    if (skipTags.includes(el.tagName)) continue;
    
    // Only check elements with direct text children or typical text containers
    if (!el.innerText || el.innerText.trim() === '') continue;

    const style = window.getComputedStyle(el);
    const family = style.fontFamily;
    const size = style.fontSize;
    const weight = style.fontWeight;
    const lh = style.lineHeight;
    const ls = style.letterSpacing;
    const transform = style.textTransform;

    if (family) {
      if (!families[family]) families[family] = 0;
      families[family]++;
    }

    if (size) {
      const key = size;
      if (!scaleValues[key]) {
        scaleValues[key] = {
          count: 0,
          weights: {},
          lineHeights: {},
          letterSpacings: {},
          transforms: {}
        };
      }
      scaleValues[key].count++;
      scaleValues[key].weights[weight] = (scaleValues[key].weights[weight] || 0) + 1;
      scaleValues[key].lineHeights[lh] = (scaleValues[key].lineHeights[lh] || 0) + 1;
      scaleValues[key].letterSpacings[ls] = (scaleValues[key].letterSpacings[ls] || 0) + 1;
      scaleValues[key].transforms[transform] = (scaleValues[key].transforms[transform] || 0) + 1;
    }
  }

  return { families, scaleValues };
};
