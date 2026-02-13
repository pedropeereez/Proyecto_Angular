# Portfolio Profesional en Angular

Este proyecto consiste en la transformación de un portfolio web estático (originalmente en Bootstrap) a una **Single Page Application (SPA)** robusta utilizando **Angular**. El desarrollo se enfoca en la componentización, el tipado estricto con TypeScript y la persistencia de datos.

## 1. Estructura de Componentes y Rutas

La aplicación sigue una arquitectura modular basada en componentes reutilizables, ubicados en `src/app/components/`:

*   **Vistas Principales:**
    *   `HomeComponent`: Página de inicio con presentación personal, imagen y breve biografía.
    *   `AboutComponent`: Sección "Sobre Mí" con detalles personales y descarga de CV.
    *   `PortfolioComponent`: Galería/lista de proyectos con imagen, descripción y enlaces.
    *   `ContactComponent`: Formulario de contacto funcional con validaciones reactivas y video de presentación embebido desde YouTube.
*   **Componentes Estructurales (Layout):**
    *   `NavbarComponent`: Barra de navegación responsive con control de tema (Dark/Light) y cambio de idioma (ES/EN) usando `StorageService` y `LanguageService`.
    *   `FooterComponent`: Pie de página con año dinámico usando `DatePipe`.
*   **Componentes Reutilizables:**
    *   `ProjectCardComponent`: Tarjeta individual para mostrar proyectos. Recibe datos vía `@Input()` y emite eventos vía `@Output()`.

### Enrutamiento (Routing)
Se ha configurado el `app.routes.ts` para gestionar la navegación mediante `routerLink` y `<router-outlet>`, permitiendo el cambio de vistas sin recargar la página (SPA).

Rutas configuradas:
| Ruta | Componente |
|---|---|
| `/` | `HomeComponent` |
| `/about` | `AboutComponent` |
| `/portfolio` | `PortfolioComponent` |
| `/contact` | `ContactComponent` |
| `**` | Redirección a `/` |

## 2. Personalización de Bootstrap

Bootstrap se ha integrado a nivel de **SCSS**, permitiendo personalización real de las variables del framework antes de su compilación.

*   **Archivo:** `src/styles.scss`
*   **Variables personalizadas:**
    *   `$primary`: `#1a73e8` (azul corporativo)
    *   `$secondary`: `#34A853` (verde)
    *   `$danger`, `$warning`, `$info`: colores coherentes con el branding
    *   `$font-family-sans-serif`: Roboto como tipografía base
    *   `$border-radius`: `8px`, `4px`, `12px` para variantes
* **Importación SCSS:** `@import 'bootstrap/scss/bootstrap';` — importa el código fuente SCSS completo, aplicando las variables personalizadas.
* **Tema oscuro (Dark Mode):** Estilos completos definidos en `styles.scss` bajo `body.dark-mode`, incluyendo variables CSS, fondos, textos, formularios, tarjetas y navbar.
* **Componente Bootstrap utilizado:** Modal en `HomeComponent` (audio modal al cargar la página).

## 3. Uso de Servicios y Formularios

### Servicios y Data Binding
*   **`DataService`** (`src/app/services/data.service.ts`): Contiene los datos de los proyectos del portfolio con tipado `Project[]`.
*   **`StorageService`** (`src/app/services/storage.service.ts`): Gestiona `localStorage` con `try-catch` robusto para las preferencias de tema e idioma.
*   **`LanguageService`** (`src/app/services/language.service.ts`): Servicio centralizado para la gestión de idiomas (Español/Inglés) y traducciones de la interfaz.
*   **Comunicación entre Componentes:**
    *   `@Input()`: `PortfolioComponent` (Padre) → `ProjectCardComponent` (Hijo) — pasa objeto `Project`.
    *   `@Output()`: `ProjectCardComponent` → `PortfolioComponent` — emite evento al seleccionar una tarjeta.

### Formularios Reactivos
*   **`ContactComponent`** utiliza `ReactiveFormsModule` con `FormBuilder` y `Validators`.
*   **Validaciones:** campos obligatorios, formato de email válido, longitud mínima.
*   **Feedback visual:** mensajes de error condicionales y mensaje de éxito tras envío.

### Directivas y Pipes
*   **Directivas estructurales:** `@for` (iteración de proyectos en portfolio), `@if` (validaciones condicionales en formularios, mensaje de éxito), `*ngIf` (en `ProjectCardComponent` para enlaces internos/externos).
*   **Pipes:**
    *   `DatePipe`: usado en `FooterComponent` para formatear el año dinámicamente (`{{ currentDate | date:'yyyy' }}`).
    *   `UpperCasePipe`: usado en `ProjectCardComponent` para formatear las URLs de los proyectos en mayúsculas.

### Tipado Estricto
*   Interfaz `Project` definida en `src/app/models/project.interface.ts`.
*   Tanto `DataService` como los componentes usan este tipo explícito.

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
