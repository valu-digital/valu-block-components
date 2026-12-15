import { forwardRef, type ComponentPropsWithoutRef, type CSSProperties } from 'react';
import clsx from 'clsx';

import { styled } from '../../../utils/styled';
import styles from './matrix.module.css';

export { styles };

/** Inline custom properties, skipping the ones left undefined. */
const vars = (style: CSSProperties | undefined, values: Record<string, string | undefined>) => {
	const defined = Object.fromEntries(
		Object.entries(values).filter(([, value]) => value !== undefined),
	);
	return { ...defined, ...style } as CSSProperties;
};

export const Root = styled('div', styles.root);

/** Scroll viewport: owns sticky positioning's containing block. */
export const Viewport = forwardRef<
	HTMLDivElement,
	ComponentPropsWithoutRef<'div'> & { $maxHeight: string }
>(({ $maxHeight, className, style, ...props }, ref) => (
	<div
		{...props}
		ref={ref}
		className={clsx(styles.viewport, className)}
		style={vars(style, { '--valu-mx-max-height': $maxHeight })}
	/>
));
Viewport.displayName = 'Viewport';

export const Table = styled('table', styles.table);

interface HeaderCellProps extends ComponentPropsWithoutRef<'th'> {
	$sticky?: boolean;
	$leftSticky?: boolean;
	$leftOffset?: string;
	$top?: string;
	$align?: 'left' | 'center';
}

export const HeaderCell = forwardRef<HTMLTableCellElement, HeaderCellProps>(
	({ $sticky, $leftSticky, $leftOffset, $top, $align, className, style, ...props }, ref) => (
		<th
			{...props}
			ref={ref}
			className={clsx(
				styles['header-cell'],
				$align === 'center' && styles['is-center'],
				$sticky && styles['is-sticky-top'],
				$leftSticky && styles['is-sticky-corner'],
				className,
			)}
			style={vars(style, {
				'--valu-mx-top': $sticky ? $top : undefined,
				'--valu-mx-left': $leftSticky ? $leftOffset : undefined,
			})}
		/>
	),
);
HeaderCell.displayName = 'HeaderCell';

export const GroupHeaderButton = styled('button', styles['group-header-button']);

export const Caret = styled('span', styles.caret, {
	$open: styles['is-open'],
});

/** A body cell that can stick to the left edge at an offset. */
const leftStickyCell = <T extends 'th' | 'td'>(tag: T, className: string | undefined) => {
	const Cell = forwardRef<
		HTMLTableCellElement,
		ComponentPropsWithoutRef<T> & { $leftSticky: boolean; $leftOffset?: string }
	>(({ $leftSticky, $leftOffset, className: extraClassName, style, ...props }, ref) => {
		const Tag = tag as 'td';
		return (
			<Tag
				{...(props as ComponentPropsWithoutRef<'td'>)}
				ref={ref}
				className={clsx(className, $leftSticky && styles['is-sticky-left'], extraClassName)}
				style={vars(style as CSSProperties | undefined, {
					'--valu-mx-left': $leftSticky ? $leftOffset : undefined,
				})}
			/>
		);
	});
	Cell.displayName = `leftStickyCell.${tag}`;
	return Cell;
};

export const RowHeaderCell = leftStickyCell('th', styles['row-header-cell']);

export const RowHeaderInner = styled('div', styles['row-header-inner']);

export const RowHeaderText = styled('div', styles['row-header-text']);

export const RowLabel = styled('div', styles['row-label']);

export const RowSublabel = styled('div', styles['row-sublabel']);

export const RowMeta = styled('div', styles['row-meta']);

export const MasterCell = leftStickyCell('td', styles['master-cell']);

/** Leaf cell; its states key off data attributes (see the stylesheet). */
export const LeafCell = styled('td', styles['leaf-cell']);

export const SummaryCell = styled('td', styles['summary-cell']);

/** Trailing cell that absorbs leftover horizontal space. */
export const FillerCell = styled('td', styles['filler-cell']);

/** Header equivalent of `FillerCell`, sticky with the rest of the header. */
export const FillerHeaderCell = styled('th', styles['filler-header-cell'], {
	$sticky: styles['is-sticky-top'],
});

export const CellControlWrap = styled('div', styles['cell-control-wrap']);

/** Small pill for tiers and similar labels. */
export const Badge = styled('span', styles.badge);

/** Wraps header text + badge so the badge sits next to the label. */
export const HeaderLabelWrap = styled('span', styles['header-label-wrap'], {
	$muted: styles['is-muted'],
});

export const HeaderStack = styled('span', styles['header-stack']);

/** Lays out control + diff marker + badge + reset inside a leaf cell. */
export const CellInner = styled('div', styles['cell-inner']);

export const DiffMarker = ({
	$kind,
	className,
	...props
}: ComponentPropsWithoutRef<'span'> & { $kind: 'added' | 'removed' }) => (
	<span
		{...props}
		className={clsx(
			styles['diff-marker'],
			$kind === 'added' ? styles['is-added'] : styles['is-removed'],
			className,
		)}
	/>
);

export const ToneIcon = styled('span', styles['tone-icon']);

/** Per-cell reset button, visible on cell hover / focus. */
export const CellResetButton = styled('button', styles['cell-reset-button']);

/** Native radio drawn to match the checkbox. */
export const Radio = styled('input', styles.radio);

export const SelectCell = leftStickyCell('td', styles['select-cell']);

/** Row-level status line under the row label; colored by `data-status`. */
export const RowStatusLine = styled('div', styles['row-status-line']);

export const LinkButton = styled('button', styles['link-button']);

export const RetryButton = styled('button', clsx(styles['link-button'], styles['retry-button']));
