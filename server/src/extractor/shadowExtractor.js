export const extractShadows = () => {
  const elements = document.querySelectorAll('*');
  const maxElements = 3000;
  const boxShadows = {};
  const textShadows = {};
  
  const skipTags = ['SCRIPT', 'STYLE', 'NOSCRIPT'];
  let count = 0;

  for (const el of elements) {
    if (count++ > maxElements) break;
    if (skipTags.includes(el.tagName)) continue;

    const style = window.getComputedStyle(el);
    const bShadow = style.boxShadow;
    const tShadow = style.textShadow;

    if (bShadow && bShadow !== 'none') {
      if (!boxShadows[bShadow]) boxShadows[bShadow] = 0;
      boxShadows[bShadow]++;
    }

    if (tShadow && tShadow !== 'none') {
      if (!textShadows[tShadow]) textShadows[tShadow] = 0;
      textShadows[tShadow]++;
    }
  }

  return { boxShadows, textShadows };
};
