# Print Details Dialog Page Design

**File Path**: `src/app/features/prescriptions/print-details-dialog/print-details-dialog.html`

## Overview

This page renders a top‑level container with the following primary sections derived from its markup.

## Component Hierarchy

No custom Angular components detected.

## Layout Details

Key CSS class names used in the markup (helpful for mapping to styles in another framework):

* `btn-submit`

* `dialog-actions`

* `dialog-content`

* `dialog-title`

* `form-grid`

* `full-width`


### Structural Description

The raw HTML snippet is provided for reference (truncated to the first 200 characters for brevity).

```html
<h2 mat-dialog-title class="dialog-title">Prescription print details</h2>

<form [formGroup]="form" (ngSubmit)="onGenerate()">
  <mat-dialog-content class="dialog-content">
    <div class="form-grid">...
```
