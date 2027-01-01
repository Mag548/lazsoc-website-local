# LazSoc | Repository cleanup audit

Baseline 0d0842d, before adding the two meeting documents. No files removed.

## What I checked

Git listed 141 tracked files, including 37 under src and 94 under public. I checked the root directories, compared the source tree with Vite’s in-memory production module list, reviewed imports, package usage, page routes and dynamic asset naming, and compared tracked file hashes. No byte-identical tracked duplicates surfaced. This is a static review. It cannot establish whether an external site links directly to a public file.

## First cleanup pass

| Candidate | Evidence and recommended action |
|---|---|
| `src/components/MapleLeaf.jsx` | The only source file absent from Vite’s production modules. README also identifies it as unused. Remove the old vector component and its README reference. The current animation lives in FallingLeaf and leafSurface. |
| `motion` in package.json | Installed directly, no source import found and no motion package module in the production output. Remove using `npm uninstall motion` and review both manifest and lockfile. This reduces install overhead. It will not improve frame rate since the package already stays out of the bundle. |
| `src/styles.css` | Old rules for `.intro`, `.intro__*`, `.community`, `.community__*`, `.pillar*`, `.finale*`, `.resource-links` and `.resource-note` have no matching current section markup. Remove only those selectors, including their responsive versions. Split grouped rules first. Keep `.hero__intro`, `.film`, `.section-kicker`, `.text-link` and current home styles. Use a CSS-aware editor because many rules share one line. |
| `src/components/HomeSections.jsx` | The portrait dialog’s data-lenis-prevent attribute is redundant on the native-scroll homepage. Keep the same attribute in the shared Header because Waterloo still uses Lenis. |
| `public/favicon.svg` | HTML uses favicon.png for both icons. No current app reference to the SVG found. Check if it is the design master or externally linked before archiving it. Tiny saving. |

## Update or relocate

- The README describes an older one-page prototype and homepage Lenis setup. Update the page map, native scrolling, current leaf and film behavior. Keep setup and encoding guidance.
- `public/media/ASSET_INSTRUCTIONS.txt` says both binary assets were unavailable. The hero photo is present and the film is still missing. Move internal instructions into docs if desired, but retain the CC BY attribution and license link for the leaf texture in a publicly accessible credits location.
- `docs/creative-plan.md` and `docs/CODEX_PROMPTS.md` are project guidance referenced by AGENTS.md. Archive only after updating those instructions.
- The About, Get Involved and Shop templates remain active. Removing them now would break header, homepage, footer and hash links. See section 4 of the meeting guide.

## What looks redundant but is useful

- `dist/` is about 18 MB of generated output and `node_modules/` about 73 MB of installed packages. Both are local and rebuildable. Removing them frees roughly 91 MB locally and does not shrink the tracked repository. Keep them during development or regenerate with `npm ci` followed by `npm run build`. Keep the lockfile and Git history.
- `public/media/waterloo/` accounts for about 12 MB of the 18 MB public directory. The 800, 1600 and 3840 pixel files are responsive choices. Home photos likewise use small and large variants. The browser can choose one appropriate size. Review compression before cutting coverage.
- Club logos use IDs, study photos use normalized names, payment icons use keys and home photos use generated paths. Searching for each literal filename would falsely classify assets as unused.
- Keep both leaf textures, the team portrait variants, hero fallback, film poster, WebGL fallbacks, Lenis and the Vite category-pages plugin. They serve different screen sizes, devices, routes or failure cases.

## Verification before merging cleanup

Make cleanup a separate change from navigation. Run a clean install and production build. Preview Home, About, Waterloo, Get Involved, Clubs, Shop and Resources with a hard refresh on each. Compare mobile and desktop screenshots, open the portrait, test the refund link, dropdowns, keyboard navigation, motion preferences, auto-scroll and the leaf close-up. Check for unexpected missing assets. The missing campus film is already known. No lint or automated test script is defined in package.json.
