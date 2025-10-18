import type { DesignTokens } from "@/types"

export async function getTokens(projectId: string): Promise<DesignTokens> {
  await new Promise((r) => setTimeout(r, 500))

  return {
    colors: {
      primary: "#0B5FFF",
      background: "#FFFFFF",
      text: "#111827",
      textSecondary: "#6B7280",
      border: "#E5E7EB",
      surface: "#F3F4F6",
    },
    spacing: {
      xs: "4px",
      sm: "8px",
      md: "16px",
      lg: "24px",
      xl: "32px",
      "2xl": "48px",
    },
    typography: {
      fontFamily: "Inter, sans-serif",
      baseSize: "16px",
      small: "14px",
      large: "18px",
      h1: "32px",
      h2: "24px",
      h3: "20px",
    },
    borderRadius: {
      sm: "4px",
      md: "8px",
      lg: "12px",
      full: "9999px",
    },
    shadows: {
      sm: "0 1px 3px rgba(0,0,0,0.1)",
      md: "0 4px 6px rgba(0,0,0,0.1)",
      lg: "0 10px 15px rgba(0,0,0,0.1)",
    },
  }
}

export function tokensToJSON(tokens: DesignTokens): string {
  return JSON.stringify(tokens, null, 2)
}

export function tokensToCSS(tokens: DesignTokens): string {
  let css = ":root {\n"

  // Colors
  Object.entries(tokens.colors).forEach(([key, value]) => {
    css += `  --color-${key}: ${value};\n`
  })

  // Spacing
  Object.entries(tokens.spacing).forEach(([key, value]) => {
    css += `  --spacing-${key}: ${value};\n`
  })

  // Typography
  Object.entries(tokens.typography).forEach(([key, value]) => {
    css += `  --typography-${key}: ${value};\n`
  })

  // Border Radius
  if (tokens.borderRadius) {
    Object.entries(tokens.borderRadius).forEach(([key, value]) => {
      css += `  --radius-${key}: ${value};\n`
    })
  }

  // Shadows
  if (tokens.shadows) {
    Object.entries(tokens.shadows).forEach(([key, value]) => {
      css += `  --shadow-${key}: ${value};\n`
    })
  }

  css += "}"
  return css
}

export function tokensToTailwind(tokens: DesignTokens): string {
  const config = {
    theme: {
      extend: {
        colors: tokens.colors,
        spacing: tokens.spacing,
        fontSize: Object.entries(tokens.typography).reduce(
          (acc, [key, value]) => {
            if (!key.includes("Family")) {
              acc[key] = value
            }
            return acc
          },
          {} as Record<string, string>,
        ),
        borderRadius: tokens.borderRadius,
        boxShadow: tokens.shadows,
      },
    },
  }

  return `// tailwind.config.js\nmodule.exports = ${JSON.stringify(config, null, 2)}`
}
