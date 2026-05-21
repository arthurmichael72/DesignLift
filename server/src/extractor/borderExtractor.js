export const extractBorders = () => {
  const elements = document.querySelectorAll('*');
  const maxElements = 3000;
  const radii = {};
  const widths = {};
  
  const skipTags = ['SCRIPT', 'STYLE', 'NOSCRIPT'];
  let count = 0;

  for (const el of elements) {
    if (count++ > maxElements) break;
    if (skipTags.includes(el.tagName)) continue;

    const style = window.getComputedStyle(el);
    const radius = style.borderRadius;
    const width = style.borderWidth;

    if (radius && radius !== '0px') {
      if (!radii[radius]) radii[radius] = 0;
      radii[radius]++;
    }

    if (width && width !== '0px') {
      if (!widths[width]) widths[width] = 0;
      widths[width]++;
    }
  }

  return { radii, widths };
};
