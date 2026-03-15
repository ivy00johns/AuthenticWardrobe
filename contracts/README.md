# Integration Contracts

## Shared Types
All types defined in `shared-types.ts`. This is the single source of truth.

## Data Flow
1. Content lives in `content/products/*.json` and `content/festivals/*.json`
2. `src/lib/data.ts` exports a unified interface matching `DataProvider`
3. Pages import from `src/lib/data.ts` — never directly from content files
4. At build time, Astro calls data functions in `getStaticPaths()` and page frontmatter

## Cross-Cutting Concerns
| Concern | Owner |
|---------|-------|
| Types & interfaces | contracts/ (orchestrator) |
| Data fetching | backend agent (src/lib/) |
| UI components | frontend agent (src/components/) |
| Page composition | frontend agent (src/pages/) |
| Build config | infrastructure agent |
| Testing | QE agent |

## Design Tokens
```
Colors:
  --color-charcoal: #1a1a2e
  --color-gold: #d4a843
  --color-cream: #f5f0e8
  --color-burgundy: #722F37
  --color-white: #ffffff
  --color-text: #2d2d2d
  --color-text-light: #6b6b6b

Fonts:
  --font-heading: 'Cormorant Garamond', serif
  --font-body: 'Inter', sans-serif

Breakpoints:
  sm: 640px
  md: 768px
  lg: 1024px
  xl: 1280px
```

## Domain Rules
- All prices in USD
- Products always have at least one image
- Festival dates are for the current/upcoming season
- Contact form sends to authenticwardrobeshop@gmail.com
- "Lifetime guarantee" must appear on product pages and about page
- "Handmade in USA" must appear on homepage and product pages
