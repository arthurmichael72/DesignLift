# DesignLift

Extract design systems from any live website URL. DesignLift analyzes CSS and element structures to reverse-engineer colors, typography, spacing, and effects, exporting them as production-ready design tokens.

## Features

- **Deep Extraction**: Analyzes up to 3000 elements to find the visual core of any site.
- **Deduplication**: Intelligent merging of similar colors and font families.
- **Interactive Preview**: Contrast checking, typography specimens, and spacing visualizers.
- **Expert Exports**: Five formats including W3C DTCG, Tailwind Config, and Tokens Studio.
- **Style Guide**: Generate a printable, professional style guide with one click.

## Tech Stack

- **Frontend**: React 18, Vite, Tailwind CSS, Motion.
- **Backend**: Express, Puppeteer (Headless Chrome analysis).
- **Tooling**: Chroma.js (color math), Helmet (security), Compression.

## Local Development

### Prerequisites
- Node.js 18+
- Chromium-compatible browser

### Setup
1. Clone the repository.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```

## API Documentation

`POST /api/extract`
Extracts design tokens from a given URL.

**Request Body:**
```json
{
  "url": "https://example.com"
}
```

**Response Schema:**
Refer to `client/src/types.ts` for the full token data structures.

## Environment Variables

- `PORT`: Server port (default 3000)
- `NODE_ENV`: production | development
- `RATE_LIMIT_PER_HOUR`: Max extractions per IP (default 10)

## License
MIT
