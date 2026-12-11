# Environment variables

| Variable | Where used | Default | Notes |
|---|---|---|---|
| `MITHILANGAN_API_URL` | server only | `http://localhost:4000` | Base URL of the backend, no trailing slash. Never exposed to the browser. |
| `NEXT_PUBLIC_SITE_URL` | metadata, sitemap, robots | `http://localhost:3000` | Public URL of this site. |
| `NEXT_PUBLIC_MAP_STYLE_URL` | map (browser) | OpenFreeMap positron | Any MapLibre style JSON URL. Contains no secret. |
| `NEXT_PUBLIC_CONTRIBUTE_URL` | contribute buttons | empty (button hidden) | Public link for contributions. Leave empty until a real channel exists. |

No secrets are required by the frontend. Never put API keys or service-role keys in `NEXT_PUBLIC_*` variables.
