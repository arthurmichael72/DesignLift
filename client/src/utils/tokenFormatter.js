/**
 * Formatting utilities to convert raw tokens to various design system formats
 */

const slugify = (text) => text.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]/g, '');

export const toDTCG = (tokens) => {
  const dtcg = {
    "$schema": "https://design-tokens.github.io/community-group/format/",
    "color": {},
    "typography": {
      "fontFamily": {},
      "fontSize": {}
    },
    "spacing": {},
    "shadow": {},
    "borderRadius": {}
  };

  // Colors
  Object.entries(tokens.colors).forEach(([cat, list]) => {
    dtcg.color[cat] = {};
    list.forEach((c, i) => {
      dtcg.color[cat][`color-${i + 1}`] = {
        "$value": c.value,
        "$type": "color"
      };
    });
  });

  // Typography
  tokens.typography.families.forEach((f, i) => {
    dtcg.typography.fontFamily[`family-${i + 1}`] = {
      "$value": f.value,
      "$type": "fontFamily"
    };
  });
  tokens.typography.scale.forEach((s, i) => {
    dtcg.typography.fontSize[`size-${i + 1}`] = {
      "$value": s.fontSize,
      "$type": "dimension"
    };
  });

  // Spacing
  tokens.spacing.scale.forEach((s, i) => {
    dtcg.spacing[`spacing-${i + 1}`] = {
      "$value": s.value,
      "$type": "dimension"
    };
  });

  // Shadows
  tokens.shadows.boxShadows.forEach((s, i) => {
    dtcg.shadow[`shadow-${i + 1}`] = {
      "$value": s.value,
      "$type": "shadow"
    };
  });

  // Borders
  tokens.borders.radii.forEach((r, i) => {
    dtcg.borderRadius[`radius-${i + 1}`] = {
      "$value": r.value,
      "$type": "dimension"
    };
  });

  return JSON.stringify(dtcg, null, 2);
};

export const toCSSProperties = (tokens) => {
  let css = ":root {\n";

  // Colors
  css += "  /* Colors */\n";
  Object.entries(tokens.colors).forEach(([cat, list]) => {
    list.forEach((c, i) => {
      css += `  --color-${cat}-${i + 1}: ${c.value};\n`;
    });
  });

  // Typography
  css += "\n  /* Typography */\n";
  tokens.typography.families.forEach((f, i) => {
    css += `  --font-family-${i + 1}: ${f.value};\n`;
  });
  tokens.typography.scale.forEach((s, i) => {
    css += `  --font-size-${i + 1}: ${s.fontSize};\n`;
  });

  // Spacing
  css += "\n  /* Spacing */\n";
  tokens.spacing.scale.forEach((s, i) => {
    css += `  --spacing-${i + 1}: ${s.value};\n`;
  });

  // Shadows
  css += "\n  /* Shadows */\n";
  tokens.shadows.boxShadows.forEach((s, i) => {
    css += `  --shadow-${i + 1}: ${s.value};\n`;
  });

  // Borders
  css += "\n  /* Border Radii */\n";
  tokens.borders.radii.forEach((r, i) => {
    css += `  --radius-${i + 1}: ${r.value};\n`;
  });

  css += "}";
  return css;
};

export const toSCSS = (tokens) => {
  let scss = "// DesignLift Tokens\n\n";

  Object.entries(tokens.colors).forEach(([cat, list]) => {
    list.forEach((c, i) => {
      scss += `$color-${cat}-${i + 1}: ${c.value};\n`;
    });
  });

  tokens.typography.families.forEach((f, i) => {
    scss += `$font-family-${i + 1}: ${f.value};\n`;
  });

  tokens.typography.scale.forEach((s, i) => {
    scss += `$font-size-${i + 1}: ${s.fontSize};\n`;
  });

  tokens.spacing.scale.forEach((s, i) => {
    scss += `$spacing-${i + 1}: ${s.value};\n`;
  });

  return scss;
};

export const toTailwindConfig = (tokens) => {
  const config = {
    theme: {
      extend: {
        colors: {},
        fontFamily: {},
        fontSize: {},
        spacing: {},
        boxShadow: {},
        borderRadius: {}
      }
    }
  };

  Object.entries(tokens.colors).forEach(([cat, list]) => {
    list.forEach((c, i) => {
      config.theme.extend.colors[`${cat}-${i + 1}`] = c.value;
    });
  });

  tokens.typography.families.forEach((f, i) => {
    config.theme.extend.fontFamily[`family-${i + 1}`] = [f.value.split(',')[0].trim(), 'sans-serif'];
  });

  tokens.typography.scale.forEach((s, i) => {
    config.theme.extend.fontSize[`size-${i + 1}`] = s.fontSize;
  });

  tokens.spacing.scale.forEach((s, i) => {
    config.theme.extend.spacing[`space-${i + 1}`] = s.value;
  });

  return `module.exports = ${JSON.stringify(config, null, 2)}`;
};

export const toTokensStudio = (tokens) => {
  // Simple flat structure for Tokens Studio
  const ts = {};
  Object.entries(tokens.colors).forEach(([cat, list]) => {
    list.forEach((c, i) => {
      ts[`${cat}.${i + 1}`] = { value: c.value, type: "color" };
    });
  });
  return JSON.stringify(ts, null, 2);
};
