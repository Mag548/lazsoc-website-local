# LazSoc website | Team meeting guide

Working copy · Mag548/lazsoc-website-local · main at 0d0842d

## 1. What I would say in the meeting

> I’ve built the public-facing experience and migrated a substantial part of our existing content. We have an interactive homepage, a directory of 23 clubs, a Waterloo guide and a central Resources page. Students can browse them without logging in. The team can now judge the experience on a phone before we spend money on infrastructure.
>
> My next priority is making each menu choice take students straight to what they need. I’d keep Resources as one searchable-by-browser page with direct links to its sections. I’d make About, Get Involved and Shop open menus and retire their intermediate pages once every destination works.
>
> I’d keep Shopify responsible for sales. Before we buy another service, I want to establish what we already pay for, who can access it, and who will update this site after our term. I’d like us to approve a small pilot using one product and one editable club profile.

These are proposed talking points. Only the navigation direction was specified in advance. The technology recommendation is open for team discussion.

### A five-minute demo

1. **First minute — identity.** Refresh Home, watch the roof draw, then move across individual letters. Show the team portrait expanding. Explain why the opening scroll was shortened.
2. **Second minute — finding a club.** Open the directory from the preview. Pause the rows, inspect a club and show the external destination. A profile link and a paid membership are separate actions.
3. **Third minute — student support.** Jump straight to Refund Policy from the footer. Show how the address includes the section, so a club can share the exact link.
4. **Fourth minute — shopping.** Click Merchandise and stop on the local Shop page. Explain where the current site takes over. Avoid placing a real order during the demo.
5. **Final minute — motion and maintenance.** Show auto-scroll, pause it manually and explain how reduced motion works. Ask Marketing who should be able to replace a photo or correct a link without asking a developer.

## 2. Where everything lives

The repository is the editable source. A build produces a static site in `dist/`. GitHub tracks revisions. A push alone does not demonstrate that the public domain is serving them. Use `npm ci` for a fresh install, `npm run dev` for editing, then `npm run build` and `npm run preview` to check the release locally.

| Where | What it controls |
|---|---|
| `index.html`, `src/main.jsx` | Browser entry, fonts, icons, React 19 startup and global styles |
| `src/App.jsx` | Reads the URL, chooses the page and orders the homepage sections. The header and leaf sit outside the scrolling content. |
| `src/data/navigation.js` | Menu labels, source URLs, section IDs and helpers that construct links. A shared change can affect several pages. |
| `vite.config.js` | Emits HTML entry points for direct visits and refreshes on a static host. Keep this list aligned with the router. |
| `src/components/Header.jsx` and `Header.css` | Fixed navigation, brand, dropdowns, mobile menu and current-site link |
| `CategoryPage.jsx` | Shared category template, hash navigation and special handling for Resources and Waterloo |
| `HomeSections.jsx` and `HomeSections.css` | Team viewer, introduction, club previews, store, photo gallery, partners, questions, closing statement and homepage footer |
| `src/data/homepage.js` | Image descriptions and variants, preview selection, store metadata, FAQ, payment icons and sponsors. Some headings and editorial text still live in JSX. |
| `src/data/clubs.js`, `public/media/clubs/` | Names, IDs, external destinations and logo files. Check ID spelling and file extension when adding clubs. |
| `WaterlooEdit.jsx`, `waterlooFood.js`, `waterlooAssets.js` | Food guide, city and activity listings, map links and image choices |
| `ResourcesPage.jsx`, `src/data/resources.js` | Resource cards, document destinations, study locations and refund guidance. Check JSX as well as data when editing policy copy. |
| `src/styles.css`, component CSS | Site-wide design variables, responsive rules, hero, film, leaf, playback and section-specific layouts |
| `public/media/home/`, `docs/homepage-media.md` | Optimized public assets and the marketing replacement checklist. Never put private documents or secrets in public files. |

Component filenames above are relative to `src/components/`. Data filenames are relative to `src/data/`.

## 3. How the motion works

React assembles the page and manages choices such as the selected club. CSS handles layout, hover and transitions. GSAP sequences changes over time. Its ScrollTrigger plugin maps position on the page to animation progress. WebGL draws the surface of the leaf and the illuminated lettering. These effects run on the visitor’s device and do not require a paid backend.

