# Project Overview

This is a Vue 3 frontend application named `form-builder`. It uses Vite as the build tool and is configured with a modern development stack including ESLint, Oxlint, and Prettier.

## Tech Stack

*   **Framework:** Vue 3 (Composition API with `<script setup>`)
*   **Build Tool:** Vite
*   **Language:** JavaScript (ES Modules)
*   **Package Manager:** pnpm
*   **Linting & Formatting:**
    *   ESLint (Flat Config)
    *   Oxlint
    *   Prettier

## Project Structure

*   `src/`: Source code directory.
    *   `@/`: Aliased to `src/` in Vite configuration.
    *   `App.vue`: Root component.
    *   `main.js`: Application entry point.
*   `public/`: Static assets.
*   `vite.config.js`: Vite configuration file.
*   `eslint.config.js`: ESLint configuration (Flat Config).
*   `.oxlintrc.json`: Oxlint configuration.
*   `.prettierrc.json`: Prettier configuration.

## Development Workflow

### Installation

```bash
pnpm install
```

### Development Server

Start the development server with hot module replacement (HMR):

```bash
pnpm dev
```

### Production Build

Compile and minify for production:

```bash
pnpm build
```

The output will be in the `dist/` directory.

### Preview Production Build

Preview the production build locally:

```bash
pnpm preview
```

### Linting and Formatting

Run linting (ESLint + Oxlint):

```bash
pnpm lint
```

Format code with Prettier:

```bash
pnpm format
```

## coding Conventions

*   **Style:** Follows Prettier configuration:
    *   No semicolons (`"semi": false`)
    *   Single quotes (`"singleQuote": true`)
    *   Print width: 100 characters
*   **Vue Style:** Uses the Composition API with `<script setup>`.
*   **Imports:** Use the `@` alias for imports from the `src` directory (e.g., `import Component from '@/components/Component.vue'`).
