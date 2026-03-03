# RSO Frontend Uplift – Technical README

## Overview

This repository represents the modernised frontend implementation of the Registered Suitable Operators (RSO) application.

The uplift replaces legacy PHP-rendered views and jQuery-based scripts with a modular ES6 JavaScript architecture. The goal is to improve maintainability, performance, clarity, and long‑term sustainability of the codebase.

---

# Why We Use ES6 JavaScript

The primary driver for adopting ES6 JavaScript in this uplift is the mandatory use of **QGDS Bootstrap 5** for styling.

Bootstrap 5 (used by QGDS):

* Removed jQuery as a dependency
* Is built for modern browser environments
* Uses native DOM APIs for interactive components
* Aligns with ES6 module-based architecture

Because Bootstrap 5 no longer supports legacy jQuery-based interaction patterns, any new interactive behaviour must use modern JavaScript standards.

Therefore, ES6 is not just a technical preference — it is required to ensure compatibility with the QGDS Bootstrap 5 styling framework and CCS compliance requirements.

Additional benefits (such as modular structure, maintainability, and cleaner code organisation) are secondary advantages of aligning with this requirement.

---

## 2. Modular Architecture

Each page has its own JavaScript module:

```
search/rso.js
results/rso.js
pages/rso.js
js/api.js
js/config.js
```

Benefits:

* Clear separation of concerns
* No global variable pollution
* Easier debugging
* Independent page logic
* Scalable structure for future features

---

## 3. Improved Maintainability

With ES6 modules:

* Each file has a clear responsibility
* Shared logic lives in `api.js` and `config.js`
* Code is easier to test and refactor
* Developers can quickly understand page flow

This structure supports long‑term sustainability rather than short-term patching.

---

# Why the New Repository Structure Looks Like This

```
assets/
js/
    api.js
    config.js
search/
    rso.html
    rso.js
results/
    rso.html
    rso.js
pages/
    rso.html
    rso.js
```

## Design Principles

### 1. Page-Based Modules

Each page owns its own logic.

This prevents:

* Cross-page side effects
* Unnecessary JS loading
* Global state collisions

### 2. Shared Infrastructure Layer

`js/api.js`

* Handles all API calls
* Centralised error handling
* Configurable base URLs

`js/config.js`

* Environment-specific settings
* API base URL
* Document base URL

This keeps environment configuration separate from business logic.

---

# How We Converted from PHP to Pure JavaScript

## Previous Architecture

Legacy flow:

* PHP rendered HTML
* PHP injected data directly into views
* jQuery enhanced behaviour
* Server handled most logic

Problems:

* Tight coupling between frontend and backend
* Hard to test independently
* Limited reusability
* Difficult to modernise incrementally

---

## New Architecture

Modern flow:

1. HTML renders static layout
2. JavaScript reads query parameters
3. JavaScript calls API endpoints
4. API returns JSON
5. JS dynamically renders content

This is a client-driven architecture.

---

## Example Conversion Pattern

### Old PHP

```php
echo $row['holder'];
```

### New JavaScript

```js
const data = await apiGet("rso?holder=" + holder);
renderTable(data);
```

---

# How We Handle Data Flow Now

## Search Page

* Collect form values
* Build `URLSearchParams`
* Redirect to results page with query string

## Results Page

* Read query parameters
* Call `/api/rso`
* Render table

## Details Page

* Read `id` parameter
* Call `/api/rso/{id}`
* Render structured detail view

---

# Benefits of This Uplift

## 1. Clear Separation of Responsibilities

* Backend = data provider (API only)
* Frontend = rendering and interaction

## 2. Easier Future Enhancements

We can now:

* Add filtering without backend page changes
* Add pagination logic independently
* Introduce frontend frameworks later if required

## 3. Improved Debugging

Because:

* API responses are visible in Network tab
* Each page script is isolated
* Errors are easier to trace

---

# Why This Approach Is Future-Proof

* Compatible with modern frameworks if adopted later
* Easy to migrate to TypeScript
* Ready for bundlers (Vite/Webpack) if needed
* Aligns with industry standards

---

# Migration Strategy Summary

1. Identify PHP-rendered components
2. Replace with static HTML structure
3. Move data fetching to API endpoints
4. Create page-specific JS modules
5. Replace jQuery with native DOM APIs
6. Centralise configuration and API logic

This ensures controlled, incremental migration rather than a risky full rewrite.

---

# Styling Standard – QGDS Bootstrap 5 Requirement

## Queensland Government Design System (QGDS)

This uplift adopts the official Queensland Government Design System (QGDS) Bootstrap 5 framework:

