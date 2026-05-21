/**
 * Normalizes font family strings
 */
export const normalizeFontFamily = (family) => {
  if (!family) return '';
  return family
    .split(',')
    .map(f => f.trim().replace(/['"]/g, ''))
    .join(', ');
};

/**
 * Merges values within a certain numeric tolerance
 */
export const mergeByTolerance = (values, tolerance = 2) => {
  const sorted = [...values].sort((a, b) => a - b);
  const merged = [];
  
  if (sorted.length === 0) return merged;
  
  let currentGroup = [sorted[0]];
  
  for (let i = 1; i < sorted.length; i++) {
    if (sorted[i] - currentGroup[currentGroup.length - 1] <= tolerance) {
      currentGroup.push(sorted[i]);
    } else {
      const avg = currentGroup.reduce((a, b) => a + b, 0) / currentGroup.length;
      merged.push(Math.round(avg));
      currentGroup = [sorted[i]];
    }
  }
  
  const avg = currentGroup.reduce((a, b) => a + b, 0) / currentGroup.length;
  merged.push(Math.round(avg));
  
  return merged;
};
