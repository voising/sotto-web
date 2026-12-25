# Sotto

[Website](https://voising.github.io/sotto-web/) · [Support](https://voising.github.io/sotto-web/support/) · [Privacy](https://voising.github.io/sotto-web/privacy/)

The public website for Sotto, a free voice recorder and offline transcription app for iPhone and Mac.

Use Node 22 or later. Run `npm ci`, then `npm run dev` and open http://localhost:3000/sotto-web/. Update the App Store link in `src/lib/site.ts` at launch.

GitHub Pages serves `docs` on main. Run `npm run lint` and `npm run build`, sync the exported `out/` to `docs/` and retain `docs/.nojekyll` before committing a release.