[https://github.com/qld-gov-au/qgds-bootstrap5](https://github.com/qld-gov-au/qgds-bootstrap5)

This is a mandatory CCS styling requirement and ensures:

* Visual consistency across Queensland Government digital services
* Accessibility compliance (WCAG standards)
* Standardised UI components
* Government-approved design tokens and patterns

---

## Why ES6 Is Required for QGDS

The adoption of ES6 JavaScript is directly driven by the requirement to use QGDS Bootstrap 5.

Bootstrap 5 (used by QGDS):

* Removed jQuery as a dependency
* Uses native DOM APIs
* Is built around modern JavaScript standards
* Assumes ES6-compatible browser environments

Because Bootstrap 5 no longer supports legacy jQuery-based interaction patterns, any new interactive behaviour must use modern JavaScript.

Therefore, to remain compliant with QGDS Bootstrap 5 and CCS standards:

* We use ES6 modules (`type="module"`)
* We use `import` / `export` for structure
* We use `addEventListener`, `classList`, `fetch`, and other native APIs
* We avoid introducing new jQuery-based plugins for new functionality

In short:

**We use ES6 JavaScript because QGDS Bootstrap 5 requires a modern, non-jQuery architecture.**

This ensures technical alignment with Queensland Government digital standards and avoids future compatibility issues.

---

# Styling Standard – QGDS Bootstrap 5 Requirement

## Queensland Government Design System (QGDS)

This uplift adopts the official Queensland Government Design System (QGDS) Bootstrap 5 framework:

[https://github.com/qld-gov-au/qgds-bootstrap5](https://github.com/qld-gov-au/qgds-bootstrap5)

This is a mandatory CCS styling requirement and ensures:

* Visual consistency across Queensland Government digital services
* Accessibility compliance (WCAG standards)
* Standardised UI components
* Government-approved design tokens and patterns

---

## Why ES6 Is Required for QGDS

Bootstrap 5 (used by QGDS):

* Does not depend on jQuery
* Uses native DOM APIs
* Encourages modern JavaScript patterns
* Aligns with ES6 module-based architecture

To integrate cleanly with QGDS Bootstrap 5 components, our frontend must:

* Use ES6 modules (`type="module"`)
* Use native DOM APIs for interactivity
* Avoid introducing new legacy jQuery-based plugins for new features

This ensures compatibility, maintainability, and alignment with Queensland Government digital standards.

---

# Assets Folder

The `assets/` directory contains static frontend resources required by the application. This typically includes:

* CSS files (including QGDS Bootstrap 5 styles)
* Images and icons
* Fonts
* Static design resources

The purpose of the `assets/` folder is to:

* Separate static resources from application logic
* Keep styling and visual assets independent from JavaScript modules
* Align with standard frontend project structure practices

No business logic should live inside `assets/`. It is strictly for static resources.

---

# How to Run the Application

## Prerequisites

* Node.js (if using a local dev server)
* Backend API running (e.g., Azure Functions at `localhost:7071`)

## Local Development Steps

1. Start the backend API (Azure Functions)

   The backend remains an **Azure Functions** application as per the existing implementation.

   Run it locally with CORS enabled for the frontend dev server:

   ```
   func start --cors "http://localhost:3000"
   ```

2. Start the frontend server (example using a simple static server):

   ```
   npx serve .
   ```

   (Use whichever static/dev server is standard for the project; the key requirement is that the frontend is served from `http://localhost:3000` if you are using the CORS command above.)

3. Open the application in your browser:

   ```
   http://localhost:3000/search/rso
   ```

4. Use the search page to query records. Results will be fetched dynamically from the API and rendered on the results page.

## Environment Configuration

Environment-specific settings (API base URL, document base URL, etc.) are managed in:

```
js/config.js
```

Ensure the correct API base URL is configured for:

* Local development
* Test environment
* Production

---

# Testing

## Backend API Testing

The backend remains implemented using Azure Functions. API endpoints can be tested independently before validating frontend behaviour.

### Local API Testing

1. Start Azure Functions locally:

   ```bash
   func start --cors "http://localhost:3000"
   ```

2. Test endpoints directly in the browser or using Postman:

   ```
   http://localhost:7071/api/rso?holder=Barry
   ```

3. Verify:

   * HTTP status is 200
   * JSON response structure is correct
   * Expected records are returned

* Screenshots of endpoint calls and responses can be included here for documentation purposes.
![alt text](image.png)
![alt text](image-1.png)
![alt text](image-2.png)
---

## Frontend Testing

### Search Page

* Enter search criteria (e.g. Customer Name)
* Click Search
* Confirm the URL updates with query parameters
* Confirm navigation to `/results/rso.html`

### Results Page

* Verify API call is triggered (check Network tab)
* Confirm records render correctly
* Validate links to detail pages

### Details Page

* Confirm record ID is read from query string
* Confirm detailed API call is made
* Validate structured data display

* Screenshots of the frontend pages and Network tab requests should be added here to demonstrate successful integration between frontend and backend.

![alt text](image-3.png)
![alt text](image-4.png)
![alt text](image-5.png)
---

## Browser Debugging

Use Chrome DevTools to:

* Inspect Network requests
* Verify API responses
* Confirm ES6 modules are loading
* Check for JavaScript errors

This ensures both the API layer and the frontend module layer are functioning correctly.

---

# Conclusion

This uplift modernises the RSO frontend by:

* Removing legacy PHP view coupling
* Eliminating jQuery dependency
* Introducing modular ES6 architecture
* Improving performance and maintainability
* Aligning with modern web development standards

The result is a cleaner, more maintainable, and future-ready codebase.
