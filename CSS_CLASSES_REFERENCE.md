# Product Details Page - CSS Classes Reference

## New CSS Classes Added to styles.css

### Main Container Classes

#### `.product-details-page`
- **Purpose:** Main wrapper for the product details page content
- **Properties:** padding: 3rem 0, background: white
- **Usage:** Applied to `<main>` element

#### `.product-detail-section`
- **Purpose:** Two-column grid layout for product image and info
- **Properties:** 
  - grid-template-columns: 1fr 1fr
  - gap: 4rem
  - Responsive: Stacks to 1fr on mobile
- **Usage:** Main `<section>` containing image and product info

### Product Image Classes

#### `.product-image-container`
- **Purpose:** Sticky container for product image
- **Properties:** position: sticky, top: 120px
- **Responsive:** Changes to static on tablets (768px)
- **Usage:** Left column wrapper for product image

#### `.product-image-wrapper`
- **Purpose:** Styled container with background for product image
- **Properties:**
  - background: cream
  - border-radius: 20px
  - padding: 2rem
  - min-height: 400px
  - box-shadow with hover effect
- **Effects:** Hover enlarges shadow and scales image
- **Usage:** Direct parent of product image

#### `.product-main-image`
- **Purpose:** The actual product image element
- **Properties:**
  - max-width: 100%
  - max-height: 450px
  - object-fit: contain
  - border-radius: 15px
  - Hover: scale(1.05)
- **Usage:** `<img>` tag with id="product-detail-image"

### Product Information Classes

#### `.product-info-wrapper`
- **Purpose:** Right column wrapper for all product information
- **Properties:** padding: 1rem 0
- **Usage:** Container for product-info div

#### `.product-info`
- **Purpose:** Flex column container for product details
- **Properties:**
  - display: flex
  - flex-direction: column
  - gap: 1.5rem
- **Usage:** Parent of all product info elements

#### `.product-title`
- **Purpose:** Product name/title heading
- **Properties:**
  - font-size: 2.5rem
  - font-weight: 700
  - color: primary-green
  - line-height: 1.3
- **Responsive:** 
  - 1024px: 2rem
  - 768px: 1.8rem
  - 600px: 1.5rem
- **Usage:** `<h1>` element with dynamic product name

#### `.product-rating`
- **Purpose:** Container for star rating and review count
- **Properties:**
  - display: flex
  - align-items: center
  - gap: 1rem
- **Usage:** Div containing stars and rating text

##### `.product-rating .stars`
- **Purpose:** Star icons display
- **Properties:**
  - display: flex
  - gap: 0.25rem
  - color: accent-yellow
  - font-size: 1rem
- **Usage:** Container for `<i class="fas fa-star">` icons

##### `.product-rating .rating-text`
- **Purpose:** Text display for review count
- **Properties:**
  - color: text-light
  - font-size: 0.95rem
- **Usage:** `<span>` with "(128 reviews)"

#### `.product-detail-description`
- **Purpose:** Product description paragraph
- **Properties:**
  - font-size: 1.1rem
  - color: text-light
  - line-height: 1.7
  - margin: 0
- **Usage:** `<p>` element with product description

#### `.product-price-section`
- **Purpose:** Container for price and stock status
- **Properties:**
  - display: flex
  - align-items: center
  - gap: 1.5rem
  - padding: 1.5rem 0
  - border-top & border-bottom: 1px solid
- **Usage:** Div separating price section from other info

#### `.product-detail-price`
- **Purpose:** Price display element
- **Properties:**
  - font-size: 2.2rem
  - font-weight: 700
  - color: accent-yellow
  - margin: 0
- **Responsive:**
  - 768px: 1.8rem
  - 600px: 1.5rem
- **Usage:** `<p>` showing product price

#### `.product-stock`
- **Purpose:** Stock status indicator
- **Properties:**
  - display: flex
  - align-items: center
  - gap: 0.5rem
  - color: #27ae60 (green)
  - font-weight: 600
- **Usage:** `<p>` showing "In Stock" with checkmark icon

### Trust Badges Classes

#### `.product-details-highlight`
- **Purpose:** Container for 3 trust badges
- **Properties:**
  - display: grid
  - grid-template-columns: repeat(3, 1fr)
  - gap: 1rem
  - padding: 1.5rem
  - background: rgba(74, 124, 89, 0.05)
  - border-radius: 15px
- **Responsive:**
  - 1024px: Changes to 1fr (stacked)
  - 768px: 1fr (stacked)
- **Usage:** Div containing 3 `.highlight-item` elements

#### `.highlight-item`
- **Purpose:** Individual trust badge
- **Properties:**
  - display: flex
  - flex-direction: column
  - align-items: center
  - gap: 0.5rem
  - text-align: center