| Feature | How it works and what to preserve |
|---|---|
| Roof painting | `Hero.jsx` aligns the photograph and SVG to the same dimensions. `roofSketch.js` stores traced paths. `roofBrush.js` gives them bristles. `RoofTrace.jsx` groups the ribs, diagonals and rays and uses timed GSAP clipping to uncover them. A different roof photo would require realignment. |
| Welcome and neon | The heading rises on load. `lazsocTubes.js` defines the six curved letter shapes. `NeonText.jsx` uses WebGL to light the tubes in stages. Pointer proximity replays ignition on the nearest letter. SVG provides a fallback. Scrolling gently scales the photo and leaves the heading bright. |
| Falling leaf | `FallingLeaf.jsx` converts page progress into position, roll, bank and tilt. `leafSurface.js` bends a textured mesh. A subtle breeze continues at rest. The normal image works as a fallback. A higher-resolution texture loads ahead of the final zoom, which starts at 86% progress. Scrolling backward reverses the path. Changing page length changes where each turn occurs. |
| Auto-scroll | `LeafPlayback.jsx` advances the actual page using elapsed time on GSAP’s ticker, roughly one screen every 1.6 seconds. Pause, resume, replay and manual interruption all use that same scroll position. Native scrolling handles the homepage. Lenis still smooths eligible desktop visits to the Waterloo guide. |
| Executive portrait | The adapted React Bits `ScrollExpand.jsx` opens a rounded frame from 42% width and 58% height as the image scales from 1.35 to 1. It finishes at the page margins. The group sits above the leaf. The plus button opens a separate high-resolution dialog. |
| Section entrances | `Reveal.jsx` fades and raises content once when it enters view. About counts up to the actual length of the club list. The closing statement uses sticky positioning, keeping the text visible during the zoom. |
| Clubs and gallery | Homepage rails use native horizontal scroll, CSS snapping, mouse dragging, arrows and keyboard controls. The directory uses three moving rows driven by requestAnimationFrame, cursor tilt and hover zoom. Selecting a card pauses movement and opens its dialog. |
| Life at Laz | `FilmChapter.jsx` maps progress between entering and leaving the viewport to video time. There is no extended pin. The campus video is missing, so the moving atrium image is what students see today. Deliver a seek-friendly `public/media/laz-tour.mp4` and test forward and reverse seeking on phones. |
| Store, FAQ and Waterloo | Store images scale on hover. FAQ buttons change React state and CSS expands the answers. The page recalculates scroll distances after resizing. Waterloo uses GSAP for staggered reveals, hero movement and a responsive moving photo strip. |
| Accessibility | `useMotion.js` observes the system motion preference. The homepage skips the falling leaf and auto-scroll controls in reduced motion. The portrait opens fully and the directory can be paused. Recheck focus, touch and motion preferences after any redesign. |

**Performance explanation.** The homepage used to intercept desktop wheel input. We moved it back to native scrolling and cached page dimensions during playback. The earlier browser test showed less movement after wheel input stopped. That measures input response, not a guaranteed frame rate on every device.

## 4. Proposed navigation change

**Keep Home and Resources as pages.** Make the three other parent labels accessible dropdown buttons. On mobile, taps expand the list. On desktop, support click, Enter, Space, Escape and visible focus. Keep the Resources label linked to its page and give its submenu a separate toggle.

| Current destination | Proposed next step |
|---|---|
| `/about/#team` and `/about/#business-bytes` | Give Team and Business Bytes dedicated destinations or verified external links. Keep `/about/waterloo-favs/` as it is. |
| `/get-involved/clubs/` and `/get-involved/#hiring` | Keep the directory. Give Hiring and FAQ a permanent destination with an owner for updates. |
| `/shop/#events`, `#merchandise`, `#club-memberships`, `#business-formal` | Route each choice to a verified collection, product or program page. Preserve the policy link near ticket purchases. |
| `/resources/` | Retain `#election`, `#policies`, `#student` and `#refund-policy`. One page makes it easy to compare documents and share a specific section. |

**Migration order matters.** First list every old URL and assign a replacement. Update navigation data, header, homepage tiles, FAQ, footer, closing Get Involved link and category cross-links. Change App and the Vite build together. Keep the shared category code until its remaining uses are separated. An unknown path can currently show Home, so test the expected heading as well as the HTTP response.

Keep compatibility pages at old parent URLs long enough to resolve existing bookmarks. A server does not receive the part after `#`. A small client-side mapping can read the fragment and call `location.replace` with the approved destination. Test copied links, refresh, Back and mobile menus on the actual host before retiring pages.

## 5. What backend should we choose?

**My recommendation is to confirm existing access first, keep Shopify for commerce and pilot content editing before adding a database.** The biggest immediate handoff issue is who maintains information when executives change. A database alone does not give Marketing an editing interface.

| Option | Best fit | Trade-off |
|---|---|---|
| Current static site plus Git | A developer can publish occasional changes | Smallest change. Edits require review and a rebuild. |
| Existing Contentful space, if accessible | Marketing manages clubs, bios, photos, posts and FAQs | The live site served assets from Contentful’s CDN. That does not prove we own the space or have editor seats. Check access, models, limits, billing and exports first. |
| Shopify metaobjects | The same small editorial team already works in Shopify | Try a structured club profile and check whether permissions allow editing without broad store access. Consider how much non-store content should depend on Shopify. |
| Sanity or another managed CMS | Existing tools fail the editing pilot | Flexible structured content and previews. Requires a new setup, training and a plan for editor access. |
| Supabase with Postgres | A confirmed need for private records, authenticated dashboards or cross-club reporting | Relational queries fit memberships and attendance. Budget for access policies, migrations, backups, privacy review and a usable admin interface. |

