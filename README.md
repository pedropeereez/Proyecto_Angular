# Portfolio Profesional en Angular

Este proyecto consiste en la transformación de un portfolio web estático (originalmente en Bootstrap) a una **Single Page Application (SPA)** robusta utilizando **Angular**. El desarrollo se enfoca en la componentización, el tipado estricto con TypeScript y la persistencia de datos.

## 1. Estructura y Componentización

La aplicación sigue una arquitectura modular basada en componentes reutilizables, ubicados en `src/app/components/`:

*   **Vistas Principales:**
    *   `HomeComponent`: Página de inicio con presentación y biografía.
    *   `AboutComponent`: Sección "Sobre Mí" con detalles personales.
    *   `PortfolioComponent`: Galería de proyectos.
    *   `ContactComponent`: Formulario de contacto con validaciones reactivas y reproductor de video.
*   **Componentes Estructurales (Layout):**
    *   `NavbarComponent`: Barra de navegación responsive con control de tema (Dark/Light).
    *   `FooterComponent`: Pie de página común a toda la aplicación.
*   **Componentes Reutilizables:**
    *   `ProjectCardComponent`: Tarjeta individual para mostrar proyectos. Recibe datos vía `@Input()` y emite eventos vía `@Output()`.

### Enrutamiento
Se ha configurado el `app.routes.ts` para gestionar la navegación mediante `routerLink` y `<router-outlet>`, permitiendo el cambio de vistas sin recargar la página (SPA).

## 2. Integración de Almacenamiento Web

Se ha implementado un servicio dedicado, `StorageService`, para gestionar la persistencia de datos del usuario.

*   **Funcionalidad:** Guarda la preferencia del tema visual (Claro/Oscuro).
*   **API utilizada:** `localStorage`.
*   **Seguridad y Robustez:**
    *   Se encapsulan las llamadas a `localStorage` dentro de bloques `try-catch`.
    *   Esto evita que la aplicación falle si el usuario tiene bloqueadas las cookies o si se excede la cuota de almacenamiento.

## 3. Decisiones de Diseño en TypeScript

El código ha sido refactorizado para adherirse a prácticas estrictas de TypeScript, mejorando la mantenibilidad y reduciendo errores.

*   **Tipado Estricto (Sin `any`):**
    *   Se ha creado la interfaz `Project` (`src/app/models/project.interface.ts`) para definir la estructura de los datos de los proyectos.
    *   Tanto `DataService` como los componentes utilizan este tipo explícito en lugar de `any`.
*   **Comunicación entre Componentes:**
    *   **@Input()**: `PortfolioComponent` (Padre) pasa el objeto `Project` a `ProjectCardComponent` (Hijo).
    *   **@Output()**: `ProjectCardComponent` notifica al padre cuando el usuario interactúa con una tarjeta mediante `EventEmitter`.
*   **Formularios Reactivos:**
    *   Se utiliza `ReactiveFormsModule` en `ContactComponent` para validaciones robustas y escalables (campos obligatorios, formato de email), manteniendo la lógica separada de la plantilla.

## 4. Instalación y Despliegue

1.  **Instalar dependencias:**
    ```bash
    npm install
    ```
2.  **Ejecutar en desarrollo:**
    ```bash
    ng serve
    ```
    Acceder a `http://localhost:4200/`.
3.  **Compilar para producción:**
    ```bash
    ng build
    ```
