# Multi Select With Add Page Design

**File Path**: `src/app/shared/components/multi-select-with-add/multi-select-with-add.html`

## Overview

This page renders a top‑level container with the following primary sections derived from its markup.

## Component Hierarchy

No custom Angular components detected.

## Layout Details

Key CSS class names used in the markup (helpful for mapping to styles in another framework):

* `custom-add-btn`

* `custom-add-container`

* `custom-add-field`


### Structural Description

The raw HTML snippet is provided for reference (truncated to the first 200 characters for brevity).

```html
<mat-form-field appearance="outline" style="width: 100%">
  <mat-label>{{ label() }}</mat-label>
  <mat-select
    [value]="selectedValue"
    (valueChange)="onValueChange($event)"
    multiple
    [p...
```
