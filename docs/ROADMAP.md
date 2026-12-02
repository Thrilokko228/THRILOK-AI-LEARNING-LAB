# Development roadmap

## Implemented and connected
- [x] React + Vite application with six learning paths and all 53 curriculum topics
- [x] Topic-specific lesson workspaces and browser-based interactive playgrounds
- [x] Topic-specific definitions, purpose, steps, formulas, symbol notes and numerical examples
- [x] Shared numerical walkthrough on all 53 Mathematics tabs, including equation, symbols, substitution example and verified Python cross-check
- [x] One Python demonstration with expected output for every curriculum topic
- [x] Automated execution and exact expected-output checks for all 53 in-app Python demonstrations
- [x] Standalone Python examples syntax validation and standard-library execution in CI
- [x] Three-question scored assessments for every topic, including explanations and retry
- [x] Interactive, keyboard-operable process diagrams for the shared lesson framework
- [x] Local-browser progress tracking and curriculum completion percentage
- [x] Keyboard focus visibility, skip navigation and reduced-motion styling
- [x] Playwright browser checks: all 53 topics on desktop Chromium, representative mobile Chromium, Firefox and WebKit smoke coverage
- [x] Axe WCAG 2.1 A/AA scans of the home and a lesson page with no serious or critical violations
- [x] JavaScript tests, Python verification and Vite production build in GitHub Actions

## Remaining release-quality work
- [ ] Expand all topics into full beginner-friendly mathematical derivations with intermediate calculations and assumptions
- [ ] Add assistive-technology testing with screen readers and keyboard-only workflows
- [ ] Add visual regression snapshots and broaden real-device coverage beyond Chromium mobile
- [ ] Complete manual keyboard-only and screen-reader testing
- [ ] Review every topic-specific playground for scientific fidelity, edge cases and limitations
- [ ] Add a hosted production deployment and verify its public URL

The checked items are implemented in the repository and covered by the current automated workflow where applicable. A successful build is not a substitute for manual browser, accessibility or scientific-content review. The project is not described as fully release-ready until the remaining release-quality work is completed and verified.
