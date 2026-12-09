# AI Scale Analyser — web application

Companion web application to the MBA thesis *Enterprise AI Adoption Maturity in Manufacturing: A Practical Framework for Scaling AI from Pilot Projects to Business Value* (Taufiq Shaikh, ISM International School of Management, Munich, 2026).

## What is inside

| Path | What it is |
|---|---|
| `index.html` | Landing page: the evidence story (past, present, pilot trap, levers, value, scenarios, playbook) |
| `app.html` | The AI Scale Analyser: company workspace, use-case portfolio, maturity diagnosis, threshold, Monte Carlo investment analysis, plan, gates, report, benchmarks, expert review, import/export |
| `manifest.webmanifest`, `icon-*.png` | Lets users install the app on desktop or phone |
| `sw.js` | Service worker: the app keeps working offline after the first visit |

## Run it on your computer

**First extract the ZIP** (right-click → Extract All). Do not open the files from inside the ZIP preview.

Option A — just open it: double-click `index.html` (or `app.html`). Each page is self-contained, so it works even on its own; only installing and offline mode need a web server.

Option B — local web server (enables install and offline mode):

```
cd ai-scale-analyser
python -m http.server 8000
```

Then open http://localhost:8000 in Chrome or Edge.

## Put it online (free)

- **Netlify Drop:** go to app.netlify.com/drop and drag the `ai-scale-analyser` folder onto the page. You get a public link in seconds.
- **GitHub Pages:** create a repository, upload the contents of this folder, then Settings → Pages → Deploy from branch `main` / root.
- **Vercel or Cloudflare Pages:** import the folder as a static site; no build command, output directory = root.

## Install as an app

Open the hosted link in Chrome or Edge and click the install icon in the address bar (on a phone: *Add to Home Screen*).

## Data and privacy

All cases and expert-review responses are stored in the browser (localStorage) of the device that is used. Nothing is sent to a server. Use **More tools → Import / export** to move a workspace between devices or to archive it with the thesis; expert responses can be copied as CSV.

## Model

Required maturity c̄ = T·√F / A(L, z) − θ with A = exp(a₀ + α ln L + σz); a₀ = −1.105, α = 0.215, σ = 1.176, T = 3.30, θ = 0.30, calibrated to Destatis 2025. Cash flows follow the Monte Carlo model of thesis Chapter 7 (2,000 draws, seed 2026). Use-case defaults, the +25 % fixed cost for safety functions and the √F scaling of investment cost are illustrative assumptions. Results are model-based estimates, not company data and not investment advice.
