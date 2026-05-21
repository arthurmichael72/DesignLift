import chroma from 'chroma-js';

/**
 * Normalizes any color string to Hex.
 * Returns null if invalid or fully transparent.
 */
export const normalizeToHex = (colorStr) => {
  if (!colorStr || colorStr === 'rgba(0, 0, 0, 0)' || colorStr === 'transparent' || colorStr === 'none') {
    return null;
  }

  try {
    const color = chroma(colorStr);
    if (color.alpha() === 0) return null;
    return color.hex().toUpperCase();
  } catch (e) {
    return null;
  }
};

/**
 * Categorizes a color based on usage context
 */
export const categorizeColor = (tagName, parentTagName, elementClasses) => {
  const tag = tagName.toLowerCase();
  const parent = parentTagName?.toLowerCase();
  
  if (['body', 'main', 'section', 'article', 'header', 'footer', 'nav'].includes(tag)) {
    return 'backgrounds';
  }
  
  if (['p', 'span', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'li', 'b', 'strong', 'em', 'i'].includes(tag)) {
    return 'text';
  }
  
  if (['a', 'button', 'input', 'select', 'textarea'].includes(tag) || (elementClasses && elementClasses.includes('btn'))) {
    return 'interactive';
  }
  
  return 'accents';
};
