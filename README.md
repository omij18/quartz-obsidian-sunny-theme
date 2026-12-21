# Quartz Obsidian — Sunny Editorial

A warm, quiet editorial theme for **Quartz v5**. It is designed for a personal knowledge garden that mixes long-form articles, research notes, and an Obsidian-style second brain.

The package is deliberately non-invasive: it injects CSS through a Quartz transformer plugin and does **not** replace your page layout, sidebars, search, graph, or content pipeline. An optional homepage template is included separately.

## Preview palette

| Token | Colour | Hex |
|---|---|---|
| Sunshine | pale yellow | `#F8E7A1` |
| Sky | soft blue | `#B9DDF0` |
| Powder | mist blue | `#DCECF4` |
| Cream | warm white | `#FFFDF5` |
| Ink | charcoal | `#263238` |

Fonts use Schibsted Grotesk for headings, Source Sans for body text, and IBM Plex Mono for code, with system fallbacks.

## Install into Quartz v5

After you publish this repository to GitHub, from your Quartz site run:

```bash
npx quartz plugin add github:omij18/quartz-obsidian
```

Then add the plugin entry to `quartz.config.yaml` (preserve your existing plugins):

```yaml
plugins:
  # keep your existing plugins here
  - source: github:omij18/quartz-obsidian
    enabled: true
    options:
      mode: both
```

Install plugins from the config and preview:

```bash
npx quartz plugin install --from-config
npx quartz build --serve
```

> The GitHub owner in the command is a placeholder. Replace it with your actual account/repository after publishing.

## Optional editorial homepage

Copy `templates/homepage.md` to `content/index.md`. Edit the hero copy, links, featured article, and topic list. The homepage uses ordinary Quartz Markdown plus a small amount of HTML with theme classes. It does not require editing `quartz.ts`, `quartz.config.yaml` page types, or Quartz core files.

Update the example links to match your actual content slugs. If your site uses a non-root `baseUrl`, prefer relative Quartz wikilinks or your configured link strategy rather than hard-coded root paths.

## Customization

Edit `src/styles/theme.css` and rebuild. The principal CSS variables are declared near the top (`--qo-sunshine`, `--qo-sky`, `--qo-cream`, `--qo-ink`, `--qo-accent`, and typography variables). Keep `dist/` committed because Quartz's Git plugin installer consumes the prebuilt distribution.

For local testing from a Quartz site, the Quartz v5 CLI supports local plugin directories:

```bash
npx quartz plugin add ../quartz-obsidian
```

## Development

Requires Node.js 22+ and npm 10.9.2+.

```bash
npm install
npm run typecheck
npm run build
```

The checked-in `dist/` is the installable runtime output. Rebuild it after changing source files.

## Compatibility

Target: Quartz v5 (`quartzVersion >=5.0.0`). This is not a Quartz v4 theme. The plugin is a CSS-only transformer; it does not claim to supply a custom page-layout component.

## License

MIT. See [LICENSE](./LICENSE).
