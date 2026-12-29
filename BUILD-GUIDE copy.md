# Baby shop: build guide, start to end

Build one phase at a time. Run the checks in AGENTS.md, then stop and wait for my OK.

## Defaults (change if wrong)
- Name: "Little Nest" (placeholder). Tagline: "Soft things for small beginnings."
- India, prices in ₹. Products start in a typed local file. Database and payments come last.

## Site flow
Home → Shop → Category → Product → Cart → Checkout → Order placed → Track order

## Navbar and footer (every page)
- Navbar: logo, Shop, New in, About, search, wishlist, cart with count. Sticky, turns soft frosted on scroll.
- Phone: menu drawer, search and cart stay visible. Show the current page clearly.
- Footer: categories, contact, WhatsApp, delivery, returns, privacy, terms.

## Pages
| Page | URL | Contents | Goes to |
|---|---|---|---|
| Home | `/` | Hero (100svh) with one animated moment, shop by age, categories, best sellers, why trust us, parent quotes (real only), WhatsApp help | Shop, Product |
| Shop | `/shop` | Grid, filters (age, category, price), sort | Product |
| Category | `/shop/[category]` | Short intro, filtered grid | Product |
| Product | `/products/[slug]` | 4+ images with zoom, price, size/age, material, care, stock, delivery, related items | Cart, related |
| Search | `/search` | Instant results, helpful empty state | Product |
| Wishlist | `/wishlist` | Saved items, move to cart | Cart |
| Cart | `/cart` (and drawer) | Quantity, remove with undo, total | Checkout, Shop |
| Checkout | `/checkout` | Short form, delivery, UPI/card/cash on delivery | Order placed |
| Order placed | `/order/[id]` | Summary, next steps | Track, Shop |
| Track | `/track` | Order number and phone | Contact |
| About, Contact | `/about`, `/contact` | Story, map, phone, hours | Shop |
| Policies | `/delivery`, `/returns`, `/privacy`, `/terms` | Plain language (I will confirm the details) | Contact |
| Not found | 404 | Friendly message | Home, Shop |

## Cards
Image 4:5, name (2 lines max), age, price, wishlist, one-line "Add to cart".
Hover: soft lift, tinted shadow, second image. On phones everything works without hover.

## SEO and sharing
- Title and description for every page, clean readable URLs, canonical links.
- Open Graph preview image (1200×630) for home, category and product, made with `next/og`.
- `sitemap.ts`, `robots.ts`, favicon, product structured data.
- Alt text on every meaningful image.

## Images
Use my photos from `public/products/`. Until then use labelled placeholders in the brand hue.
Never copy images from other shops.

## Phases
1. Setup: project, tokens, fonts, config, buttons, inputs, card. Make a `/styleguide` page for my approval.
2. Navbar, footer, home page.
3. Shop, category, product, search.
4. Wishlist, cart, checkout (test mode only), order and tracking pages.
5. About, contact, policies, 404, loading, empty and error states.
6. Animation polish, SEO, speed, accessibility.
7. Real data and payments (suggest Supabase and Razorpay, ask before adding). Verify payments and prices on the server. Keys in `.env.local`.
8. Final full walk-through of the flow on phone and desktop, then deploy.

## Done means
Every link works, every page connects, no console errors, build passes, and speed targets are met.

Also follow `INTERACTIONS.md` for micro-interactions.

## Home page story (in order)
1. Hero: one real product photo moment, tagline, "Shop by age".
2. Age picker: 0-3, 3-6, 6-12, 12-24 months.
3. Best sellers.
4. Gift sets (card stack).
5. Materials and care, with true facts only.
6. Delivery, returns and WhatsApp help.

## Before launch
- Test on a real Android phone and an iPhone, on mobile data.
- Ask one parent to buy something without help. Fix where they hesitate.
- Check prices, stock, policies, contact details and every preview image.
