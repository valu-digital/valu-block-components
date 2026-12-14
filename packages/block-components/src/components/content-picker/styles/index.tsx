import { styled } from '../../../utils/styled';
import styles from './content-picker.module.css';

export { styles };

export const Root = styled('div', styles.root);

export const SuggestionsShell = styled('div', styles['suggestions-shell'], {
	inline: styles['is-inline'],
});

export const PopoverBody = styled('div', styles['popover-body']);

export const ListboxScroll = styled('div', styles['listbox-scroll']);

export const StickyHeader = styled('div', styles['sticky-header']);

export const Listbox = styled('ul', styles.listbox);

export const GroupHeading = styled('div', styles['group-heading']);

export const PrimaryText = styled('span', styles['primary-text'], {
	muted: styles['is-muted'],
});

/** Title of a selected row: regular weight, wraps instead of truncating. */
export const SelectedTitle = styled(
	'span',
	`${styles['primary-text']} ${styles['selected-title']}`,
	{ muted: styles['is-muted'] },
);

export const Option = styled('li', styles.option, {
	highlighted: styles['is-highlighted'],
});

export const Thumb = styled('div', styles.thumb, {
	hasImage: styles['has-image'],
	avatar: styles['is-avatar'],
	missing: styles['is-missing-thumb'],
});

export const ItemBody = styled('div', styles['item-body']);

export const SecondaryText = styled('span', styles['secondary-text']);

export const TypeHint = styled('span', styles['type-hint']);

export const ActionColumn = styled('div', styles['action-column']);

/** Move up/down stacked in one column, so they take a single button's width. */
export const ReorderStack = styled('span', styles['reorder-stack']);

export const SelectedListEl = styled('ul', styles['selected-list']);

export const SelectedRow = styled('li', styles['selected-row'], {
	dragging: styles['is-dragging'],
	missing: styles['is-missing-row'],
});

export const DragHandleButton = styled('button', styles['drag-handle']);

export const EmptyState = styled('div', styles['empty-state']);

export const LoadingState = styled('div', styles['loading-state']);

export const ErrorState = styled('div', styles['error-state']);

export const MaxedOutBanner = styled('div', styles['maxed-out-banner']);

export const CountPill = styled('span', styles['count-pill']);

export const ChipWrap = styled('div', styles.chip);

export const ChipTitle = styled('span', styles['chip-title']);

export const LoadMoreRow = styled('li', styles['load-more-row']);

export const HeaderRow = styled('div', styles['header-row']);

export const HeaderTitle = styled('h3', styles['header-title']);

export const HelpText = styled('p', styles['help-text']);
