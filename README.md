# Agroforestry Monitoring Dashboard

This repository contains a frontend application for monitoring and visualizing agroforestry data. The project provides an intuitive dashboard for managing tree planting records across various districts. 

It is built with React and Vite, focusing on performance, modularity, and clean UI architecture using CSS Modules.

## Architecture & Technical Decisions

- **Framework**: React 18
- **Build Tool**: Vite, chosen for fast HMR and optimized production builds.
- **Styling**: Component-scoped CSS Modules along with global CSS variables for a consistent and easily maintainable theme system (including light/dark mode support).
- **State Management**: React Hooks (`useState`, `useEffect`, `useMemo`) handle local state, filtering logic, and `localStorage` syncing for data persistence.
- **Data Visualization**: Recharts provides the declarative, responsive bar chart components.

## Local Setup

### Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn

### Installation

1. Clone the repository and navigate to the project directory:
   ```bash
   cd "Agroforestry Monitoring Dashboard"
   ```

2. Install the dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open `http://localhost:5173` in your browser.

## Deployment

To deploy this application to production, you can use any static site hosting provider such as Vercel or Netlify.

1. Build the production bundle:
   ```bash
   npm run build
   ```
2. The compiled assets will be output to the `dist` folder.
3. Serve the `dist` folder using your preferred hosting service. Most providers like Vercel or Netlify will automatically detect the Vite preset and configure the build settings.

## Project Structure

- `src/components/` - Isolated, reusable UI components (e.g., `DataTable`, `FilterBar`, `ChartSection`).
- `src/styles/` - CSS modules scoped to their respective components to prevent style leaking.
- `src/data/` - Contains the initial dataset for the application.
- `src/App.jsx` - The root component that integrates the theme provider and core layout.
- `src/index.css` - Global resets, theme variables, and typography definitions.
