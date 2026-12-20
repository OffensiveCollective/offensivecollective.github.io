# Offensive Collective

A static website for [Offensive Collective](https://github.com/OffensiveCollective). Open `index.html` in a recent browser. No build step or API key is required.

## Review

- Check the menu, search and project links at narrow and wide viewport widths.
- Choose English, Spanish or Brazilian Portuguese. The project guide follows the language selection. The site stores only the language preference in local storage.
- Press `/` or `Ctrl/Cmd + K` for search, then use the arrow keys and Enter. Press Escape to close the search dialog.
- Drag the globe or use the arrow keys with the globe focused. Press Space to pause or resume. It respects reduced motion and stops rendering offscreen.
- The dates and releases are an editorial snapshot from 20 December 2026. Verify them before launch.

## Assets

The shield uses the organization's GitHub avatar. The globe uses a land mask sampled from Natural Earth via the QGIS world map dataset. Its routes are decorative and do not represent operations, traffic or member locations. The Latin subset of Space Grotesk is distributed under the [SIL Open Font License](OFL.txt).

The site does not include a deployment workflow. The organization manages Pages separately.

## Project pages

Serve the site over HTTP so directory URLs resolve. From Projects or Search, open /artex/ and /decepticon/. English is the default. A language selection carries across pages in the same browser.

The two original canvas scenes are illustrations, independent of any live system. On ARTEX, drag to rotate and use Separate layers to toggle the exploded view. On Decepticon, move the pointer or drag the iris and use Focus to adjust the aperture. Both support the arrow keys, Home, Enter and Space, a pause control and reduced motion.

## Editorial sources

- ARTEX — OffensiveCollective/ARTEX at `39420083bd546d35689fb6ef1a0f3561577ac334`. See README_EN.md under Approval Record Details and AI-Driven Vulnerability Deduplication & Unified Reports, and FORK.md for the lineage. The release tag is a separate editorial reference.
- Decepticon — BitterSecurity/Decepticon at `97d9caf508166ade41fe53314c0047daeec2c522`. See README.md under Agents, Inside the interactive CLI, Roadmap and Acknowledgements for original project features, and LICENSE for the upstream license.
- The Decepticon page distinguishes upstream documentation from the independent Offensive Collective repository. Recheck release status before publishing this draft. Neither project page announces a new release.
