# Homepage media and review

The photos, Sephora logo, payment icons, FAQ and land acknowledgement were migrated from the public [LazSoc homepage](https://lazsoc.ca/). The imagery is historical. Confirm release permissions, current team, partner roster, club application timing and accepted payment methods before publication. Confirm that the FAQ’s “Internal Events” means the current Events shop. The original social links point to platform homepages, so verified account URLs are still needed.

## Replacing photography

Edit the photo descriptions and collection order in `src/data/homepage.js`. Files under `public/media/home/` use a WebP original and a 600px-wide `-sm.webp` companion. Match the declared widths or update the srcSet values. Preserve the original aspect ratio. Keep faces near the centre for mobile crops.

| Subjects to request from marketing | Target | Current use |
| --- | --- | --- |
| Executive portraits | 1–2 landscape | team |
| Lazaridis Hall | 3–5 | hall, existing roof hero |
| Clubs and associations | 10–15 | fair, marketing, stand, memberships |
| Merchandise | 4–6 | merch |
| Formalwear | 2–3 | rental |
| Events and student life | 15–20 | events, welcome, atrium, balloons, formal |
| Campus footage | 8–12 clips | Deliver a single scroll-ready public/media/laz-tour.mp4 per README |
| Sponsors and clubs | All current logos | Sephora and the existing 23-club directory |

Do not swap the roof photograph without aligning its traced geometry. Club fair photos illustrate the community generally. Club links are drawn from the directory. Store tiles use the same local Shop sections as navigation. Test the live commerce handoff before launch. No checkout or backend configuration lives on this page.
