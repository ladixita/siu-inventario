# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Project Overview

**siu-inventario** is an Angular 21 application for inventory management. The project uses:
- Angular CLI 21.0.4
- TypeScript 5.9.2 with strict mode enabled
- Vitest for unit testing
- SCSS for styling
- Standalone components architecture (no NgModules)

## Common Commands

### Development
```bash
npm start              # Start dev server at http://localhost:4200
ng serve              # Alternative to npm start
ng build --watch --configuration development  # Continuous build in dev mode
```

### Building
```bash
npm run build         # Production build (outputs to dist/)
ng build              # Same as npm run build
```

### Testing
```bash
npm test              # Run unit tests with Vitest
ng test               # Same as npm test
```

### Code Generation
```bash
ng generate component component-name        # Generate new component
ng generate directive directive-name        # Generate new directive
ng generate pipe pipe-name                  # Generate new pipe
ng generate service service-name            # Generate new service
ng generate --help                          # List all available schematics
```

## Architecture

### Component Structure
- This project uses **standalone components** (no NgModules).
- Components are defined using the new Angular component decorator with `imports` array.
- The root component is `App` (not `AppComponent`) located in `src/app/app.ts`.
- Template files use `.html` extension, styles use `.scss`.
- Component selector prefix is `app-`.

### Configuration Files
- **angular.json**: Angular CLI configuration. Default style is SCSS. Component style budget: 4KB warning, 8KB error.
- **tsconfig.json**: Strict TypeScript configuration with `experimentalDecorators` enabled.
- **package.json**: Includes Prettier configuration (100 char width, single quotes, Angular HTML parser).

### Application Bootstrap
- Entry point: `src/main.ts` uses `bootstrapApplication` (not NgModule bootstrap).
- App configuration: `src/app/app.config.ts` provides router and global error listeners.
- Routing: `src/app/routes.ts` defines application routes (currently empty).

### Signals
The project uses Angular signals (e.g., `signal()` in the root component). Prefer signals over traditional observables for state management where appropriate.

## Code Style

### TypeScript
- Strict mode is enabled with additional checks:
  - `noImplicitOverride: true`
  - `noPropertyAccessFromIndexSignature: true`
  - `noImplicitReturns: true`
  - `noFallthroughCasesInSwitch: true`
- Use `experimentalDecorators` for Angular decorators.

### Prettier
- Print width: 100 characters
- Single quotes for strings
- Use Angular parser for HTML templates

### Angular Templates
- Strict templates enabled (`strictTemplates: true` in `angularCompilerOptions`).
- Strict injection parameters and input access modifiers are enforced.

## Testing

- Test framework: **Vitest** (not Karma/Jasmine).
- Test files use `.spec.ts` extension.
- Test configuration: `tsconfig.spec.json` includes `vitest/globals` types.
- Tests are located alongside their source files.

## Package Management

- Package manager: **npm** (version 11.1.0 specified in package.json).
- Do not use yarn or pnpm unless explicitly requested.
