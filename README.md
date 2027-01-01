# Lazaridis Students’ Society website

This is the working redesign of [lazsoc.ca](https://lazsoc.ca/) for students at Wilfrid Laurier University. Students can explore 23 clubs, find campus resources, discover Waterloo and reach LazSoc’s shopping and event pages.

**Current status** — You can run the website without a paid service, database or API key. Content lives in this repository. The shop links out to the existing site, and the campus film uses a photo until footage is available.

[Run the site](#run-the-site) · [Find a page](#find-a-page) · [Edit content](#edit-content) · [Understand the animations](#understand-the-animations) · [Plan the launch](#plan-the-launch)

For a meeting or executive handover, start with the [team guide](docs/team-brief.md). It includes a five-minute demo, backend options and questions for the Shopify administrator.

## Run the site

Install [Git](https://git-scm.com/downloads) and [Node.js](https://nodejs.org/) 22 or a newer LTS version. Node includes npm, the tool that installs the project’s software. You’ll need GitHub access to this private repository.

### First time

Open a terminal and run these commands one line at a time.

```bash
git clone https://github.com/Mag548/lazsoc-website-local.git
cd lazsoc-website-local
npm ci
npm run dev
```

Already have the project? Open the folder containing `package.json` and skip the first two commands.

Open the **Local** address printed in the terminal, usually [localhost:5173](http://localhost:5173). Keep the terminal open while you work. Save a file to see the change in your browser. Press **Ctrl+C** to stop the server.

### Next time

Run `npm run dev` from the project folder. If a teammate changed `package-lock.json`, run `npm ci` first to install the same package versions.

## Find a page

Add the path to the end of your local address. For example, open [the club directory](http://localhost:5173/get-involved/clubs/) if your server is on port 5173.

| Page | Path | What students find |
| --- | --- | --- |
| Home | `/` | Welcome, team photo, club previews, Life at Laz, store, gallery, partners, FAQ and footer |
| About | `/about/` | The team, The Waterloo Edit and Business Bytes |
| The Waterloo Edit | `/about/waterloo-favs/` | Food picks, places to explore and activities with friends |
| Get Involved | `/get-involved/` | Club directory and hiring information |
| Club Directory | `/get-involved/clubs/` | Moving logo cards, club details and external profiles |
| Shop | `/shop/` | Events, merchandise, memberships and business formal rentals |
| Resources | `/resources/` | Election materials, policies, student resources and refunds |

A link ending in `#` followed by a name jumps to a section. For example, `/resources/#refund-policy` opens the refund section directly.

**Proposed navigation change** — About, Get Involved and Shop may become dropdown menus without separate landing pages. Resources would keep its page and section links. The three landing pages still work today. Before removing them, give every menu item a destination and update old bookmarks, homepage links and footer links. See the [migration plan](docs/team-brief.md#4-proposed-navigation-change).

## Edit content

Start with the table below. Files ending in `.js` often hold lists or settings. Files ending in `.jsx` describe what appears on screen. Files ending in `.css` control appearance and layout.

| What you want to change | Where to look |
| --- | --- |
| Menu names, dropdown items and destination links | [navigation.js](src/data/navigation.js) and [Header.jsx](src/components/Header.jsx) |
| Homepage section order and which page opens | [App.jsx](src/App.jsx) |
| Welcome message and opening photograph | [Hero.jsx](src/components/Hero.jsx) and [laz-hero.jpg](public/media/laz-hero.jpg) |
| FAQ answers, sponsor list, store tiles, club previews and photo descriptions | [homepage.js](src/data/homepage.js) |
| Homepage headings, team viewer, galleries, closing message and footer | [HomeSections.jsx](src/components/HomeSections.jsx) and [its styles](src/components/HomeSections.css) |
| Club names, IDs, logos and profile links | [clubs.js](src/data/clubs.js), [club logos](public/media/clubs/) and [ClubDirectory.jsx](src/components/ClubDirectory.jsx) |
| Food, attractions and Waterloo photos | [waterlooFood.js](src/data/waterlooFood.js), [waterlooAssets.js](src/data/waterlooAssets.js) and [WaterlooEdit.jsx](src/components/WaterlooEdit.jsx) |
| Policy documents, study spots and refund instructions | [resources.js](src/data/resources.js) and [ResourcesPage.jsx](src/components/ResourcesPage.jsx) |
| Shared About, Get Involved and Shop layouts | [CategoryPage.jsx](src/components/CategoryPage.jsx) |
| Colours, fonts and spacing | [styles.css](src/styles.css) and the matching CSS file in [components](src/components/) |
| Photos, video, icons and logos | [public/media](public/media/) and the [marketing checklist](docs/homepage-media.md) |

### Three common updates

- **Update a club link.** Find the club in `clubs.js` and change its URL. Keep its ID stable because the site uses it to find the logo and homepage preview. The homepage count updates automatically when the club list changes.
- **Replace the team portrait.** Update `team-sm.webp`, `team.webp` and `team-large.webp` in [the homepage media folder](public/media/home/). They serve small screens, regular views and high-resolution views. Keep the 3:2 proportions and update the image description and widths in `homepage.js` if needed.
- **Update a policy.** Replace its link in `resources.js`. Check the wording on the Resources page too. Open the link in a signed-out browser to make sure students can read it.

Everything in `public/` is available to visitors. Keep private documents, student lists and secret keys out of that folder and out of browser code.

## Understand the animations

React 19 builds the interface. GSAP controls animation timing. Its ScrollTrigger tool connects animation progress to the visitor’s scroll position. WebGL lets the browser draw curved surfaces and lighting effects using the graphics processor.

| What you see | How it works |
| --- | --- |
| Roof lines appear like brushstrokes | [RoofTrace](src/components/RoofTrace.jsx) gradually reveals lines from [the roof drawing](src/data/roofSketch.js). [roofBrush.js](src/components/roofBrush.js) gives the lines texture. Replacing the hero photo may require realigning the drawing. |
| The welcome sign lights up | [NeonText](src/components/NeonText.jsx) lights the curved [letter shapes](src/components/lazsocTubes.js) in stages. Hovering over a letter replays its flicker. The heading stays bright as it scrolls away. |
| A maple leaf falls and turns | [FallingLeaf](src/components/FallingLeaf.jsx) maps scrolling to a flight path. [leafSurface.js](src/components/leafSurface.js) bends the leaf. Scrolling up reverses the motion. A 4K texture adds detail for the final close-up. |
| Auto-scroll follows the leaf | [LeafPlayback](src/components/LeafPlayback.jsx) scrolls the page at roughly one screen every 1.6 seconds. Visitors can pause, resume, replay or take over manually. |
| The team photo expands | [ScrollExpand](src/components/ScrollExpand.jsx) opens a rounded frame to the page margins. The plus button opens a larger view. The leaf passes behind the portrait. |
| Headings appear and the club count rises | [Reveal](src/components/Reveal.jsx) brings sections into view. The About section counts up to the current number of clubs. |
| Club cards and gallery photos move | Homepage galleries support swiping, dragging and arrow controls. The directory moves rows of logos and tilts cards toward the pointer. Opening a club pauses the rows. |
| Life at Laz moves with the page | [FilmChapter](src/components/FilmChapter.jsx) uses scroll position to move through the film. The section scrolls past naturally. The atrium photo moves instead when the video is missing. |
| Waterloo photos move as you browse | [WaterlooEdit](src/components/WaterlooEdit.jsx) uses GSAP for photo movement and Lenis for desktop scrolling. The homepage uses the browser’s own scrolling. |

The neon sign and portrait expansion adapt React Bits components. The site also provides simpler visuals when WebGL is unavailable. If the leaf or Auto-scroll button is missing, check the device’s **Reduce Motion** setting. [useMotion.js](src/useMotion.js) reads that preference.

### Add the campus film

Use an approved, silent 8–20 second clip. Save it as `public/media/laz-tour.mp4`. Test scrolling both ways on a phone. If the video skips, placing complete video frames closer together can help the browser jump between moments.

<details>
<summary>Optional video conversion command for developers</summary>

With FFmpeg installed, run this from the project folder. Replace `source.mp4` with the input filename.

```bash
ffmpeg -i source.mp4 -an -vf "scale=1280:-2,fps=30" -c:v libx264 -crf 21 -preset medium -pix_fmt yuv420p -g 8 -keyint_min 8 -sc_threshold 0 -movflags +faststart public/media/laz-tour.mp4
```

</details>

## Check changes before sharing

```bash
npm run build
npm run preview
```

Vite creates the publishable website in `dist/`. Open the preview address printed in the terminal. Edit the source files because each build replaces the generated files. [vite.config.js](vite.config.js) creates an entry for each page so direct links work after a refresh.

There are no separate automated test or lint commands in [package.json](package.json). Use this checklist after a change.

- [ ] Check the navigation and dropdowns on a phone and desktop. Try Tab, Enter and Escape.
- [ ] Open each changed page directly, refresh it and check the correct section appears.
- [ ] Scroll both ways. Try the team photo, Auto-scroll, pause and replay. Test reduced motion too.
- [ ] Open a club, swipe the gallery, expand an FAQ and check the refund link.
- [ ] Verify store links without placing a real order.

## Plan the launch

**Shopify.** The homepage sends visitors to the local Shop page, which links to the existing lazsoc.ca shop pages. This project does not yet have its own live product feed, cart or checkout. The payment icons in the footer are informational.

**Before moving lazsoc.ca**, confirm where each shop link will lead after the domain changes. Links pointing back to the same domain could send shoppers to the redesign again. Ask the store owner to verify all four destinations, ticket delivery, membership records, rental rules and refunds. Start with a test purchase in an approved test environment.

**Content editing.** Today, a developer edits files and rebuilds the site. If Marketing needs to publish independently, first check whether LazSoc already has access to a content management system such as Contentful. Try updating one club profile before buying another service. Keep Shopify responsible for sales while the team evaluates its options.

**Approval and publishing.** Confirm photo permissions, branding, sponsor status, hiring dates, policy versions and campus footage. Check performance, contrast and mobile Safari. Agree on who manages hosting, the domain and emergency rollbacks. A GitHub push saves code. Verify the actual deployment separately.

## More project notes

- [Team meeting guide](docs/team-brief.md) — demo script, technology choices, Shopify and responsibilities.
- [Marketing checklist](docs/homepage-media.md) — image sizes, replacements and approvals.
- [Media credits](public/media/ASSET_INSTRUCTIONS.txt) — leaf texture attribution and licence.
- [Cleanup audit](docs/cleanup-audit.md) — historical findings recorded before the cleanup.
- [Original creative plan](docs/creative-plan.md) and [development prompts](docs/CODEX_PROMPTS.md) — early design direction. Some implementation details have changed since then.
