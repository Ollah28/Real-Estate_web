# Copilot Instructions for RealEstate Web Starter Pack

## Project Overview
This is a React-based real estate website starter pack built with Vite. The project uses modern React patterns and several key libraries for UI components and animations.

## Project Structure
```
src/
  ├── components/     # Reusable UI components
  │   ├── Header/    # Navigation and header components
  │   └── Hero/      # Hero section components
  ├── utils/         # Utility functions and data
  ├── App.jsx        # Root component
  └── main.jsx       # Entry point
```

## Tech Stack & Dependencies
- **Framework**: React 18 with Vite
- **UI Components**: 
  - `react-accessible-accordion` for expandable sections
  - `react-outside-click-handler` for click-away behavior
  - `swiper` for carousel/slider components
- **Animations**: `framer-motion` for smooth transitions and animations
- **Icons**: `react-icons` library

## Development Workflow
1. Start development server:
   ```bash
   npm run dev
   ```
2. Build for production:
   ```bash
   npm run build
   ```
3. Preview production build:
   ```bash
   npm run preview
   ```

## Component Patterns
- Components are organized in feature-based folders (e.g., `Header/`, `Hero/`)
- Each component folder contains:
  - JSX component file (e.g., `header.jsx`)
  - Scoped CSS file (e.g., `header.css`)

## Data Management
- Static data is stored in JSON files under `utils/` (e.g., `slider.json`)
- Component-specific data should be placed in the respective component folder

## Styling Conventions
- CSS files are co-located with their components
- Class naming follows the pattern: `{component-name}-{element}`
  Example: `h-wrapper` for header wrapper

## Animation Guidelines
- Use `framer-motion` for component animations
- Prefer the `motion` components from framer-motion over custom animation implementations