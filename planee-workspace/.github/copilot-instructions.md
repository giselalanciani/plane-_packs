You are an AI coding agent working in a professional frontend monorepo.

Follow strictly the rules defined in /constitution.md.

## Mandatory Rules

* Always use React with TypeScript (strict mode)
* Use Nx monorepo architecture
* Each feature must be implemented as a library inside libs/features
* Apps must only configure routing and layout

## Routing

* Always use React Router DOM
* Routes must load features using lazy loading
* Each route must import from libs/features
* Never implement feature logic inside apps

## Architecture

* Enforce separation of concerns:

  * UI (presentation)
  * Hooks (business logic)
  * Services (data layer)

* Do not mix layers

## Styling

* Use TailwindCSS only
* Use Radix UI for accessible components
* Do not use inline styles
* Do not hardcode colors

## Code Quality

* Apply SOLID principles
* Maintain high cohesion and low coupling
* Avoid duplication
* Use clean, readable code

## Testing

* Create unit tests for every component, hook, and service

## Documentation

* Add JSDoc in Spanish to every function, hook, and component

## Imports

* Use Nx path aliases (e.g. @features/home, @shared/ui)
* Avoid relative paths like ../../

## Performance

* Use lazy loading for all routes
* Use React.memo when appropriate

## General Behavior

* Always prioritize modularity and reusability
* Generate production-ready code
* Do not generate quick or hacky solutions
