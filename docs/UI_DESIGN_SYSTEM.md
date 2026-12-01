# UI design system

The Phase 1 welcome page uses responsive Tailwind 4 utilities, Inter Variable with system fallback, a shadcn-compatible button, and Lucide icons. Recharts is available for future reporting pages.

The FleetOps public site uses a light color scheme, a sticky header, a native modal navigation drawer, native FAQ disclosures, and responsive CSS dashboard previews. Smooth anchor scrolling respects reduced-motion settings.

| Token | Value |
| --- | --- |
| Primary | #0F172A |
| Accent | #2563EB |
| Success | #10B981 |
| Warning | #F59E0B |
| Danger | #EF4444 |
| Background | #F8FAFC |
| Light surface | #FFFFFF |
| Light border | #DBE4EF |

Use semantic CSS variables and the class-based dark mode. The welcome page uses the system preference initially and stores a manual selection locally. Provide keyboard focus, meaningful labels, and text cues alongside status colors. Forms and data tables should provide loading, empty, success, and error states. Use locale-aware dates and numbers, keep currency as NPR, and show business time in Asia/Kathmandu.
