# Doctor Dialog Page Design

**File Path**: `src/app/features/doctors/doctor-dialog/doctor-dialog.html`

## Overview

This page renders a top‑level container with the following primary sections derived from its markup.

## Component Hierarchy

No custom Angular components detected.

## Layout Details

Key CSS class names used in the markup (helpful for mapping to styles in another framework):

* `Montserrat-font`

* `btn-cancel`

* `btn-submit`

* `dialog-actions`

* `dialog-content`

* `dialog-title`

* `form-grid`

* `full-width`


### Structural Description

The raw HTML snippet is provided for reference (truncated to the first 200 characters for brevity).

```html
<h2 mat-dialog-title class="dialog-title Montserrat-font">
  {{ isEditMode() ? 'Edit Doctor Profile' : 'Add New Doctor' }}
</h2>

<form [formGroup]="doctorForm" (ngSubmit)="onSubmit()">
  <mat-dialog-...
```
