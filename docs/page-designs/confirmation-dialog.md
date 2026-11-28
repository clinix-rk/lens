# Confirmation Dialog Page Design

**File Path**: `src/app/shared/components/confirmation-dialog/confirmation-dialog.html`

## Overview

This page renders a top‑level container with the following primary sections derived from its markup.

## Component Hierarchy

No custom Angular components detected.

## Layout Details

Key CSS class names used in the markup (helpful for mapping to styles in another framework):

* `Montserrat-font`

* `body-medium`

* `cancel-btn`

* `confirm-btn`

* `confirmation-dialog-container`

* `dialog-actions`

* `dialog-content`

* `dialog-header`

* `dialog-title`

* `header-icon`

* `header-icon-wrapper`

* `hover-lift`

* `text-secondary`


### Structural Description

The raw HTML snippet is provided for reference (truncated to the first 200 characters for brevity).

```html
<div class="confirmation-dialog-container" [class.danger-theme]="isDanger">
  <div class="dialog-header">
    <div class="header-icon-wrapper">
      <mat-icon class="header-icon">{{ isDanger ? 'warni...
```
