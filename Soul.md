# PushKart - Project Soul 🛒

This document captures the absolute "soul" of the PushKart project. It serves as a comprehensive, mathematically precise, and zero-hallucination architectural blueprint for AI agents and developers. Read this file to understand the exact structure, component APIs, state management, class dependencies, and file relations without needing to parse the entire codebase.

---

## 🏗️ Project Architecture & Tech Stack

- **Framework**: Next.js (App Router) — specifically powered by `"next": "^16.2.6"` and `"react": "^19.2.6"` as specified in [package.json](file:///e:/Folders/codes/Push_Kart/package.json).
- **Styling**: Pure Vanilla CSS, centrally managed in [app/globals.css](file:///e:/Folders/codes/Push_Kart/app/globals.css). No Tailwind CSS utility framework is configured or used.
- **Fonts & Typography**: Imported Google Font **Plus Jakarta Sans** (applied globally via Next.js `next/font/google` in the root layout).
- **Icons**: Google **Material Symbols Outlined** loaded via HTML `<link>` tag in the root layout head.
- **Data Layer**: Local, pure-static mock JSON databases located in:
  - Categories: [data/categories.json](file:///e:/Folders/codes/Push_Kart/data/categories.json) (list of store categories with icon names and IDs).
  - Products: [data/products.json](file:///e:/Folders/codes/Push_Kart/data/products.json) (detailed schema containing ID, name, description, category, subcategory, price, originalPrice, discount, images, rating, reviewCount, badge, colors with names and hexes, and specs).

---

## 📁 Complete File Tree

```
Push_Kart/
├── app/                                  # Next.js App Router folders
│   ├── cart/
│   │   └── page.js                       # Cart Page orchestrator
│   ├── contact/
│   │   └── page.js                       # Contact Us Page orchestrator
│   ├── products/
│   │   ├── [id]/
│   │   │   └── page.js                   # Dynamic Product Detail Page (SSG configured)
│   │   └── page.js                       # Product Listing Page (Pagination and Filters mock)
│   ├── globals.css                       # All custom styling classes & CSS Variables
│   ├── layout.js                         # Root layout wrapper (Font initialization + Navbar + Footer)
│   └── page.js                           # Homepage container
├── components/                           # React Components
│   ├── cart/
│   │   ├── CartItem.js                   # Renders a single row in the cart page
│   │   └── OrderSummary.js               # Renders subtotal, discounts, totals and CTAs
│   ├── contact/
│   │   ├── ContactForm.js                # Contact form with validation rules
│   │   ├── ContactHero.js                # Minimal clean header section with SVG logo
│   │   └── ContactInfo.js                # Address, email, phone list and Help Center trigger
│   ├── home/
│   │   ├── CategoryGrid.js               # Maps list of categories from categories.json
│   │   ├── HeroSection.js                # Dynamic modern hero with beautiful bike mascot SVG
│   │   ├── MarqueeStrip.js               # Dual-marquee looping text strip
│   │   ├── PromoSection.js               # Large call-to-action banner for Weekend Specials
│   │   ├── TrendingSection.js            # Curated popular products filtered from products.json
│   │   └── TrustStrip.js                 # Tri-card trust element values (same-day delivery, etc.)
│   ├── layout/
│   │   ├── Footer.js                     # Global bottom footer with link columns & payment cards
│   │   └── Navbar.js                     # Dynamic active-link header with cart & menu controls
│   ├── product-detail/
│   │   ├── DeliveryCheck.js              # Pincode check box (pincode input form)
│   │   ├── ImageGallery.js               # Handles photo slider with preview thumbnails
│   │   ├── ProductInfo.js                # Dynamic info card, color circles, and cart control actions
│   │   ├── RelatedProducts.js            # Slider/Grid of suggested related products
│   │   └── Specifications.js             # Formatted specs table and text description block
│   ├── products/
│   │   ├── FilterSidebar.js              # Multi-faceted filter UI (checkboxes, radio, slider)
│   │   ├── Pagination.js                 # Standardised pagination controller with ellipsis
│   │   ├── ProductCard.js                # Single grid card with hover, badging, and links
│   │   └── ProductGrid.js                # Responsive grid container for cards + sorting dropdown
│   └── ui/
│       ├── Badge.js                      # Atomic status label
│       ├── Breadcrumb.js                 # Location navigation trail
│       ├── Button.js                     # Configurable button with custom variations and icons
│       ├── QuantityControl.js            # Quantity increments/decrements (+/-)
│       └── RatingStars.js                # Five-star rating mapper including fractional half-stars
├── data/
│   ├── categories.json                   # Static categories list
│   └── products.json                     # Static products database
```

---

## 🧩 Component Directory Tree, API Reference, & Working Details

### 🟢 UI Primitives (`components/ui/`)

Atomic components that manage styling standards and receive inputs via props.

#### 1. [Badge.js](file:///e:/Folders/codes/Push_Kart/components/ui/Badge.js)
- **Exports**: `default function Badge({ text, variant = 'default' })`
- **Render Output**: A `<span>` displaying status badges.
- **Classes**: `.badge`, `.badge-${variant}`
- **Working Details**: Uses an attribute `data-badge={text}` for styling hook inside CSS.

#### 2. [Breadcrumb.js](file:///e:/Folders/codes/Push_Kart/components/ui/Breadcrumb.js)
- **Exports**: `default function Breadcrumb({ items })`
- **Props Schema**: `items` is an array of objects: `{ label: string, href?: string }`
- **Render Output**: `<nav aria-label="Breadcrumb" className="breadcrumb">` containing `<ol className="breadcrumb-list">`.
- **Working Details**: Automatically loops items. If an item has an `href`, it wraps in a Next.js `<Link>`. If `index > 0`, it inserts a `chevron_right` icon separator. Non-linked elements utilize `aria-current="page"`.

#### 3. [Button.js](file:///e:/Folders/codes/Push_Kart/components/ui/Button.js)
- **Component Type**: Client Component (`'use client'`)
- **Exports**: `default function Button({ children, variant = 'primary', icon, type = 'button', onClick, className = '' })`
- **Render Output**: `<button type={type} className={"btn btn-" + variant + " " + className} onClick={onClick}>`
- **Working Details**: Renders a material icon (`.btn-icon`) next to the child text if the `icon` prop is passed.

#### 4. [QuantityControl.js](file:///e:/Folders/codes/Push_Kart/components/ui/QuantityControl.js)
- **Component Type**: Client Component (`'use client'`)
- **Exports**: `default function QuantityControl({ quantity = 1, onIncrement, onDecrement })`
- **Render Output**: Wrapper `.quantity-control` containing two buttons (`remove` and `add` material icons) and a `.quantity-value` text span.
- **Working Details**: The decrement button is disabled when `quantity <= 1`.

#### 5. [RatingStars.js](file:///e:/Folders/codes/Push_Kart/components/ui/RatingStars.js)
- **Exports**: `default function RatingStars({ rating = 0, reviewCount = 0 })`
- **Render Output**: Wrapper `.rating-stars` containing `.stars-row`, `.rating-number` and `.review-count`.
- **Working Details**: Loops from 1 to 5. Uses `Math.floor(rating)` to decide when to render solid stars (`star`), fractional numbers to decide on `star_half`, and empty stars (`star`) for the remaining slots. Solid stars have class `.star-filled`, half stars `.star-half`, and empty stars `.star-empty`.

---

### 🌐 Global Layout Components (`components/layout/`)

#### 1. [Navbar.js](file:///e:/Folders/codes/Push_Kart/components/layout/Navbar.js)
- **Component Type**: Client Component (`'use client'`)
- **Exports**: `default function Navbar()`
- **Key Dependencies**: Imports `usePathname` from `next/navigation` to assign `.active` states.
- **Nav Links Config**:
  - Home: `/`
  - Products: `/products`
  - Categories: `/products` (linked directly to the products route)
  - Track Order: `#`
  - Contact: `/contact`
- **Working Details**: Custom vector SVG logo drawing a shopping cart icon with the "PK" typography inside. Renders a `.navbar-hamburger` button, search/account triggers, and a cart badge `.cart-badge` showing a static value of `0`.

#### 2. [Footer.js](file:///e:/Folders/codes/Push_Kart/components/layout/Footer.js)
- **Exports**: `default function Footer()`
- **Render Output**: Renders brand info, an white-themed version of the SVG PK logo, three column links lists (Shop, Support, Company), and a copyright bar with hardcoded VISA, MC, and AMEX card badges.

---

### 🏠 Homepage Sections (`components/home/`)

Homepage components import local JSON data directly and orchestrate visual content.

#### 1. [HeroSection.js](file:///e:/Folders/codes/Push_Kart/components/home/HeroSection.js)
- **Exports**: `default function HeroSection()`
- **Render Output**: Left-hand side content card (`.hero-content`) and a complex SVG graphic on the right (`.hero-animation`).
- **Key Details**: Renders two buttons (`.btn-urgency` and `.btn-ghost`). The SVG mascot incorporates layers like `#warehouse-bg`, `#rider-group`, `#bike`, and `#rider` to draw a stylized cartoon delivery courier riding a blue scooter.

#### 2. [MarqueeStrip.js](file:///e:/Folders/codes/Push_Kart/components/home/MarqueeStrip.js)
- **Exports**: `default function MarqueeStrip()`
- **Working Details**: Statically maps `[...marqueeItems, ...marqueeItems]` in `.marquee-track` to produce a seamless infinite text scroll effect using HTML CSS animation. Items have icons: `bolt`, `workspace_premium`, `inventory_2`, and `card_giftcard`.

#### 3. [CategoryGrid.js](file:///e:/Folders/codes/Push_Kart/components/home/CategoryGrid.js)
- **Exports**: `default function CategoryGrid()`
- **Data Source**: Statically imports categories from [data/categories.json](file:///e:/Folders/codes/Push_Kart/data/categories.json).
- **Working Details**: Renders a standard header with a "View All" link to `/products`. It outputs a responsive `.category-grid` displaying individual `.category-card` units. Clicking a card directs the user to `/products?category=${category.id}`.

#### 4. [TrendingSection.js](file:///e:/Folders/codes/Push_Kart/components/home/TrendingSection.js)
- **Exports**: `default function TrendingSection()`
- **Data Source**: Reads [data/products.json](file:///e:/Folders/codes/Push_Kart/data/products.json) directly.
- **Working Details**: Filters products matching specific IDs: `aura-smartwatch-pro`, `sonicflow-headphones`, `artisan-ceramic-mug-set`, and `lumina-modern-desk-lamp`. Renders these inside a `.trending-grid` grid layout using `<ProductCard>`.

#### 5. [TrustStrip.js](file:///e:/Folders/codes/Push_Kart/components/home/TrustStrip.js)
- **Exports**: `default function TrustStrip()`
- **Working Details**: Maps structural trust signals (Same-Day Delivery, Secure Shopping, Easy 30-Day Returns) into small descriptive cards (`.trust-item-card`) using Google symbols.

#### 6. [PromoSection.js](file:///e:/Folders/codes/Push_Kart/components/home/PromoSection.js)
- **Exports**: `default function PromoSection()`
- **Render Output**: Statically renders an app promotion banner (`.promo-card`) offering `20% Off` code `APP20` along with a white-themed PK logo.

---

### 🛒 Shopping Cart Components (`components/cart/`)

#### 1. [CartItem.js](file:///e:/Folders/codes/Push_Kart/components/cart/CartItem.js)
- **Exports**: `default function CartItem({ item })`
- **Props Schema**: `item` represents a selected product: `{ id, name, price, originalPrice, quantity, variant, image }`
- **Render Output**: Responsive card row `.cart-item` with specific `.cart-item-image`, details, and action row.
- **Working Details**: Shows variant text if present. Integrates `<QuantityControl>` inside `.cart-item-bottom` passing `quantity={item.quantity}` directly (note: no modification callbacks are implemented here yet). The delete trigger is `.cart-item-delete`.

#### 2. [OrderSummary.js](file:///e:/Folders/codes/Push_Kart/components/cart/OrderSummary.js)
- **Exports**: `default function OrderSummary({ subtotal = 0, discount = 0, delivery = 0, total = 0, itemCount = 0 })`
- **Working Details**: Statically displays numerical values in lines: `.order-line` for items count, `.discount-line` (with negative class sign), and total values. It contains an input fields element for applying promo codes (`.promo-input` + `.promo-apply-btn`) and a proceed action button (`.checkout-btn`).

---

### ✉️ Contact Components (`components/contact/`)

#### 1. [ContactHero.js](file:///e:/Folders/codes/Push_Kart/components/contact/ContactHero.js)
- **Exports**: `default function ContactHero()`
- **Working Details**: Statically displays introductory header text `.contact-hero-title` and a dark SVG theme variant of the PK Logo.

#### 2. [ContactInfo.js](file:///e:/Folders/codes/Push_Kart/components/contact/ContactInfo.js)
- **Exports**: `default function ContactInfo()`
- **Working Details**: Renders a list of items mapped from `contactChannels` (Email Support, Phone, and Headquarters Address) using specific anchor hooks (`mailto:` and `tel:`). It appends a Help trigger card at the bottom (`.help-center-card`).

#### 3. [ContactForm.js](file:///e:/Folders/codes/Push_Kart/components/contact/ContactForm.js)
- **Exports**: `default function ContactForm()`
- **Validation Constraints**: 
  - Full Name: `minLength={2}`
  - Email: `type="email"`
  - Subject: Select dropdown offering Order Issue (`order`), Product Question (`product`), Shipping (`shipping`), Returns (`returns`), or General inquiry (`general`).
  - Message: `textarea` with `minLength={10}` and `rows={6}`.

---

### 📦 Product Detail Components (`components/product-detail/`)

#### 1. [ImageGallery.js](file:///e:/Folders/codes/Push_Kart/components/product-detail/ImageGallery.js)
- **Component Type**: Client Component (`'use client'`)
- **Exports**: `default function ImageGallery({ images = [], productName = '' })`
- **Internal State**: `activeIndex` (integer representing current selection index, defaults to `0`).
- **Working Details**: Implements prev/next image slider triggers that loop array index bounds. Displays an `.gallery-stock-badge` with "In Stock" text. Underneath the main image, it lists responsive `.gallery-thumbnails` only if `images.length > 1`.

#### 2. [ProductInfo.js](file:///e:/Folders/codes/Push_Kart/components/product-detail/ProductInfo.js)
- **Component Type**: Client Component (`'use client'`)
- **Exports**: `default function ProductInfo({ product })`
- **Internal State**:
  - `selectedColor` (defaults to first object array color `product.colors?.[0]?.name || null`).
  - `quantity` (integer controlling local counter, defaults to `1`).
- **Working Details**: Displays product name, category, prices, and reviews rating count. Builds an interactive round color button palette using background-colors mapped directly from `color.hex`. Clicking a color circle updates the active state name text dynamically. Uses `<QuantityControl>` to modify state using standard set counters.

#### 3. [DeliveryCheck.js](file:///e:/Folders/codes/Push_Kart/components/product-detail/DeliveryCheck.js)
- **Exports**: `default function DeliveryCheck()`
- **Working Details**: Statically displays input area box `.delivery-input` with standard attributes (`maxLength={6}`) allowing users to input values, alongside a check trigger button `.delivery-check-btn`.

#### 4. [Specifications.js](file:///e:/Folders/codes/Push_Kart/components/product-detail/Specifications.js)
- **Exports**: `default function Specifications({ specs = {}, description = '' })`
- **Working Details**: De-structures specifications mapping. Iterates key-value entries rendering spec lines (`.spec-row`) in a semantic layout next to the raw text description block.

#### 5. [RelatedProducts.js](file:///e:/Folders/codes/Push_Kart/components/product-detail/RelatedProducts.js)
- **Exports**: `default function RelatedProducts({ products = [], title = 'Customers Also Bought' })`
- **Working Details**: Renders a custom styled card layout. Maps incoming related items array using standard ProductCards in a `.related-grid` list.

---

### 📂 Product Catalog Components (`components/products/`)

#### 1. [ProductCard.js](file:///e:/Folders/codes/Push_Kart/components/products/ProductCard.js)
- **Component Type**: Client Component (`'use client'`)
- **Exports**: `default function ProductCard({ product })`
- **Props Schema**: `product` is a database product object model.
- **Dependencies**: Imports `<Badge>` and `<RatingStars>`.
- **Working Details**: Renders product tags, badge labels (transformed to CSS safe class variant name using lowercase replace rules), titles, pricing structures, and ratings. The wishlist and shopping cart buttons call `e.preventDefault()` to avoid triggering page redirect navigation via standard wrapper Anchor link rules.

#### 2. [ProductGrid.js](file:///e:/Folders/codes/Push_Kart/components/products/ProductGrid.js)
- **Exports**: `default function ProductGrid({ products = [], totalCount = 0, categoryName = 'All Products' })`
- **Working Details**: Displays standard text counts of products. Renders a Sort drop-down container selectors (Recommended, Price Low-High, Price High-Low, Rating, and Newest) and prints card grids.

#### 3. [FilterSidebar.js](file:///e:/Folders/codes/Push_Kart/components/products/FilterSidebar.js)
- **Exports**: `default function FilterSidebar({ categories = [] })`
- **Working Details**: Sidebar rendering selectors. Uses `categories` array mapping labels to checkbox inputs. Renders a pricing range slider (0-100, default 50), rating stars radio group selectors, and a binary switch checkbox element toggle for "In Stock Only".

#### 4. [Pagination.js](file:///e:/Folders/codes/Push_Kart/components/products/Pagination.js)
- **Exports**: `default function Pagination({ currentPage = 1, totalPages = 1 })`
- **Working Details**: Formulates standard index numbers and inserts ellipses where ranges break (`pages.push('...')`). Renders a centered list with customized `active` button styling applied directly.

---

## 🔄 Dynamic Flow & Structural Relationships

### 1. Root Layout Flow
```mermaid
graph TD
    A[app/layout.js] -->|Injects font class| B[plusJakartaSans]
    A -->|Renders Layout header| C[components/layout/Navbar]
    A -->|Renders Layout footer| D[components/layout/Footer]
    A -->|Outputs dynamic views| E[main#main-content]
```

### 2. Products Detail Route Routing & Render Architecture (`/products/[id]`)
- Dynamic routes use parameters fetching detailed ID strings in [app/products/[id]/page.js](file:///e:/Folders/codes/Push_Kart/app/products/[id]/page.js).
- Employs static side generation: `generateStaticParams()` returns pre-configured IDs extracted directly from the products array map.
- Metadatas are resolved asynchronously via `generateMetadata({ params })`.
- Orchestrator layout links child components:
```mermaid
graph TD
    Detail[app/products/id/page.js] -->|Breadcrumb array| BC[components/ui/Breadcrumb]
    Detail -->|product.images| Gallery[components/product-detail/ImageGallery]
    Detail -->|product info details| Info[components/product-detail/ProductInfo]
    Detail -->|static display| Delivery[components/product-detail/DeliveryCheck]
    Detail -->|product specs & desc| Specs[components/product-detail/Specifications]
    Detail -->|filtered related list| Related[components/product-detail/RelatedProducts]
```

### 3. Shopping Cart Data & Visual Layout Flow
- [app/cart/page.js](file:///e:/Folders/codes/Push_Kart/app/cart/page.js) reads products databases locally. It filters out a hardcoded array list (`aeroknit-running-shoes`, `sonicpulse-headphones`, `chronos-series5-smartwatch`) representing active cart states.
- It computes calculations (subtotal, discount, delivery, total) and passes standard static variables to UI sections.
- Orchestrates:
```mermaid
graph TD
    Cart[app/cart/page.js] -->|Iterates lists| Item[components/cart/CartItem]
    Cart -->|State aggregates| Order[components/cart/OrderSummary]
    Item -->|Passes quantities| Qty[components/ui/QuantityControl]
```

---

## 💡 Key Design Rules & Development Guidelines

1. **Keep CSS Centralized**: Write all custom style classes directly in [app/globals.css](file:///e:/Folders/codes/Push_Kart/app/globals.css). Do not use inline styles unless setting background variables (e.g., dynamically setting colour swatch hex codes in `ProductInfo.js`).
2. **Handle Event Interceptions**: Anchor wrappers wrap product listings. Any child button inside cards (e.g. wishlist, checkout icons) must call `e.preventDefault()` to stop propagation.
3. **Strict Client vs Server boundaries**: Mark Client components with `'use client'` strictly if using states (`useState`), effects, or client navigation APIs (e.g., `usePathname`).
4. **Mocked UI state limits**: Currently, features like filters, cart quantities, item additions, check-out flows, and pincode searches are fully styled visual mocks. Their state mutations do not persist back to JSON endpoints. When introducing dynamic react context states later, preserve these layout class hooks.
