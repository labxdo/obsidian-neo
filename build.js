import { copyFileSync, mkdirSync, readFileSync, readdirSync, watch, writeFileSync } from "node:fs";
import { join } from "node:path";

const ROOT = import.meta.dirname;
const SRC = join(ROOT, "src");
const THEME_DIR = process.env.OBSIDIAN_THEME_DIR;

const FILES = [
  "settings.css",
  "foundation/colors.css",
  "foundation/heading-colors.css",
  "foundation/palette.css",
  "editor/inline-title.css",
  "foundation/base.css",
  "app/overlays.css",
  "foundation/cursor.css",
  "app/empty-state.css",
  "app/tabs.css",
  "app/icons.css",
  "app/status-bar.css",
  "app/mobile-toolbar.css",
  "app/scrollbars.css",
  "editor/typography.css",
  "editor/properties.css",
  "editor/heading-indicator.css",
  "editor/active-line.css",
  "editor/tables.css",
  "plugins/dataview.css",
  "editor/tags.css",
  "editor/callouts.css",
  "editor/frontmatter.css",
  "editor/checkboxes.css",
  "plugins/journals.css",
  "plugins/kanban.css",
  "plugins/hover-editor.css",
  "plugins/meta-bind.css",
  "app/canvas.css",
];

function build() {
  const unlisted = readdirSync(SRC, { recursive: true }).filter(
    (path) => path.endsWith(".css") && !FILES.includes(path),
  );
  if (unlisted.length > 0) {
    throw new Error(`Add to FILES in build.js: ${unlisted.join(", ")}`);
  }

  const css = FILES.map((path) => readFileSync(join(SRC, path), "utf8")).join("\n");
  writeFileSync(join(ROOT, "theme.css"), css);

  if (THEME_DIR) {
    mkdirSync(THEME_DIR, { recursive: true });
    copyFileSync(join(ROOT, "manifest.json"), join(THEME_DIR, "manifest.json"));
    writeFileSync(join(THEME_DIR, "theme.css"), css);
  }

  console.log(`${new Date().toLocaleTimeString()} built theme.css${THEME_DIR ? ` → ${THEME_DIR}` : ""}`);
}

build();

if (process.argv.includes("--watch")) {
  let timer;
  watch(SRC, { recursive: true }, () => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      try {
        build();
      } catch (error) {
        console.error(error.message);
      }
    }, 50);
  });
}
