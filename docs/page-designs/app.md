# App Page Design

**File Path**: `src/app/app.html`

## Overview

This page renders a top‑level container with the following primary sections derived from its markup.

## Component Hierarchy

The page composes the following Angular components (custom tags):

* `<app-sidebar>` – custom component

* `<router-outlet>` – custom component

## Layout Details

Key CSS class names used in the markup (helpful for mapping to styles in another framework):

* `app-container`

* `content-viewport`

* `main-layout`


### Structural Description

The raw HTML snippet is provided for reference (truncated to the first 200 characters for brevity).

```html
<div class="app-container" [class.sidebar-collapsed]="sidebarCollapsed()">
  <!-- Side Navigation Bar -->
  <app-sidebar [collapsed]="sidebarCollapsed()" (toggleCollapse)="toggleSidebar()" />

  <!-- ...
```
