# Doctor Detail Page Design

**File Path**: `src/app/features/doctors/doctor-detail/doctor-detail.html`

## Overview

This page renders a top‑level container with the following primary sections derived from its markup.

## Component Hierarchy

No custom Angular components detected.

## Layout Details

Key CSS class names used in the markup (helpful for mapping to styles in another framework):

* `Montserrat-font`

* `action-btn`

* `avatar-gradient`

* `avatar-icon`

* `avatar-wrapper`

* `back-btn`

* `badge-item`

* `badge-label`

* `badge-value`

* `body-large`

* `body-medium`

* `box-label`

* `box-value`

* `btn-icon`

* `card-body`

* `card-header`

* `coming-soon-badge`

* `disabled-card`

* `doctor-detail-container`

* `doctor-name`

* `edit-btn`

* `error-icon`

* `error-state`

* `header-actions`

* `header-icon`

* `header-left`

* `header-row`

* `hover-lift`

* `identity-card`

* `identity-info`

* `info-badges`

* `loading-state`

* `metric-card`

* `metric-icon-wrapper`

* `metric-info`

* `metric-label`

* `metric-value`

* `metrics-grid`

* `metrics-section`

* `prefix-badge`

* `prefix-example-box`

* `profile-card`

* `profile-layout-grid`

* `role-sub`

* `section-title`

* `system-info-card`

* `text-primary`

* `text-secondary`

* `title-large`

* `title-medium`


### Structural Description

The raw HTML snippet is provided for reference (truncated to the first 200 characters for brevity).

```html
<div class="doctor-detail-container">
  @if (isLoading()) {
    <div class="loading-state">
      <span class="body-large text-secondary">Loading doctor profile...</span>
    </div>
  } @else if (erro...
```