- **Usage:** Div with icon and text for each badge

##### `.highlight-item i`
- **Purpose:** Icon styling
- **Properties:**
  - font-size: 1.5rem
  - color: primary-green
- **Usage:** Font Awesome icon

##### `.highlight-item span`
- **Purpose:** Badge text
- **Properties:**
  - font-size: 0.9rem
  - color: text-dark
  - font-weight: 500
- **Usage:** Text label for badge

### Product Options Classes

#### `.product-detail-ingredients`
- **Purpose:** Ingredients highlight box
- **Properties:**
  - padding: 1rem
  - background: cream
  - border-radius: 10px
  - border-left: 4px solid primary-green
- **Usage:** Div with ingredients list

#### `.product-options`
- **Purpose:** Container for product customization options
- **Properties:**
  - display: flex
  - flex-direction: column
  - gap: 0.5rem
- **Usage:** Div wrapping size and quantity selectors

##### `.product-options label`
- **Purpose:** Form labels
- **Properties:**
  - font-weight: 600
  - color: text-dark
- **Usage:** `<label>` elements

#### `.size-selector`
- **Purpose:** Size dropdown select element
- **Properties:**
  - padding: 0.85rem 1rem
  - border: 2px solid #e0e0e0
  - border-radius: 10px
  - font-size: 1rem
  - Hover: border-color changes to primary-green
  - Focus: box-shadow with primary-green
- **Usage:** `<select>` for product sizes

### Quantity Selector Classes

#### `.product-quantity-selector`
- **Purpose:** Container for quantity controls
- **Properties:**
  - display: flex
  - flex-direction: column
  - gap: 0.75rem
- **Usage:** Div wrapping quantity buttons and input

#### `.quantity-controls`
- **Purpose:** Container for +/- buttons and input
- **Properties:**
  - display: flex
  - gap: 0
  - align-items: center
  - border: 2px solid #e0e0e0
  - border-radius: 10px
  - width: fit-content
- **Usage:** Div containing qty buttons and input

#### `.qty-btn`
- **Purpose:** Plus and minus buttons
- **Properties:**
  - background: cream
  - border: none
  - width: 44px
  - height: 44px
  - cursor: pointer
  - color: primary-green
  - Hover: background primary-green, color white
- **Variants:**
  - `.minus-qty:first-child` - left border-radius
  - `.plus-qty:last-child` - right border-radius
- **Usage:** `<button>` with plus/minus icons

#### `.qty-input`
- **Purpose:** Quantity number input
- **Properties:**
  - width: 60px
  - height: 44px
  - border: none
  - text-align: center
  - font-weight: 600
  - font-family: Poppins
- **Usage:** `<input type="number">` for quantity

### Action Buttons Classes

#### `.product-actions`
- **Purpose:** Container for Add to Cart and Wishlist buttons
- **Properties:**
  - display: flex
  - gap: 1rem
  - align-items: center
- **Responsive:**
  - 600px: flex-direction: column, width: 100%
- **Usage:** Div containing action buttons

#### `.add-to-cart-btn`
- **Purpose:** Main Add to Cart action button
- **Properties:**
  - background: primary-green
  - color: white
  - padding: 1rem 2rem
  - border: none
  - border-radius: 30px
  - font-weight: 600
  - Hover: background light-green, transform translateY(-3px)
- **Responsive:** 600px - width: 100%
- **Usage:** `<button>` for cart action

#### `.wishlist-btn`
- **Purpose:** Heart icon button for wishlist
- **Properties:**
  - background: transparent
  - border: 2px solid #e0e0e0
  - width: 50px
  - height: 50px
  - border-radius: 10px
  - Hover: border-color #e74c3c, color #e74c3c
  - Active: background rgba(231, 76, 60, 0.1)
- **Responsive:** 600px - width: 100%
- **Usage:** `<button>` for wishlist toggle

#### `.back-to-shop-btn`
- **Purpose:** Secondary button to return to shop
- **Properties:**
  - display: inline-flex
  - background: transparent
  - color: primary-green
  - border: 2px solid primary-green
  - padding: 0.75rem 1.5rem
  - border-radius: 10px
  - Hover: background primary-green, color white, translateX(-5px)
- **Responsive:** 600px - width: 100%, justify-content: center
- **Usage:** `<button>` for navigation back to shop

### Tabs Classes

#### `.product-details-tabs`
- **Purpose:** Container for tab system
- **Properties:**
  - margin: 4rem 0
  - padding: 2rem
  - background: cream
  - border-radius: 15px
- **Usage:** `<section>` containing tabs navigation and content

#### `.tabs-navigation`
- **Purpose:** Container for tab buttons
- **Properties:**
  - display: flex
  - gap: 1rem
  - margin-bottom: 2rem
  - border-bottom: 2px solid #e0e0e0
