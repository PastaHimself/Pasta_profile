# Pasta’s portfolio

A static field guide to my Minecraft Bedrock add-ons, scripts, and visual packs. No build step or external runtime dependencies.

## Preview

Run `python3 -m http.server 8000` from the repository root and open http://localhost:8000. Links and assets use relative paths so the same files work under the GitHub Pages project subdirectory.

## Update

- Edit the featured work, archive, links and visible Discord handle in `index.html`. Copying the handle is an optional enhancement; it can also be selected manually.
- The hero defaults to the sunset capture. Its scene choices are in `field-guide.js`; keep the first image, caption and alt text in sync with the HTML fallback.
- The video field note uses `video1.mp4` at the repository root. Replace the file and keep its caption, description and duration in `index.html` in sync. Playback uses native controls and does not require JavaScript.
- Layout, type and color live in `styles.css` (a dark, low-light theme: deep spruce base with the work glowing out of it). The project listings and primary links remain usable without JavaScript.
- The typeface is Archivo, a variable font self-hosted in `assets/fonts/` (SIL Open Font License), so the site keeps no external runtime dependencies. Headlines use its expanded width axis; delete the `@font-face` blocks and the `--sans` stack falls back to system fonts.

## Project photography

The optimized WebP files in `assets/field-guide/` come from the public galleries for [Pasta Shader](https://www.curseforge.com/minecraft-bedrock/texture-packs/pasta-shader/gallery), [Some.sunny.day](https://www.curseforge.com/minecraft-bedrock/addons/some-sunny-day/gallery) and [EasyChestShop](https://www.curseforge.com/minecraft-bedrock/scripts/easychestshop/gallery). Sunset, daylight and underwater are alternate shader views, not a vanilla/on-off comparison.

The existing design skills are in `.agents/skills/`; their sources are recorded in `skills-lock.json`.
