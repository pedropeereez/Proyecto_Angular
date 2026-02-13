# Angular Portfolio Documentation

## Overview
This project is a transformation of a static Bootstrap portfolio into a robust **Angular Single Page Application (SPA)**. It leverages Angular's component-based architecture, routing, reactive forms, and service layer while maintaining the original design aesthetics.

## Key Features
-   **SPA Architecture**: Seamless navigation without page reloads using Angular Router.
-   **Componentization**: Broken down into reusable components (`Navbar`, `Footer`, `ProjectCard`) and page-specific components (`Home`, `About`, `Portfolio`, `Contact`).
-   **Service Layer**:
    -   `StorageService`: Abstraction over `localStorage` for persisting user preferences with error handling.
    -   `DataService`: Centralized data management for portfolio projects using strict typing.
-   **Reactive Forms**: Robust contact form with validation logic in `ContactComponent`.
-   **Theme Switcher**: Dark/Light mode toggle persisted via `StorageService`.
-   **Refined Styling**: Custom CSS matches original Bootstrap design, including responsive layouts.

## Project Structure
```
src/app/
├── components/
│   ├── about/       # "Sobre Mí" page
│   ├── contact/     # Contact form & Video
│   ├── footer/      # Shared Footer
│   ├── home/        # Landing page (index)
│   ├── navbar/      # Shared Navigation & Theme Toggle
│   ├── portfolio/   # Projects list container
│   └── project-card/# Reusable project item component (@Input demo)
├── models/
│   └── project.interface.ts # Strict type definitions
├── services/
│   ├── data.service.ts    # Mocks project data
│   └── storage.service.ts # LocalStorage wrapper with Error Handling
├── app.routes.ts          # Route definitions
└── app.ts                 # Root component
```

## Storage & Persistence (Tema 14)
The `StorageService` implements `localStorage` API to save the **Theme Preference**.
-   **Key**: `theme`
-   **Value**: `'dark'` | `'light'`
-   **Security**: Includes `try-catch` blocks to handle storage quotas or disabled cookies gracefully.

## TypeScript & Design Decisions (Tema 13)
-   **Strict Typing**: 
    -   `Project` interface defines the shape of portfolio items.
    -   Generics are used in `StorageService.getItem<T>()`.
    -   No implicit `any` types are used.
-   **Component Communication**:
    -   `PortfolioComponent` passes data to `ProjectCardComponent` using the `@Input()` decorator.
    -   `ProjectCardComponent` emits selection events back to parent using `@Output()` and `EventEmitter`.
-   **Reactive Forms**: Used in `ContactComponent` for validation scalability.
-   **Standalone Components**: Modern Angular architecture without `NgModule`.

## Deployment
1.  Run `npm install` to install dependencies.
2.  Run `ng serve` to launch the development server at `http://localhost:4200/`.
3.  Run `ng build` to generate production artifacts in `dist/`.

## Legacy Files
Original source files are backed up in the `legacy_source/` directory.
