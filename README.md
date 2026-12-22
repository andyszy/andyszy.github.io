# andy.bigwhitebox.org

Source for **[andy.bigwhitebox.org](https://andy.bigwhitebox.org)** — Andy Szybalski's personal site.

## How it works

This is a plain static site served directly by GitHub Pages from the `master`
branch (the custom domain lives in `CNAME`). There is **no build step**,
bundler, or package manager — just HTML, CSS, and some JSON/image assets. Edit
the files and push; GitHub Pages redeploys automatically.

- The homepage (`index.html`) is styled with [Tailwind](https://tailwindcss.com/) loaded from a CDN.
- `zoom/` uses a single static Bootstrap 4 stylesheet (`vendor/bootstrap/css/bootstrap.min.css`) for layout.
- Other sections live in their own folders: `portfolio/`, `resume/`, `art/`, `maps/`.
- [Tactile Earth](https://tactile.earth/) is a separate Vercel project (`tactile-earth`) served from `_tactile/`, which Jekyll skips. Deploy gallery changes with `vercel --prod` from that directory. Its rewrites serve [Onion](https://tactile.earth/onion/) and [Cloudburst](https://tactile.earth/cloudburst/) from their independent Vercel deployments. [Raindrop Subway](https://tactile.earth/subway/) is a built copy in `_tactile/subway/`: change it in `cloudburst-map`, run `npm run build:subway` there and replace the folder with `dist-subway/`. Keep trailing slashes so relative assets resolve under each map's path. [Broccoli](https://tactile.earth/broccoli/) is plain ES modules in `_tactile/broccoli/` with no build step (Three.js loads from jsDelivr).
- GitHub Pages uses the Jekyll permalink in `onionmap.html` to serve the redirect at `/onionmap/`, preserving saved map views.

## Local preview

Open `index.html` directly in a browser, or serve the folder statically:

```bash
python3 -m http.server
```

Then visit http://localhost:8000.

## License

Content is © Andy Szybalski. The site was originally bootstrapped from the
MIT-licensed [Start Bootstrap – Scrolling Nav](https://startbootstrap.com/templates/scrolling-nav/)
template; see `LICENSE`.
