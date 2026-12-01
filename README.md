# MyGitHub Minimal Tools Framework

Lightweight browser-tools foundation using GitHub Pages, HTML, CSS and vanilla JavaScript.

## Architecture
- Static website; no backend or database by default.
- Shared UI and helper functions in `assets/js/`.
- Simple registry in `assets/js/tool-registry.js` for catalog cards.
- Client-side processing whenever practical.
- CDN libraries configured in `libraries/library-config.js`.

## Add a tool to the catalog
Edit `assets/js/tool-registry.js` and register a descriptor:
```js
MiniTools.tools.register({
  id: "my-tool",
  title: "My tool",
  description: "What the tool does.",
  icon: "◇",
  href: "#my-tool-demo",
  label: "Open tool →"
});
```
Then add the tool's markup and processing code. Keep tool processing isolated in its own file when it becomes substantial. The registry only handles catalog metadata and links; it is not a router or processing engine.

## Local testing
Run `python -m http.server 8000` and open http://localhost:8000.

## GitHub Pages
Settings → Pages → Deploy from branch → main → root.

## Security and privacy
- Prefer local file processing and never upload user files unless a tool explicitly requires it and clearly discloses that behavior.
- Libraries are executable third-party code. Pin versions and use trusted sources.
- CDN fallback improves availability, not trust.
- File processing can exhaust device memory for large files.
