# Plain HTML & React Snippet Parity Rule

Whenever adding, editing, or refining ANY component or block in `src/docs/catalog.tsx`:
- NEVER leave abbreviated or placeholder `htmlCode` snippets.
- ALWAYS write the complete, copy-paste-ready Plain HTML equivalent matching every section, control, icon, state, and layout detail of the React preview.
- Whenever a component introduces new interactive behavior in React, add the corresponding zero-dependency handler in `html/metro-vanilla.js`.
- Verify `npm run build:css` preserves standard unprefixed CSS properties (such as `backdrop-filter` and `appearance: none`) after `-webkit-` prefixes.
