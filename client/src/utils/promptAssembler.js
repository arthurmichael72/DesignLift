/**
 * Prompt Assembler
 * Converts tokens and structure into a natural language AI prompt
 */

export const assemblePrompt = (data) => {
  const { tokens, structure, meta } = data;
  const { colors, typography, spacing, shadows, borders, breakpoints } = tokens;

  let prompt = `# Website Recreation Prompt

## Overview
Recreate a webpage inspired by ${data.meta.title} (${data.meta.url}).
The following is a detailed design and structural specification extracted
from the live site. Use it to build a visually faithful reproduction.

## Design Tokens

### Color Palette
Primary Background: ${colors.backgrounds?.[0]?.value || 'N/A'}
Primary Text: ${colors.text?.[0]?.value || 'N/A'}
Active/Interactive: ${colors.interactive?.[0]?.value || 'N/A'}

Full Palette:
${Object.entries(colors).map(([cat, list]) => {
  if (list.length === 0) return '';
  return `- ${cat.toUpperCase()}: ${list.map(c => c.value).join(', ')}`;
}).filter(Boolean).join('\n')}

### Typography
${typography.families.map((f, i) => `- Font Family ${i + 1}: ${f.value}`).join('\n')}

Type Scale:
${typography.scale.slice(-5).reverse().map((s, i) => {
  const label = i === 0 ? 'Page Title (h1)' : i === 1 ? 'Section Heading (h2)' : `Heading ${i + 1}`;
  return `- ${label}: ${s.fontSize}, weight ${s.fontWeight}, line-height ${s.lineHeight}`;
}).join('\n')}

### Spacing System
Base Unit Estimation: ${spacing.scale[0]?.value || 'N/A'}
Spacing Scale: ${spacing.scale.map(s => s.value).join(', ')}

### Visual Effects
Shadows: ${shadows.boxShadows.map(s => s.value).join(' | ')}
Radii: ${borders.radii.map(r => r.value).join(', ')}

## Page Structure

### Layout
Overall Pattern: ${structure.page.layoutPattern || 'Section-based'}
Container Max-Width: ${structure.page.containerMaxWidth}
Body Background: ${structure.page.bodyBackground}

### Navigation
Position: ${structure.navigation.position}
Logo: ${structure.navigation.hasLogo ? `Present (Alt: "${structure.navigation.logoAlt}")` : 'Absent'}
Menu Items: ${structure.navigation.items?.map(i => i.text).join(', ')}
CTA Button: "${structure.navigation.ctaButton}"

### Section-by-Section Breakdown

${structure.sections.map((section, i) => {
  const name = section.id || (section.classes?.[0]) || `Section ${i + 1}`;
  return `#### ${name.toUpperCase()}
- Layout: ${section.layout.display} ${section.layout.flexDirection || ''} (Gap: ${section.layout.gap})
- Background: ${section.background.value} (${section.background.type})
- Content:
${section.headings.map(h => `  - Heading (h${h.level}): "${h.text}"`).join('\n')}
${section.paragraphs.map(p => `  - Subtext: "${p}"`).join('\n')}
${section.buttons.length ? `  - Buttons: ${section.buttons.map(b => `"${b.text}"`).join(', ')}` : ''}
${section.images.length ? `  - Images: ${section.images.map(img => `[${img.alt || 'Visual'} (${img.width}x${img.height})]`).join(', ')}` : ''}
`;
}).join('\n')}

### Footer
- Layout: ${structure.footer.layout?.display || 'Block'}
- Background: ${structure.footer.background}
- Credits: "${structure.footer.text}"

## Implementation Notes
- Use semantic HTML5 elements (header, nav, main, section, footer)
- Prioritize CSS Grid/Flexbox matching the detected layout values
- Match the exact heading texts and section order
- Use CSS custom properties for tokens

## Quick-Start CSS Variables
\`\`\`css
:root {
${Object.entries(colors).flatMap(([cat, list]) => list.map((c, i) => `  --color-${cat}-${i + 1}: ${c.value};`)).join('\n')}
${typography.scale.map((s, i) => `  --font-size-${i + 1}: ${s.fontSize};`).join('\n')}
${spacing.scale.map((s, i) => `  --spacing-${i + 1}: ${s.value};`).join('\n')}
${borders.radii.map((r, i) => `  --radius-${i + 1}: ${r.value};`).join('\n')}
}
\`\`\`
`;

  return prompt;
};
