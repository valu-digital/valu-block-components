import clsx from 'clsx';

import { styled } from '../../../utils/styled';
import { styles as pickerStyles } from '../../content-picker/styles';
import styles from './document-picker.module.css';

export { styles, pickerStyles };

// Reuse the generic primitives from content-picker so visual language stays
// in sync. Anything specific to the document picker is defined below.
export {
	ActionColumn,
	ChipTitle,
	ChipWrap,
	CountPill,
	DragHandleButton,
	EmptyState,
	ErrorState,
	HeaderRow,
	HeaderTitle,
	HelpText,
	ItemBody,
	Listbox,
	ListboxScroll,
	LoadMoreRow,
	LoadingState,
	MaxedOutBanner,
	PrimaryText,
	Root,
	SecondaryText,
	SelectedListEl,
	SelectedTitle,
	StickyHeader,
	SuggestionsShell,
} from '../../content-picker/styles';

/** The content-picker row, plus the container the responsive layout queries. */
export const SelectedRow = styled(
	'li',
	clsx(pickerStyles['selected-row'], styles['row-container']),
	{ dragging: pickerStyles['is-dragging'], missing: pickerStyles['is-missing-row'] },
);

/** The content-picker option, plus the same container as selected rows. */
export const Option = styled('li', clsx(pickerStyles.option, styles['row-container']), {
	highlighted: pickerStyles['is-highlighted'],
});

/** Body of a selected row: stacks when narrow, lays out inline when wide. */
export const DocRowBody = styled('div', styles['doc-row-body']);

/** Filename: under the title when narrow, next to it when wide. */
export const FilenameText = styled('span', styles['filename-text']);

/** Inline size and date: hidden when narrow, right-aligned when wide. */
export const DocMetaInline = styled('div', styles['doc-meta-inline']);

/** Move up/down, hidden in narrow rows where the drag handle is enough. */
export const ReorderButtons = styled('span', styles['reorder-buttons']);

/** Label-edit body: the display-name field with the filename underneath. */
export const LabelEditBody = styled('div', styles['label-edit-body']);

export const ActionsRow = styled('div', styles['actions-row']);

export const FileMeta = styled('span', styles['file-meta']);

export type ExtensionTone = 'neutral' | 'error' | 'info' | 'success' | 'warning';

export const ExtensionPill = ({
	tone = 'neutral',
	className,
	...props
}: React.ComponentPropsWithoutRef<'span'> & { tone?: ExtensionTone }) => (
	<span
		{...props}
		className={clsx(styles['extension-pill'], styles[`is-tone-${tone}`], className)}
	/>
);
