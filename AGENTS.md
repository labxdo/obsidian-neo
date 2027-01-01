# Neo

An Obsidian theme, published in the community directory.

- Edit `src/`, never `theme.css`: it is generated. Run `npm run build` and commit it with the source, the release workflow fails if they differ.
- A new source file must be added to `FILES` in `build.js`. The order is the cascade: some later files override variables set in earlier ones, so check for that before moving one.
- For a refactor that should not change the theme, `git diff theme.css` after a build shows exactly what users would get.
- Options in `src/settings.css` are read by the Style Settings plugin. Their `id` and `value` are class names used across `src/` and saved in users' settings, so renaming one resets it for them.
- Prefer overriding Obsidian's own CSS variables to adding selectors, they survive app updates better.
- Check visual changes in both light and dark, and the Midnight dark variant when colors change.
- Look at the result in the running app, computed styles alone miss hover states and pseudo-elements. `obsidian dev:screenshot path=<file>` captures the window (take it twice, the first can be a stale frame), `obsidian dev:debug on` then `obsidian dev:cdp method=Input.dispatchMouseEvent` hovers an element, and `obsidian eval` reads the DOM.
- When a style stops applying after an Obsidian update, compare it with the app's own rule: `obsidian dev:css selector=<css>`. Obsidian often raises specificity or renames a variable.
- Keep the credit comments that link to other themes.
