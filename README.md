# Clark & Wolcott Masonry & Historic Restoration

A high-performance, responsive web application for **Clark & Wolcott Masonry & Historic Restoration**, serving Greater Rochester, NY, and surrounding regions (Monroe, Ontario, Wayne, and Livingston counties). 

Built with **Angular 21 (Zoneless)**, **Tailwind CSS v4**, and **Express SSR**, this application provides prospective clients with interactive cost estimation tools, portfolio showcases, and detailed information on historic masonry preservation, commercial stone restoration, and custom home masonry.

---

## 🏛️ Business Overview

**Clark & Wolcott** specializes in master-level masonry craftsmanship and preservation:
* **Historic Restoration**: Authentic custom lime mortar matching, historic chimney rebuilds, hand-cut stone restoration, and structural foundation preservation.
* **Commercial Masonry**: Commercial building facade repointing, CMU concrete block wall construction, parapet wall rebuilding, storefront lintels, and institutional church restoration.
* **Home Masonry**: Custom natural stone patios, outdoor fireplaces, brick front steps, retaining walls, and driveway piers.
* **Home Remodeling & Stone Veneer**: Ledger stone accent walls, natural thin-stone veneer house transformations, and structural pier supports.
* **Foundation & Waterproofing**: Stone basement wall repointing, carbon fiber strap stabilization, and interior/exterior drainage systems.

---

## ✨ Key Features & Functionality

### 1. 🧮 Interactive Project Estimate Calculator
* Allows homeowners and commercial property managers to select service categories (*Commercial Masonry, Historic Restoration, Home Masonry, Home Remodeling, Chimney Rebuild, Foundation Waterproofing*).
* Customizes estimate outputs according to project scope (*Small Repair, Medium Project, Full Restoration*).
* Displays instantaneous pricing ranges, local competitor comparisons, estimated timeframes, and potential savings.

### 2. 📸 Interactive Before & After Slider
* Visual dual-layer slider allowing users to drag and inspect real restoration transformations (e.g., historic chimney rebuilds, stone foundations, brick facades).

### 3. 🖼️ Filterable Portfolio Gallery
* Category-filtered work showcase displaying real completed projects across historic, residential, remodeling, and commercial masonry categories.
* Lightbox modal viewing for full-resolution project inspection.

### 4. 📊 Rochester Masonry Market Explorer
* Interactive market overview and cost breakdown guide specifically tailored to Upstate New York masonry trends and pricing structures.

### 5. 🌓 Adaptive Dark / Light Mode
* Smooth theme switching built with Tailwind CSS, optimized for both dark ambient viewing and high-contrast light mode readability.

---

## 🛠️ Technology Stack

* **Framework**: [Angular 21](https://angular.dev/) (Zoneless architecture, Signals state management, Standalone components)
* **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
* **Icons**: [Angular Material Icons](https://material.angular.io/components/icon)
* **Backend / SSR**: Express server (`server.ts`) with Server-Side Rendering support
* **Language**: TypeScript (Strict mode enabled)
* **Linting & Quality**: ESLint with Angular ESLint rules

---

## 🚀 Getting Started

### Prerequisites

* **Node.js**: v20 or higher
* **npm**: v10 or higher

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/your-username/clark-wolcott-masonry.git
   cd clark-wolcott-masonry
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run start
   ```
   Navigate to `http://localhost:3000` in your web browser.

---

## 📁 Project Structure

```
├── public/                     # Static assets (favicons, documents)
├── images/                     # Project portfolio image library
│   ├── Commercial Masonry/     # Commercial storefronts & blockwork
│   ├── Historic Restoration/   # Lime mortar & stone preservation
│   ├── Home Masonry/           # Patios, walkways & brick steps
│   ├── Home Remodeling/        # Stone veneers & interior accent walls
│   ├── before-after/           # High-resolution comparison pairs
│   └── gallery/                # Specialty project gallery
├── src/
│   ├── app/
│   │   ├── app.ts              # Main Angular component logic & state signals
│   │   ├── app.html            # Application template layout
│   │   ├── app.css             # Component-specific styles
│   │   ├── app.config.ts       # Browser app configuration
│   │   └── before-after-slider # Interactive before/after image slider component
│   ├── main.ts                 # Client entry point
│   ├── main.server.ts          # SSR bootstrap context
│   ├── server.ts               # Express server entry point
│   └── styles.css              # Global styles & Tailwind imports
├── angular.json                # Angular CLI configuration
├── package.json                # Dependencies and npm scripts
└── README.md                   # Project documentation
```

---

## 🏷️ License & Credits

* **Business**: Clark & Wolcott Masonry & Historic Restoration (Rochester, NY)
* **Built by**: AI Studio Custom Application Build
