import { useCallback, useRef, type MutableRefObject } from 'react';
import { registerDocument } from '@wordpress/style-runtime';

/**
 * Callback ref that makes the document a component renders into receive its
 * styles.
 *
 * Component styles are CSS Modules that `@wordpress/build` registers with
 * `@wordpress/style-runtime`, which injects them into every registered
 * document. The page document registers itself. The block editor canvas is an
 * iframe: WordPress 7.1 and later register it from the editor's
 * `StyleProvider`, WordPress 7.0 does not. Registering the owner document
 * here covers both, and the runtime ignores a document registered twice.
 *
 * `@wordpress/build` inlines the runtime into the built file, so this import
 * needs no `wp.*` global at runtime. The registry itself is shared through
 * `globalThis` with `@wordpress/ui` and WordPress.
 *
 * @param forwardTo Ref that should also receive the node.
 */
export const useStyleDocument = <T extends HTMLElement>(forwardTo?: MutableRefObject<T | null>) => {
	const unregister = useRef<(() => void) | null>(null);

	return useCallback(
		(node: T | null) => {
			if (forwardTo) {
				forwardTo.current = node;
			}
			unregister.current?.();
			unregister.current = node ? registerDocument(node.ownerDocument) : null;
		},
		[forwardTo],
	);
};
