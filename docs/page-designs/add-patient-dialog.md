# Add Patient Dialog Page Design

**File Path**: `src/app/features/patients/add-patient-dialog/add-patient-dialog.html`

## Overview

This page renders a top‑level container with the following primary sections derived from its markup.

## Component Hierarchy

The page composes the following Angular components (custom tags):

* `<app-multi-select-with-add>` – custom component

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

* `half-width`


### Structural Description

The raw HTML snippet is provided for reference (truncated to the first 200 characters for brevity).

```html
<h2 mat-dialog-title class="dialog-title Montserrat-font">Add New Patient</h2>

<form [formGroup]="patientForm" (ngSubmit)="onSubmit()">
  <mat-dialog-content class="dialog-content">
    <div class="f...
```
