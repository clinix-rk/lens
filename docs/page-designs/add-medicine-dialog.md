# Add Medicine Dialog Page Design

**File Path**: `src/app/features/prescriptions/add-medicine-dialog/add-medicine-dialog.html`

## Overview

This page renders a top‑level container with the following primary sections derived from its markup.

## Component Hierarchy

No custom Angular components detected.

## Layout Details

Key CSS class names used in the markup (helpful for mapping to styles in another framework):

* `cancel-btn`

* `dialog-actions`

* `dialog-content`

* `dialog-title`

* `form-grid`

* `full-width`

* `submit-btn`


### Structural Description

The raw HTML snippet is provided for reference (truncated to the first 200 characters for brevity).

```html
<h2 mat-dialog-title class="dialog-title">Create New Medicine</h2>

<mat-dialog-content class="dialog-content">
  <form [formGroup]="medicineForm" (ngSubmit)="onSubmit()" class="form-grid">
    <mat-f...
```
