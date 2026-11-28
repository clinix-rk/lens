# Sidebar Page Design

**File Path**: `src/app/core/components/sidebar/sidebar.html`

## Overview

This page renders a top‑level container with the following primary sections derived from its markup.

## Component Hierarchy

No custom Angular components detected.

## Layout Details

Key CSS class names used in the markup (helpful for mapping to styles in another framework):

* `active-indicator`

* `collapse-toggle-btn`

* `logo-brand`

* `logo-text`

* `logo-text-collapsed`

* `nav-icon`

* `nav-item`

* `nav-label`

* `sidebar-logo`

* `sidebar-navigation`

* `sidebar-personal`

* `sidebar-wrapper`


### Structural Description

The raw HTML snippet is provided for reference (truncated to the first 200 characters for brevity).

```html
<div class="sidebar-wrapper" [class.collapsed]="collapsed()">
  <!-- Part 1: Logo -->
  <div class="sidebar-logo">
    <div class="logo-brand">
      @if (!collapsed()) {
        <span class="logo-tex...
```
