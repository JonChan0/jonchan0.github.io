# Jonathan H Chan — Personal Website

A single-page personal portfolio site for a computational biologist (Oxford DPhil) targeting early-stage biotech / pharma roles. Built with React + TypeScript + Vite, styled with Tailwind CSS v4, deployed to GitHub Pages via GitHub Actions.

## Tech Stack

- **Framework**: React 19 + TypeScript
- **Build tool**: Vite 7
- **Styling**: Tailwind CSS v4 (via `@tailwindcss/vite` plugin — no `tailwind.config.js` needed)
- **Animations**: Framer Motion
- **Icons**: lucide-react
- **Deploy**: GitHub Actions → `gh-pages` branch → `https://JonChan0.github.io/`

## Common Commands

```bash
npm run dev       # Start dev server
npm run build     # Type-check + build to dist/
npm run lint      # ESLint
npm run preview   # Preview production build locally
npm run deploy    # Build + push to gh-pages branch (manual deploy)
```

Auto-deploy: pushes to `main` trigger the CI workflow (`.github/workflows/deploy.yml`) which builds and deploys via `JamesIves/github-pages-deploy-action`.

## Project Structure

```
src/
  components/
    Header.tsx         # Sticky nav (Interests, Papers, History; hidden on mobile) + social icons
    Hero.tsx           # Tagline/mission, short intro, CV + email keys, headshot (full colour)
    Interests.tsx      # Four high-level interest tiles (comp bio, AI in biotech, biomarkers, preventive health)
    Publications.tsx   # Main publications list (DOI links) + Google Scholar link
    Contact.tsx        # Compact "Ready to translate" panel between Publications and History
    History.tsx        # Brief dated history list (roles, education)
    SectionHeader.tsx  # Shared numbered section heading
    Footer.tsx         # Slim footer with text links
  links.ts             # Social link definitions shared by Header and Footer
  App.tsx              # Single-page layout (normal scroll, no snap)
  index.css            # Theme variables, shared classes (.shell, .label, .key, .ulink, .grid-bg)
  main.tsx             # Entry point

public/docs/           # CV PDF, headshot_crop.jpg (poster images kept but no longer linked)
```

## Design System

- **Structure**: Compact single page modelled on beccajcarlson.com (tagline + small headshot, interest tiles, publication list, short dated history), max width `max-w-5xl`
- **Theme**: Light, teenage-engineering-inspired: warm light grey background, white/grey panels, thin black borders, hardware-style "key" buttons, small mono labels
- **CSS variables**: `--color-bg`, `--color-panel`, `--color-muted`, `--color-line`, `--color-accent` (orange `#FF5100`) in `index.css`
- **Fonts**: Space Grotesk (headings), Inter (body, 18px base), Space Mono (labels)
- **Mission**: Building computational platforms for novel therapeutic discovery and using BioAI tools to accelerate early-stage discovery, plus interest in biomarkers (any modality, not just blood) and preventive health
- **Tone**: Keep copy high level and non-specific; avoid detailed methods or modelling jargon. Run copy through the humanizer skill
- **Preventive health framing**: "a weather forecast for your health"

## Key Constraints

- CV is linked as `/docs/CV_JonathanChan.pdf` (opens in new tab)
- Headshot must stay full colour (no grayscale filter)
- Social links: [LinkedIn](https://www.linkedin.com/in/jchan0), [Google Scholar](https://scholar.google.com/citations?user=hwdg8aQAAAAJ), [GitHub](https://github.com/JonChan0)
- Contact email: `jonathan.chan0@protonmail.com`
- Target audience: pharma/biotech hiring managers — content emphasises computational biology, applied AI in early-stage biotech, biomarkers and preventive health
