# Patient Info Dialog Page Design

**File Path**: `src/app/features/patients/patient-detail/patient-info-dialog/patient-info-dialog.html`

## Overview

This page renders a top‑level container with the following primary sections derived from its markup.

## Component Hierarchy

The page composes the following Angular components (custom tags):

* `<app-multi-select-with-add>` – custom component

## Layout Details

Key CSS class names used in the markup (helpful for mapping to styles in another framework):

* `Montserrat-font`

* `badge`

* `badge-danger`

* `badge-empty`

* `badge-list`

* `btn-cancel`

* `btn-icon`

* `btn-submit`

* `case-no-text`

* `clinical-info`

* `dialog-actions`

* `dialog-content`

* `dialog-title`

* `edit-mode`

* `form-grid`

* `full-width`

* `half-width`

* `info-cell`

* `info-grid`

* `info-label`

* `info-value`

* `inline-icon`

* `text-highlight`

* `view-mode`


### Structural Description

The raw HTML snippet is provided for reference (truncated to the first 200 characters for brevity).

```html
<h2 mat-dialog-title class="dialog-title Montserrat-font">
  @if (isEditMode()) {
    Edit Patient Information
  } @else {
    Patient Details - <span class="case-no-text">{{ patient().caseNo }}</span...
```
