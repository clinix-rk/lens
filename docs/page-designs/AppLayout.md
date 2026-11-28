# App Layout (app.html)

**File Path**: `src/app/app.html`

## Overview
The root template defines the global application container and sets up the two main UI regions:
1. **Sidebar Navigation** – `<app-sidebar>` component.
2. **Main Content Area** – a `<main>` element with a `<router-outlet>` for feature pages.

## Layout Structure
```html
<div class="app-container" [class.sidebar-collapsed]="sidebarCollapsed()">
  <!-- Side Navigation Bar -->
  <app-sidebar [collapsed]="sidebarCollapsed()" (toggleCollapse)="toggleSidebar()" />

  <!-- Main View Area -->
  <div class="main-layout">
    <!-- Main Content Area -->
    <main class="content-viewport">
      <router-outlet />
    </main>
  </div>
</div>
```

### CSS Classes
| Class | Purpose |
|-------|---------|
| `app-container` | Root flex container that holds sidebar and main layout. |
| `sidebar-collapsed` (dynamic) | Toggles collapsed style for the container when the sidebar is collapsed. |
| `main-layout` | Wraps the main viewport; typically uses a flex column layout. |
| `content-viewport` | Scrollable area where routed components are rendered. |

## Interaction Points
* **`sidebarCollapsed()`** – Returns a boolean indicating whether the sidebar is in collapsed mode; used to apply the `sidebar-collapsed` CSS class.
* **`toggleSidebar()`** – Event handler bound to the sidebar component’s `toggleCollapse` output; toggles the collapsed state.

## Agent‑Friendly Details
* When re‑implementing in another technology, render a persistent navigation panel on the left and a dynamic content region on the right.
* The navigation panel must expose a toggle (e.g., a hamburger button) that switches between expanded and collapsed widths.
* The content region should be a router placeholder (or equivalent view‑container) that swaps entire page components based on the current route.
* Ensure the CSS classes above are available or map them to the target framework’s styling system.
