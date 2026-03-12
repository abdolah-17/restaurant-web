# Noor Ember Restaurant Website

A static multi-page restaurant website for the **Noor Ember** brand, focused on a modern dining presentation and a guided ordering flow.

## Overview

This project is built with:

- `HTML`
- `CSS`
- `JavaScript` with no framework

It does not require a build step or package installation to run locally.

## Pages

- `index.html`: landing page with hero content, quick search, featured categories, and featured dishes.
- `categories.html`: category overview page for pizza, burgers, and momo.
- `category-foods.html`: interactive menu page with category filtering and URL-based search.
- `order.html`: order page with live pricing, quantity updates, add-ons, and ETA feedback.

## Features

- Responsive layout for desktop and mobile.
- Custom mobile navigation menu.
- Scroll reveal animations.
- Category-based menu filtering.
- Search flow from the home page and menu page.
- Live order total updates.
- Selected dish data passed through `URL query parameters`.

## Run the Project

### Fastest option

Open `index.html` directly in your browser.

### Local server

From the project folder, run:

```powershell
python -m http.server 8000
```

Then open:

```text
http://localhost:8000
```

### VS Code

You can also use the `Live Server` extension and open `index.html`.

## Project Structure

```text
Resturant-web/
|-- index.html
|-- categories.html
|-- category-foods.html
|-- order.html
|-- css/
|   `-- style.css
|-- js/
|   `-- main.js
|-- images/
|   |-- bg.jpg
|   |-- burger.jpg
|   |-- logo.png
|   |-- menu-burger.jpg
|   |-- menu-momo.jpg
|   |-- menu-pizza.jpg
|   |-- momo.jpg
|   `-- pizza.jpg
```

## Frontend Logic

`js/main.js` handles:

- mobile menu behavior
- header state on scroll
- reveal-on-scroll animations
- menu filtering and search context
- live order summary updates
- automatic copyright year

## Customization

For quick edits:

- content and copy: `HTML` files
- colors, typography, layout, and effects: `css/style.css`
- interactions and page behavior: `js/main.js`
- images: `images/`

## Note

External fonts are loaded from `Google Fonts` inside the page files.