- **Responsive:** 768px - flex-wrap: wrap
- **Usage:** Div with tab buttons

#### `.tab-btn`
- **Purpose:** Individual tab button
- **Properties:**
  - background: transparent
  - border: none
  - padding: 1rem 1.5rem
  - font-weight: 600
  - color: text-light
  - cursor: pointer
  - position: relative
  - display: flex, align-items: center
  - Hover: color primary-green
- **States:**
  - `.active`: color primary-green, underline indicator
  - `.active::after`: bottom border indicator
- **Responsive:**
  - 768px: padding 0.75rem 1rem, font-size 0.9rem
  - 600px: border-left instead of bottom, flex-start justify
- **Usage:** `<button class="tab-btn">` for each tab

#### `.tab-content`
- **Purpose:** Content section for each tab
- **Properties:**
  - display: none
  - animation: fadeInTab 0.3s ease
- **Active State:** `.tab-content.active` - display: block
- **Animation:** Fade in from 0 opacity, translateY(10px)
- **Usage:** `<div class="tab-content">` with id="#[name]-tab"

##### Tab Content Elements
- `.tab-content h3`: font-size 1.3rem, color primary-green
- `.tab-content p`: color text-light, line-height 1.8
- `.tab-content ul`: list-style none
- `.tab-content li`: padding 0.75rem 0, border-bottom

### Related Products Classes

#### `.related-products`
- **Purpose:** Section container for related products
- **Properties:**
  - margin-top: 4rem
  - padding: 3rem 0
- **Usage:** `<section>` wrapping related products

#### `.related-products .section-header`
- **Purpose:** Header for related products section
- **Properties:**
  - text-align: center
  - margin-bottom: 2.5rem
- **Usage:** Div with h2 and p for section title

#### `.related-products .section-header h2`
- **Purpose:** Section title
- **Properties:**
  - font-size: 2rem
  - color: primary-green
  - margin-bottom: 0.5rem
- **Usage:** `<h2>` for section heading

#### `.related-products .section-header p`
- **Purpose:** Section subtitle
- **Properties:**
  - color: text-light
  - font-size: 1rem
- **Usage:** `<p>` for descriptive text

#### `.related-products-grid`
- **Purpose:** Grid layout for related product cards
- **Properties:**
  - display: grid
  - grid-template-columns: repeat(auto-fit, minmax(220px, 1fr))
  - gap: 1.5rem
- **Responsive:**
  - 768px: minmax(150px, 1fr), gap 1rem
  - 600px: single column
- **Usage:** Container for `.related-product-card` items

#### `.related-product-card`
- **Purpose:** Individual related product card
- **Properties:**
  - background: white
  - border: 1px solid #e0e0e0
  - border-radius: 15px
  - padding: 1.5rem
  - text-align: center
  - display: flex, flex-direction: column
  - Hover: translateY(-10px), box-shadow increase, border-color primary-green
- **Responsive:** 768px - padding 1rem
- **Usage:** Div card for each related product

##### Related Card Child Elements
- `.related-product-card .product-image`: height 150px, background cream, font-size 3rem
- `.related-product-card h4`: font-size 1.1rem, color text-dark
- `.related-product-card .product-price`: font-size 1.3rem, color accent-yellow

---

## Animation Classes

### `@keyframes fadeInTab`
- Fades in tab content
- From: opacity 0, translateY(10px)
- To: opacity 1, translateY(0)
- Duration: 0.3s ease

---

## Responsive Media Queries

### 1024px and below
- `.product-detail-section` gap reduces to 2rem
- `.product-title` reduces to 2rem
- `.product-details-highlight` stacks to single column

### 768px and below
- `.product-detail-section` stacks to single column
- `.product-image-container` position becomes static
- Tab buttons hide icons, show text only
- Related products grid adjusts column size
- `.product-details-tabs` padding reduces to 1.5rem

### 600px and below
- `.product-actions` stacks vertically, full width
- All buttons become full width
- Tab buttons arranged vertically
- `.tab-btn` switches to left border indicator
- Price sections reduce font sizes

---

## Color Usage

| Purpose | Color Variable | Hex Value |
|---------|---|---|
| Primary Text | --primary-green | #4a7c59 |
| Pricing | --accent-yellow | #f4d03f |
| Backgrounds | --cream | #f5f5dc |
| Secondary Text | --text-light | #7f8c8d |
| Primary Text | --text-dark | #2c3e50 |
| Stock Status | N/A | #27ae60 |
| Wishlist Active | N/A | #e74c3c |

---

This reference guide covers all new CSS classes added for the product details redesign. All classes follow the existing design system and color palette.