**My decision rule.** If Marketing can publish a profile, replace an image, preview the result and undo an error with existing tools, reuse them. If only developers edit once per term, keep Git for now. If we need a secure roster after a purchase, document the permissions and retention requirements before choosing a database. Avoid duplicating student information Shopify or an existing ticketing tool already manages.

**Proposed editorial workflow.** Model a club with a stable ID, name, logo, URL, publication state and sort order. Have the CMS supply the same shape as the existing club data. Validate records during a preview build, let a second editor approve them, then trigger a production rebuild. Retain the last successful deployment if content retrieval fails. Keep urgent availability and prices live in Shopify. A host such as Cloudflare Pages or Vercel could serve the Vite output if current hosting cannot. Compare organizational terms, team seats, media traffic, build quotas, data location and annual cost before proposing a purchase.

## 6. Shopify integration plan

**What works today.** Store tiles go to local Shop anchors. The category template then links to the current lazsoc.ca shop paths. Resource files also use Shopify’s CDN. The payment icons are images. The new frontend has no verified product feed, cart or checkout integration. We need to inspect the existing store settings and apps with the store owner.

**The most important launch risk is the domain.** For example, the new site links to `https://lazsoc.ca/shop/events`. Once the redesign takes over lazsoc.ca, that address can point back to the redesign instead of the old store. The same review applies to team, hiring and blog links. Confirm the store’s independent address and test the final redirect chain before changing DNS.

### Two ways to connect

1. **Preferred first release — hosted store links.** Have the Shopify administrator supply the canonical product or collection URLs and confirm the Online Store is available. If needed, configure a store subdomain such as `shop.lazsoc.ca` with the domain owner. This is a proposal, not a verified address. Map the four menu items and homepage tiles to those destinations in one place. Shopify retains checkout and existing apps where supported. The trade-off is a visible change of storefront.
2. **Later option — custom storefront.** If students need to browse and keep a cart inside the redesigned site, enable the appropriate storefront access and publish a test product to that sales channel. Use Shopify’s Storefront GraphQL API to query collections, variants, currency, price and availability. Use `cartCreate`, `cartLinesAdd`, `cartLinesUpdate` and `cartLinesRemove` for the cart. Handle sold-out items, user errors and expired carts. Request the current `checkoutUrl` when the buyer is ready and redirect to Shopify-hosted checkout. Budget for ongoing API version upgrades and app compatibility testing.

Only intentionally public Storefront credentials belong in browser code. Vite exposes client-side `VITE_` values. Keep Admin API tokens, private Storefront tokens and webhook secrets on a server. Never collect card details in the React site.

### What to verify for each category

- **Events.** Capacity, duplicate purchases, attendee details, ticket delivery, check-in and refund cutoff. Confirm which app sends tickets.
- **Memberships.** Correct club and academic term, student eligibility, duplicate handling, roster access and what happens after a refund.
- **Merchandise.** Variant selection, sizes, stock, price, discounts, tax, pickup or shipping and confirmation emails.
- **Formal rentals.** Determine whether the program is informational, a reservation or a paid rental. Verify dates, availability, deposits, pickup and returns before treating it as a standard product.

Start with one merchandise item in an approved test environment. Test mobile and desktop, out-of-stock behavior, cancellation, confirmation, refund and return to the site. Include club and finance owners in a separate pilot for any special app. If custom fulfillment is needed, use a server endpoint to verify Shopify webhook signatures, ignore duplicate deliveries and handle refunds. A browser success screen is insufficient evidence of payment.

[Shopify Storefront API](https://shopify.dev/docs/api/storefront/latest) · [Shopify cart guide](https://shopify.dev/docs/storefronts/headless/building-with-the-storefront-api/cart/manage) · [Webhook guidance](https://shopify.dev/docs/apps/build/webhooks) · [Vite environment variables](https://vite.dev/guide/env-and-mode)

## 7. Decisions to leave the meeting with

| Ask | Suggested owner | Evidence needed |
|---|---|---|
| Who controls the domain, hosting, repository, CMS and Shopify? | Technology and outgoing executives | Organization-owned logins, two administrators, recovery process and renewal list |
| Which pages can become menus? | Communications and Technology | Approved URL map including external destinations and old bookmarks |
| Who publishes content and approves it? | Marketing and club leads | One completed profile update without developer help |
| Which Shopify apps are essential? | Finance, events and club leads | A test order, refund and confirmed fulfillment workflow |
| What private information must we retain? | Executive and privacy leads | Purpose, permitted viewers, retention period and deletion process |
| What is still needed for launch? | Marketing and Technology | Current team photo approval, campus footage, sponsor confirmation, verified policies, hiring dates and social accounts |

**Suggested close.** “I’m asking for access, owners and permission to run the two pilots. Once we know what we already own and what breaks in testing, I can bring back a costed recommendation.”

Before launch, test on real phones, confirm keyboard operation, check older policy PDFs with their owners, verify analytics and privacy requirements, and agree on a rollback plan. A successful local build does not verify a live order or a domain change.
