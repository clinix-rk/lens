# Patient Detail Page Design

**File Path**: `src/app/features/patients/patient-detail/patient-detail.html`

## Overview

This page renders a top‑level container with the following primary sections derived from its markup.

## Component Hierarchy

The page composes the following Angular components (custom tags):

* `<app-complains>` – custom component

* `<app-payments>` – custom component

* `<app-prescriptions>` – custom component

* `<app-suggestions>` – custom component

* `<app-treatments>` – custom component

## Layout Details

Key CSS class names used in the markup (helpful for mapping to styles in another framework):

* `Montserrat-font`

* `action-btn`

* `age-gender-sub`

* `back-btn`

* `badge`

* `badge-danger`

* `badge-empty`

* `badge-list`

* `basic-info-card`

* `body-large`

* `btn-icon`

* `card-details-grid`

* `card-primary-info`

* `case-badge`

* `case-badge-container`

* `custom-tabs`

* `detail-item`

* `detail-label`

* `detail-label-container`

* `detail-value`

* `details-tab-section`

* `error-icon`

* `error-state`

* `header-actions`

* `header-left`

* `header-row`

* `hover-lift`

* `info-btn`

* `inline-add-btn`

* `loading-state`

* `name-container`

* `patient-detail-container`

* `patient-name`

* `pdf-btn`

* `tab-content`

* `text-secondary`

* `title-large`

* `title-medium`


### Structural Description

The raw HTML snippet is provided for reference (truncated to the first 200 characters for brevity).

```html
<div class="patient-detail-container">
  @if (isLoading()) {
    <div class="loading-state">
      <span class="body-large text-secondary">Loading patient details...</span>
    </div>
  } @else if (er...
```
