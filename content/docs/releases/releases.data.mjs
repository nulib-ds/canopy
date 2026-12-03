const releases = [
  {
    "version": "2.0.3",
    "date": "2026-12-02",
    "summary": "IIIF drawn with Clover 4.12.7, and a Viewer given a path on the site draws it.",
    "highlights": [
      "Clover 4.12.7: places named in About and shown on a map over the image, and the panel’s lists and an image’s annotations one Tab stop each, gone through by the arrow keys.",
      "A Viewer, Image or Scroll given a path on the site (/api/facet/…) draws it; such a path, a Slider’s too, takes the site’s base path.",
      "A Viewer with map.enabled keeps its Map section.",
      "On a touch screen, one finger scrolls the page past a viewer and two move the image.",
      "A Manifest that is part of a Collection names it in About, as Part of, without the panel’s Collection section, as in 1.x."
    ]
  },
  {
    "version": "2.0.2",
    "date": "2026-11-18",
    "summary": "Refinements to the look: the hero, sliders, header, work page, spacing and default colors.",
    "highlights": [
      "The hero moves only when a visitor moves it; its dots are translucent where 3:1 allows.",
      "Prose takes its column’s whole width, numbered lists number again, and slider cards show no stray bullets.",
      "Sliders show their cards’ edges and shadows, their arrows sit a step in, and a facet’s value links to its works.",
      "The header’s search is a button that opens into its field, the navigation at the header’s end.",
      "Wider columns (75rem and 90rem) and more room between sections; the hero lines up with them.",
      "A work page’s viewer widens across the page at a toggle, its metadata in up to three columns under it.",
      "Gold on sand is the default theme; a 1.x site that names no colors hears how to keep indigo.",
      "No brush stroke: <Swoosh> keeps working and draws nothing."
    ]
  },
  {
    "version": "2.0.1",
    "date": "2026-11-17",
    "summary": "Canopy 2: published as @nulib/canopy, drawn with Clover 4, with a new look and rebuilt search.",
    "highlights": [
      "Published as @nulib/canopy; @canopy-iiif/app passes through to it, so 1.x sites upgrade without edits.",
      "IIIF drawn with Clover 4; a work page loads about half the JavaScript it did.",
      "A new look: Google Sans Flex and Source Serif 4, a new header and footer, restyled components and a Style guide.",
      "Search on FlexSearch 0.8: accents fold, and the header's suggestions rank by relevance and load when first used.",
      "The canopy command (canopy build, canopy dev), with esbuild, Tailwind and tsx included.",
      "Held to WCAG 2.2 AA; ACCESSIBILITY.md lists the fixes and the two failures still open.",
      "Upgrading: https://nulib-ds.github.io/canopy/docs/developers/upgrading.html"
    ]
  },
  {
    "version": "1.14.1",
    "date": "2026-10-07",
    "summary": "Refine Northwestern template header.",
    "highlights": []
  },
  {
    "version": "1.14.0",
    "date": "2026-10-07",
    "summary": "Update Northwestern theme; component theming.",
    "highlights": []
  },
  {
    "version": "1.13.1",
    "date": "2026-09-10",
    "summary": "Address clover / canopy esbuild friction.",
    "highlights": []
  },
  {
    "version": "1.13.0",
    "date": "2026-09-09",
    "summary": "Introduce WebMCP underlay.",
    "highlights": []
  },
  {
    "version": "1.12.7",
    "date": "2026-07-20",
    "summary": "Update dates in footer.",
    "highlights": []
  },
  {
    "version": "1.12.6",
    "date": "2026-07-20",
    "summary": "Update organizational information.",
    "highlights": []
  },
  {
    "version": "1.12.5",
    "date": "2026-07-20",
    "summary": "Verify the release pipeline pushes correctly to the migrated nulib-ds template repositories.",
    "highlights": []
  },
  {
    "version": "1.12.4",
    "date": "2026-07-20",
    "summary": "Migrate repository and template ownership from canopy-iiif to nulib-ds.",
    "highlights": []
  },
  {
    "version": "1.12.3",
    "date": "2026-07-20",
    "summary": "Improve navigation locale detection.",
    "highlights": []
  },
  {
    "version": "1.12.2",
    "date": "2026-05-31",
    "summary": "Update Index component to reflect counts.",
    "highlights": []
  },
  {
    "version": "1.12.1",
    "date": "2026-05-21",
    "summary": "Address path issue from search autocomplete listings.",
    "highlights": []
  },
  {
    "version": "1.12.0",
    "date": "2026-05-06",
    "summary": "Resolve mixed extension ending on search route.",
    "highlights": []
  },
  {
    "version": "1.11.2",
    "date": "2026-05-06",
    "summary": "Update Clover to account for Swiper removal and use of Embla.",
    "highlights": []
  },
  {
    "version": "1.11.1",
    "date": "2026-04-29",
    "summary": "Update Clover dependency to slimmer version.",
    "highlights": []
  },
  {
    "version": "1.11.0",
    "date": "2026-04-23",
    "summary": "Allow build load of collection and manifests from file.",
    "highlights": []
  },
  {
    "version": "1.10.10",
    "date": "2026-04-21",
    "summary": "Add missing React hooks to esbuild shims.",
    "highlights": []
  },
  {
    "version": "1.10.9",
    "date": "2026-04-20",
    "summary": "Add node and npm requirements.",
    "highlights": []
  },
  {
    "version": "1.10.8",
    "date": "2026-04-17",
    "summary": "Define map cluster defaults; handle 2.0 collection paging.",
    "highlights": []
  },
  {
    "version": "1.10.7",
    "date": "2026-04-08",
    "summary": "Safe exit build processes in production.",
    "highlights": []
  },
  {
    "version": "1.10.6",
    "date": "2026-04-08",
    "summary": "Address build timeout issues.",
    "highlights": []
  },
  {
    "version": "1.10.5",
    "date": "2026-03-27",
    "summary": "Add key and legend to Timeline.",
    "highlights": []
  },
  {
    "version": "1.10.4",
    "date": "2026-03-26",
    "summary": "Update popupSize window option on Gallery.",
    "highlights": []
  },
  {
    "version": "1.10.3",
    "date": "2026-03-25",
    "summary": "Update CI workflow.",
    "highlights": []
  },
  {
    "version": "1.10.2",
    "date": "2026-03-25",
    "summary": "Refine timeline; add align and scale props.",
    "highlights": []
  },
  {
    "version": "1.10.1",
    "date": "2026-03-17",
    "summary": "Refine gallery item and image story initializer.",
    "highlights": []
  },
  {
    "version": "1.10.0",
    "date": "2026-03-17",
    "summary": "Introduce custom layouts.",
    "highlights": [
      "Export sub and content navigation.",
      "Retain content navigation stickiness.",
      "Document custom layouts."
    ]
  },
  {
    "version": "1.9.21",
    "date": "2026-03-16",
    "summary": "Resolve deep merge issue on Viewer crossOrigin undefined.",
    "highlights": []
  },
  {
    "version": "1.9.20",
    "date": "2026-03-12",
    "summary": "Refine gallery docs; ImageStory initializer.",
    "highlights": []
  },
  {
    "version": "1.9.19",
    "date": "2026-03-11",
    "summary": "Update i18n language; refine <code> css.",
    "highlights": []
  },
  {
    "version": "1.9.18",
    "date": "2026-03-11",
    "summary": "Define locale routes more clearly.",
    "highlights": []
  },
  {
    "version": "1.9.17",
    "date": "2026-03-10",
    "summary": "Enable header toggle in i18n template.",
    "highlights": []
  },
  {
    "version": "1.9.16",
    "date": "2026-03-10",
    "summary": "Hotfix useLocale import issues.",
    "highlights": []
  },
  {
    "version": "1.9.15",
    "date": "2026-03-10",
    "summary": "Update locale mapping.",
    "highlights": []
  },
  {
    "version": "1.9.14",
    "date": "2026-03-10",
    "summary": "Remove legacy callout component.",
    "highlights": []
  },
  {
    "version": "1.9.13",
    "date": "2026-03-10",
    "summary": "Update i18n template collection.",
    "highlights": []
  },
  {
    "version": "1.9.12",
    "date": "2026-03-10",
    "summary": "Remove org deploy workflow from templates.",
    "highlights": []
  },
  {
    "version": "1.9.11",
    "date": "2026-03-10",
    "summary": "Update homepage content for i18n template.",
    "highlights": []
  },
  {
    "version": "1.9.10",
    "date": "2026-03-10",
    "summary": "Introduce i18n template.",
    "highlights": []
  },
  {
    "version": "1.9.9",
    "date": "2026-03-09",
    "summary": "Map site title to modal headers.",
    "highlights": []
  },
  {
    "version": "1.9.8",
    "date": "2026-03-09",
    "summary": "Define and document UI terms for locale.yml.",
    "highlights": []
  },
  {
    "version": "1.9.7",
    "date": "2026-03-04",
    "summary": "Disable credit slide on ImageStory component.",
    "highlights": []
  },
  {
    "version": "1.9.6",
    "date": "2026-03-04",
    "summary": "Introduce AGENTS.md to template repo.",
    "highlights": []
  },
  {
    "version": "1.9.5",
    "date": "2026-03-03",
    "summary": "Refine gallery API.",
    "highlights": []
  },
  {
    "version": "1.9.4",
    "date": "2026-03-03",
    "summary": "Allow site.baseUrl override in GitHub pages.",
    "highlights": []
  },
  {
    "version": "1.9.3",
    "date": "2026-03-02",
    "summary": "Style refinements.",
    "highlights": []
  },
  {
    "version": "1.9.2",
    "date": "2026-03-02",
    "summary": "Add variables for border radii and shadows.",
    "highlights": []
  },
  {
    "version": "1.9.1",
    "date": "2026-03-01",
    "summary": "Update template navigation.",
    "highlights": []
  },
  {
    "version": "1.9.0",
    "date": "2026-02-27",
    "summary": "Add baseline internationalization support.",
    "highlights": [
      "Add ability to define locales by language code.",
      "Organize locales content by subdirectories.",
      "Customize locale UI and navigation.",
      "Toggle defined locales."
    ]
  },
  {
    "version": "1.8.15",
    "date": "2026-02-26",
    "summary": "Refine gallery layout and styling.",
    "highlights": []
  },
  {
    "version": "1.8.14",
    "date": "2026-02-25",
    "summary": "Refine typography and lighten weights.",
    "highlights": []
  },
  {
    "version": "1.8.13",
    "date": "2026-02-25",
    "summary": "Update Map component documentation.",
    "highlights": []
  },
  {
    "version": "1.8.12",
    "date": "2026-02-23",
    "summary": "Remove map example from template.",
    "highlights": []
  },
  {
    "version": "1.8.11",
    "date": "2026-02-23",
    "summary": "Add small type to Map points.",
    "highlights": []
  },
  {
    "version": "1.8.10",
    "date": "2026-02-23",
    "summary": "Add key and georeferencing features to Map.",
    "highlights": []
  },
  {
    "version": "1.8.9",
    "date": "2026-02-20",
    "summary": "Refine gallery, add item navigation on popup.",
    "highlights": []
  },
  {
    "version": "1.8.8",
    "date": "2026-02-16",
    "summary": "Remove windows-only tailwind fallback.",
    "highlights": []
  },
  {
    "version": "1.8.7",
    "date": "2026-02-16",
    "summary": "Update tailwind node entry.",
    "highlights": []
  },
  {
    "version": "1.8.6",
    "date": "2026-02-16",
    "summary": "Add tailwind debugging.",
    "highlights": []
  },
  {
    "version": "1.8.5",
    "date": "2026-02-16",
    "summary": "Update path to file in Tailwind config.",
    "highlights": []
  },
  {
    "version": "1.8.4",
    "date": "2026-02-16",
    "summary": "Troubleshoot tailwind config.",
    "highlights": []
  },
  {
    "version": "1.8.3",
    "date": "2026-02-16",
    "summary": "Write local Tailwind config.",
    "highlights": []
  },
  {
    "version": "1.8.2",
    "date": "2026-02-16",
    "summary": "Troubleshoot Windows tailwind run.",
    "highlights": []
  },
  {
    "version": "1.8.1",
    "date": "2026-02-16",
    "summary": "Revise Windows troubleshooting patch.",
    "highlights": []
  },
  {
    "version": "1.8.0",
    "date": "2026-02-16",
    "summary": "Troubleshoot Windows Tailwind CLI bug",
    "highlights": [
      "Sources Tailwind CLI from module.",
      "Retains fallback cmd for regression."
    ]
  },
  {
    "version": "1.7.0",
    "date": "2026-02-13",
    "summary": "Introduce Gallery component.",
    "highlights": [
      "Adds Gallery component to links related items.",
      "Gallery item popups render MDX content.",
      "Gallery items reference manifests."
    ]
  },
  {
    "version": "1.6.22",
    "date": "2026-02-09",
    "summary": "Address theme and custom component bugs.",
    "highlights": []
  },
  {
    "version": "1.6.21",
    "date": "2026-02-06",
    "summary": "Normalize number defined height on ImageStory to CSS attribute string.",
    "highlights": []
  },
  {
    "version": "1.6.20",
    "date": "2026-02-06",
    "summary": "Integrate ImageStory into distributed package.",
    "highlights": []
  },
  {
    "version": "1.6.19",
    "date": "2026-02-06",
    "summary": "Introduce ImageStory component using Storiiies.",
    "highlights": []
  },
  {
    "version": "1.6.18",
    "date": "2026-02-05",
    "summary": "Introduce metadata Index component.",
    "highlights": []
  },
  {
    "version": "1.6.17",
    "date": "2026-02-04",
    "summary": "Exclude 404 from search index.",
    "highlights": []
  },
  {
    "version": "1.6.16",
    "date": "2026-02-04",
    "summary": "Hotfix: Address bug in Scroll component to render referenced annotations.",
    "highlights": []
  },
  {
    "version": "1.6.15",
    "date": "2026-02-03",
    "summary": "Hotfix: Address bug in Scroll component runtime compiler.",
    "highlights": []
  },
  {
    "version": "1.6.14",
    "date": "2026-02-03",
    "summary": "Update Scroll to support referenced annotation pages.",
    "highlights": []
  },
  {
    "version": "1.6.13",
    "date": "2026-02-02",
    "summary": "Add org release workflow.",
    "highlights": []
  },
  {
    "version": "1.6.12",
    "date": "2026-02-02",
    "summary": "Add support for referenced IIIF annotation pages.",
    "highlights": []
  },
  {
    "version": "1.6.11",
    "date": "2026-01-30",
    "summary": "Add primary navigation to works routes.",
    "highlights": []
  },
  {
    "version": "1.6.10",
    "date": "2026-01-30",
    "summary": "Add transparency to browser selection selector.",
    "highlights": []
  },
  {
    "version": "1.6.9",
    "date": "2026-01-30",
    "summary": "Simplify Clover theming for dark-mode compatibility.",
    "highlights": []
  },
  {
    "version": "1.6.8",
    "date": "2026-01-30",
    "summary": "Adjust z-index of map.",
    "highlights": []
  },
  {
    "version": "1.6.7",
    "date": "2026-01-27",
    "summary": "Update release workflow.",
    "highlights": []
  },
  {
    "version": "1.6.6",
    "date": "2026-01-27",
    "summary": "Patch copy button and address CSS-in-js syntax.",
    "highlights": []
  },
  {
    "version": "1.6.5",
    "date": "2026-01-27",
    "summary": "Refine collection language.",
    "highlights": []
  },
  {
    "version": "1.6.4",
    "date": "2026-01-26",
    "summary": "Simplify navigation.",
    "highlights": []
  },
  {
    "version": "1.6.3",
    "date": "2026-01-26",
    "summary": "Add 404 page route.",
    "highlights": []
  },
  {
    "version": "1.6.2",
    "date": "2026-01-26",
    "summary": "Fix title distillation on works and search screens.",
    "highlights": []
  },
  {
    "version": "1.6.1",
    "date": "2026-01-26",
    "summary": "Remove post-fetch cache rebuild.",
    "highlights": []
  },
  {
    "version": "1.6.0",
    "date": "2026-01-25",
    "summary": "Support direct IIIF Manifest aggregation.",
    "highlights": [
      "Add manifest property to configuration.",
      "Index manifests as results."
    ]
  },
  {
    "version": "1.5.17",
    "date": "2026-01-25",
    "summary": "Add search page title and description.",
    "highlights": []
  },
  {
    "version": "1.5.16",
    "date": "2026-01-25",
    "summary": "Add title property for global site name.",
    "highlights": []
  },
  {
    "version": "1.5.15",
    "date": "2026-01-25",
    "summary": "Refine content navigation UX.",
    "highlights": []
  },
  {
    "version": "1.5.14",
    "date": "2026-01-23",
    "summary": "Adjust Map marker math.",
    "highlights": []
  },
  {
    "version": "1.5.13",
    "date": "2026-01-23",
    "summary": "Simplify manifest referencing in Map and Timeline.",
    "highlights": []
  },
  {
    "version": "1.5.12",
    "date": "2026-01-23",
    "summary": "Style refinements.",
    "highlights": []
  },
  {
    "version": "1.5.11",
    "date": "2026-01-23",
    "summary": "Refine color contrast.",
    "highlights": []
  },
  {
    "version": "1.5.10",
    "date": "2026-01-23",
    "summary": "Normalize responsive navigation trees.",
    "highlights": []
  },
  {
    "version": "1.5.9",
    "date": "2026-01-21",
    "summary": "Improve accessibility with additional ARIA labels, screen reader announcements, and form label fixes.",
    "highlights": []
  },
  {
    "version": "1.5.8",
    "date": "2026-01-15",
    "summary": "Refine responsive menu and modal styling.",
    "highlights": []
  },
  {
    "version": "1.5.7",
    "date": "2026-01-14",
    "summary": "Define absolute canonical URLs for template.",
    "highlights": []
  },
  {
    "version": "1.5.6",
    "date": "2026-01-14",
    "summary": "Add canonical URLs to head.",
    "highlights": []
  },
  {
    "version": "1.5.5",
    "date": "2026-01-14",
    "summary": "Respect level0 IIIF images.",
    "highlights": []
  },
  {
    "version": "1.5.4",
    "date": "2026-01-13",
    "summary": "Revise release workflow.",
    "highlights": []
  },
  {
    "version": "1.5.3",
    "date": "2026-01-13",
    "summary": "Update release workflow.",
    "highlights": []
  },
  {
    "version": "1.5.2",
    "date": "2026-01-13",
    "summary": "Add styled blockquote.",
    "highlights": []
  },
  {
    "version": "1.5.1",
    "date": "2026-01-12",
    "summary": "Update Clover components to filter annotations.",
    "highlights": []
  },
  {
    "version": "1.5.0",
    "date": "2026-01-09",
    "summary": "Make build time more efficient.",
    "highlights": [
      "Set default build concurrency to 1",
      "Allow disabling of build concurrency",
      "Add phased telemetry for build times"
    ]
  },
  {
    "version": "1.4.17",
    "date": "2026-01-09",
    "summary": "Reset base collection.",
    "highlights": []
  },
  {
    "version": "1.4.16",
    "date": "2026-01-09",
    "summary": "Add fallback for thumbnails.",
    "highlights": []
  },
  {
    "version": "1.4.15",
    "date": "2026-01-08",
    "summary": "Refine button contrast accessibility.",
    "highlights": []
  },
  {
    "version": "1.4.14",
    "date": "2026-01-08",
    "summary": "Add canonical link in head.",
    "highlights": []
  },
  {
    "version": "1.4.13",
    "date": "2026-01-07",
    "summary": "Refine accessibility of theme colors.",
    "highlights": []
  },
  {
    "version": "1.4.12",
    "date": "2026-01-07",
    "summary": "Add ID to works and fix Bibliography misnomer.",
    "highlights": []
  },
  {
    "version": "1.4.11",
    "date": "2026-01-07",
    "summary": "Expose common base path helper.",
    "highlights": []
  },
  {
    "version": "1.4.10",
    "date": "2026-01-07",
    "summary": "Add StoryMapJS component example.",
    "highlights": []
  },
  {
    "version": "1.4.9",
    "date": "2026-01-07",
    "summary": "Address bad link in get started guide.",
    "highlights": []
  },
  {
    "version": "1.4.8",
    "date": "2026-01-07",
    "summary": "Introduce comprehenshive Bibliography component.",
    "highlights": []
  },
  {
    "version": "1.4.7",
    "date": "2026-01-06",
    "summary": "Add theme preview to docs.",
    "highlights": []
  },
  {
    "version": "1.4.6",
    "date": "2026-01-06",
    "summary": "Minor style updates and extend examples.",
    "highlights": []
  },
  {
    "version": "1.4.5",
    "date": "2026-01-06",
    "summary": "Hotfix: Remove unauthenticated tile layer from docs example.",
    "highlights": []
  },
  {
    "version": "1.4.4",
    "date": "2026-01-06",
    "summary": "Add component examples to template example page.",
    "highlights": []
  },
  {
    "version": "1.4.3",
    "date": "2026-01-05",
    "summary": "Address clean-up bug in MapPoint content.",
    "highlights": []
  },
  {
    "version": "1.4.2",
    "date": "2026-01-05",
    "summary": "Add referenced manifests cards to MapPoints.",
    "highlights": []
  },
  {
    "version": "1.4.1",
    "date": "2026-01-05",
    "summary": "Refine styling of Map markers.",
    "highlights": []
  },
  {
    "version": "1.4.0",
    "date": "2026-01-05",
    "summary": "Introduce Map component.",
    "highlights": [
      "Adds Map component using Leaflet",
      "Allow for navPlace features for IIIF resources",
      "Introduce MapPoint sub-component for defining manual points"
    ]
  },
  {
    "version": "1.3.6",
    "date": "2026-01-03",
    "summary": "Add .nojekyll marker and discontinue .xml aliasing.",
    "highlights": []
  },
  {
    "version": "1.3.5",
    "date": "2026-01-02",
    "summary": "Update Clover viewer to address multiple instances bug.",
    "highlights": []
  },
  {
    "version": "1.3.4",
    "date": "2026-01-02",
    "summary": "Apply responsive fixes to work layouts.",
    "highlights": []
  },
  {
    "version": "1.3.3",
    "date": "2025-12-30",
    "summary": "Regenerate clean lock files for templates.",
    "highlights": []
  },
  {
    "version": "1.3.2",
    "date": "2025-12-30",
    "summary": "Refine sitemaps to stem from index.",
    "highlights": []
  },
  {
    "version": "1.3.1",
    "date": "2025-12-23",
    "summary": "Normalize breadcrumb styling.",
    "highlights": []
  },
  {
    "version": "1.3.0",
    "date": "2025-12-23",
    "summary": "Resolve build issues with IIIF Presentation 2.x material.",
    "highlights": [
      "Resolves Presentation 2.x collections",
      "Normalizes and upgrades manifests to 3.0 `.cache`"
    ]
  },
  {
    "version": "1.2.9",
    "date": "2025-12-23",
    "summary": "Increase contrast of 50-level color steps",
    "highlights": []
  },
  {
    "version": "1.2.8",
    "date": "2025-12-23",
    "summary": "Style horizontal rules.",
    "highlights": []
  },
  {
    "version": "1.2.7",
    "date": "2025-12-23",
    "summary": "Update Viewer component docs.",
    "highlights": []
  },
  {
    "version": "1.2.6",
    "date": "2025-12-22",
    "summary": "Add search routes for defined metadata facets.",
    "highlights": []
  },
  {
    "version": "1.2.5",
    "date": "2025-12-22",
    "summary": "Adjust accent color step brightness and saturation.",
    "highlights": []
  },
  {
    "version": "1.2.4",
    "date": "2025-12-22",
    "summary": "Add GoogleAnalytics component and document SEO.",
    "highlights": []
  },
  {
    "version": "1.2.3",
    "date": "2025-12-22",
    "summary": "Add template workflow robots.txt rewrite.",
    "highlights": []
  },
  {
    "version": "1.2.2",
    "date": "2025-12-22",
    "summary": "Introduce sitemap.xml generation.",
    "highlights": []
  },
  {
    "version": "1.2.1",
    "date": "2025-12-22",
    "summary": "Add Clover to template update workflow.",
    "highlights": []
  },
  {
    "version": "1.2.0",
    "date": "2025-12-22",
    "summary": "Define custom components API.",
    "highlights": [
      "Add entry point at /app/components/mdx.tsx",
      "Define static and runtime workflows",
      "Document in developers section"
    ]
  },
  {
    "version": "1.1.1",
    "date": "2025-12-21",
    "summary": "Addresses bug in explicit References id assignment.",
    "highlights": []
  },
  {
    "version": "1.1.0",
    "date": "2025-12-21",
    "summary": "Make Clover IIIF shims more efficient through chunking.",
    "highlights": [
      "Updates Clover dependency to v3.1.1",
      "Adds chunking logic to slider, viewer, image, and scroll",
      "Reduces overall payload for components"
    ]
  },
  {
    "version": "1.0.3",
    "date": "2025-12-19",
    "summary": "Refine background color of show/hide content navigation button.",
    "highlights": []
  },
  {
    "version": "1.0.2",
    "date": "2025-12-19",
    "summary": "Refine range header styles on timeline component.",
    "highlights": []
  },
  {
    "version": "1.0.1",
    "date": "2025-12-19",
    "summary": "Workflow test run.",
    "highlights": []
  },
  {
    "version": "1.0.0",
    "date": "2025-12-19",
    "summary": "Initial public release of refactored Canopy.",
    "highlights": [
      "Creates @canopy-iiif/app release workflow",
      "IIIF ingestion for works/collections",
      "MDX authoring with SSR-safe components",
      "Allows multiple collections",
      "Removes Next.js dependencies",
      "Adds template generation"
    ]
  }
];
export default releases;
