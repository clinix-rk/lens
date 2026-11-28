# Record Dialog Page Design

**File Path**: `src/app/features/complains/record-dialog/record-dialog.html`

## Overview

This page renders a top‑level container with the following primary sections derived from its markup.

## Component Hierarchy

The page composes the following Angular components (custom tags):

* `<app-hierarchical-type-picker>` – custom component

## Layout Details

Key CSS class names used in the markup (helpful for mapping to styles in another framework):

* `cancel-btn`

* `dialog-actions`

* `dialog-content`

* `dialog-title`

* `form-grid`

* `full-width`

* `picker-error-msg`

* `submit-btn`


### Structural Description

The raw HTML snippet is provided for reference (truncated to the first 200 characters for brevity).

```html
<h2 mat-dialog-title class="dialog-title">
  {{ isEditMode ? 'Edit Complaint' : 'Add Complaint' }}
</h2>

<mat-dialog-content class="dialog-content">
  <form [formGroup]="complainForm" (ngSubmit)="onS...
```
