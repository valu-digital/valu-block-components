# @valu/block-components

[![npm version](https://img.shields.io/npm/v/@valu/block-components.svg)](https://www.npmjs.com/package/@valu/block-components)
[![license](https://img.shields.io/npm/l/@valu/block-components.svg)](./LICENSE)

Valu Digital's React component library for the WordPress block editor.

Components are designed to feel native to the WordPress admin — built on the
WordPress Design System: [`@wordpress/ui`](https://www.npmjs.com/package/@wordpress/ui)
components, styled with its design tokens (`--wpds-*` from
`@wordpress/theme`, so they follow the admin color scheme), and accessible
by default.

## Install

```bash
npm ci
```

### Requirements

- **WordPress 7.0 or newer.** The components use the `@wordpress/*` packages
  that WordPress ships at runtime.
- **A build that externalizes WordPress packages**, such as `@wordpress/scripts`
  or `@wordpress/dependency-extraction-webpack-plugin`. The `@wordpress/*`
  imports are left bare in the published build and must resolve to the `wp.*`
  globals, so every plugin on the page shares the editor's copy.
  `@wordpress/ui` is the exception: WordPress doesn't provide it as a global,
  and the dependency extraction plugin bundles it into your script.
- **`@wordpress/dependency-extraction-webpack-plugin` 6.38 or newer**
  (`@wordpress/scripts` 31.3.0 or newer requires it). Older versions treat
  `@wordpress/ui` as a WordPress script and add `wp-ui` to `index.asset.php`.
  WordPress doesn't register that handle, so your script silently never
  loads, even though the build succeeds. Check with
  `npm ls @wordpress/dependency-extraction-webpack-plugin`, and make sure
  `wp-ui` is not in your built `*.asset.php`.
- **Peer dependencies:** `react ^18.3` and `react-dom ^18.3`.

The `@wordpress/*` packages are intentionally not declared as peer
dependencies: npm would check them against your `node_modules`, while the
version that actually runs is the one WordPress provides. `@wordpress/icons`
and `@wordpress/ui` are regular dependencies because WordPress doesn't provide
them at runtime.

Styles ship inside the JavaScript: there is no CSS file to enqueue. Each
component injects its styles into the document it renders in, including the
block editor iframe. The design tokens have built-in fallbacks, so the
components look right without the `wp-theme` stylesheet; enqueue it if you
want them to follow a customized theme.

The styles are appended to the end of `<head>`. Up to 0.8, Emotion prepended
them, so a consumer rule with the same specificity as a component rule used to
win and now loses. Make such overrides more specific.

Bundling `@wordpress/ui` makes your script larger. In the example plugin the
gzipped bundles grew from 59.8 to 69.7 KB (ContentPicker), 50.1 to 56.1 KB
(DocumentPicker) and 19.9 to 21.9 KB (Matrix).

If you use TypeScript or run unit tests that import this package, install the
`@wordpress/*` packages you use as your own `devDependencies`.

## Quickstart

```tsx
import { ContentPicker } from '@valu/block-components/components/content-picker';

function Edit({ attributes, setAttributes }) {
	return (
		<ContentPicker
			label="Related posts"
			variant="popover"
			kind="post"
			types={['post', 'page']}
			maxItems={5}
			orderable
			value={attributes.related}
			onChange={(items) => setAttributes({ related: items })}
		/>
	);
}
```

## Components

- [`ContentPicker`](src/components/content-picker/readme.md) — search and
  select posts, pages, users, or taxonomy terms with drag-to-reorder,
  thumbnails, status/type badges, and grouped results.
- [`DocumentPicker`](src/components/document-picker/readme.md) — attach
  document attachments (PDF, Word, Excel, PowerPoint by default) via
  REST search-as-you-type combined with the native Media Library modal,
  with optional in-place editable display names per item.
- [`Matrix`](src/components/matrix/readme.md) — abstract row × column grid of
  selectable cells with optional collapsible column groups and a sticky
  master gate column. Cells can be locked with a reason and badge, compared
  against a baseline (inherited / added / removed, with reset), grouped as
  single-select radios, and rows can show save status and be selected for
  bulk actions. For permission matrices, feature-flag grids, notification
  preferences, etc.

## Scripts

```bash
npm run build       # build ESM + CJS + .d.ts via tsup
npm run dev         # watch-mode build
npm run typecheck   # tsc --noEmit
npm run test        # vitest run
npm run lint        # eslint
npm run format      # prettier --write
```

## License

GPL-2.0-or-later — same as WordPress core.
