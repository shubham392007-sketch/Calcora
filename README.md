# Calcora - Scientific Calculator

Calcora is a premium, minimalist web-based scientific calculator workspace built with modern web technologies. It provides advanced mathematical tools including a standard scientific calculator, 2D graph plotting, and matrix operations, all wrapped in a beautiful, glassmorphic UI.

## Features

*   **Scientific Calculator:** Supports advanced mathematical operations, trigonometric functions (with DEG/RAD mode), logarithms, constants (π, e), and maintains a persistent calculation history.
*   **Graph Plotting:** Interactive 2D graph plotting with support for multiple functions. Easily adjust ranges, track coordinates, and visualize complex mathematical equations.
*   **Matrix Operations:** Linear algebra calculations for 3x3 matrices, including matrix addition, subtraction, multiplication, determinants, inverses, and transpositions.
*   **Sleek User Interface:** A minimalist and responsive glassmorphic UI built using Tailwind CSS and Framer Motion for smooth micro-animations.

## Tech Stack

*   **Frontend Framework:** React 19 + TypeScript
*   **Build Tool:** Vite
*   **Styling:** Tailwind CSS + UI Glass Cards
*   **Animations:** Framer Motion
*   **Mathematics Engine:** Math.js
*   **Charting / Graphing:** Recharts
*   **State Management:** Zustand (with local storage persistence)
*   **Icons:** Lucide React

## Getting Started

### Prerequisites

Ensure you have Node.js installed on your local machine.

### Installation

1. Clone the repository to your local machine.
2. Install the project dependencies:
   ```bash
   npm install
   ```
3. Start the local development server:
   ```bash
   npm run dev
   ```
4. Open your browser and navigate to the local URL provided in your terminal (usually `http://localhost:5173` or `http://localhost:5174`).

### Build for Production

To create a production-ready build:

```bash
npm run build
```

This will compile the TypeScript code and generate static files in the `dist` directory, ready to be deployed.

## Scripts

*   `npm run dev` - Starts the Vite development server.
*   `npm run build` - Runs TypeScript type-checking and builds the application for production.
*   `npm run lint` - Lints the project files using ESLint.
*   `npm run preview` - Locally previews the production build.

## License

This project is open-source and available under the [MIT License](LICENSE).
