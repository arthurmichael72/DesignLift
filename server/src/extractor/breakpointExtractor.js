export const extractBreakpoints = async (page) => {
  const breakpointsSet = new Set();
  
  try {
    // Collect all media query widths from stylesheets
    const breakpoints = await page.evaluate(() => {
      const results = [];
      const sheets = Array.from(document.styleSheets);
      
      for (const sheet of sheets) {
        try {
          const rules = Array.from(sheet.cssRules || []);
          for (const rule of rules) {
            if (rule.constructor.name === 'CSSMediaRule') {
              const mediaText = rule.media.mediaText;
              // Regex to find pixel values in min-width or max-width
              const matches = mediaText.match(/(min-width|max-width):\s*(\d+)px/g);
              if (matches) {
                matches.forEach(m => {
                  const val = m.match(/(\d+)px/)[0];
                  results.push(val);
                });
              }
            }
          }
        } catch (e) {
          // Cross-origin stylesheets might be blocked
        }
      }
      return results;
    });
    
    breakpoints.forEach(b => breakpointsSet.add(b));
  } catch (e) {
    console.error('Error extracting breakpoints:', e);
  }

  return Array.from(breakpointsSet).sort((a, b) => parseInt(a) - parseInt(b)).map(val => ({
    value: val,
    label: parseInt(val) < 600 ? 'xs' : (parseInt(val) < 900 ? 'sm' : (parseInt(val) < 1200 ? 'md' : 'lg'))
  }));
};
