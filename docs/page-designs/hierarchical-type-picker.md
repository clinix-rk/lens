# Hierarchical Type Picker Page Design

**File Path**: `src/app/shared/components/hierarchical-type-picker/hierarchical-type-picker.html`

## Overview

This page renders a top‑level container with the following primary sections derived from its markup.

## Component Hierarchy

The page composes the following Angular components (custom tags):

* `<ng-container>` – custom component

* `<ng-template>` – custom component

## Layout Details

Key CSS class names used in the markup (helpful for mapping to styles in another framework):

* `child-list`

* `expand-btn`

* `expand-icon`

* `expand-placeholder`

* `node-item`

* `node-label`

* `node-list`

* `node-row`

* `picker-arrow`

* `picker-container`

* `picker-dropdown`

* `picker-label`

* `picker-trigger`

* `picker-value`


### Structural Description

The raw HTML snippet is provided for reference (truncated to the first 200 characters for brevity).

```html
<div class="picker-container" [class.disabled]="disabled" [class.open]="isOpen">
  <label class="picker-label">{{ label() }}</label>

  <div class="picker-trigger" (click)="toggleDropdown()">
    <spa...
```
