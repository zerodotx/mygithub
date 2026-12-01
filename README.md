# MyGitHub Minimal Tools Framework

Lightweight browser-tools foundation using HTML, CSS and vanilla JavaScript, designed for GitHub Pages.

## v0.1
- Responsive UI, light/dark theme
- Toasts and modal
- File picker and drag/drop demo
- File helpers
- CDN fallback loader with timeout and concurrent-load protection
- Blob download helper
- No build step/backend

## Local testing
Run `python -m http.server 8000` and open http://localhost:8000.

## GitHub Pages
Settings → Pages → Deploy from branch → main → root.

## Security
Libraries are executable third-party code. Pin versions and use trusted sources. CDN fallback improves availability, not trust. File processing can exhaust device memory for large files. This starter is not production hardened; SRI and broader testing should be added.