import { useCallback, useId } from 'react';
import { Checkbox, Switch, VisuallyHidden } from '@wordpress/ui';

import {
	CellControlWrap,
	CellInner,
	CellResetButton,
	DiffMarker,
	LeafCell,
	Radio,
	ToneIcon,
	styles,
} from './styles';
import {
	cellKey,
	isOverride,
	noneColumnId,
	resetRowToBaseline,
	selectSingle,
	toPlainText,
} from './utils';
import type {
	CellContext,
	MatrixCellState,
	MatrixChange,
	MatrixColumn,
	MatrixColumnGroup,
	MatrixDiffState,
	MatrixLabels,
	MatrixRow,
	MatrixVariant,
} from './types';

interface MatrixCellProps {
	row: MatrixRow;
	column: MatrixColumn;
	value: ReadonlySet<string>;
	/** Master-gate disabled (native `disabled`, existing behaviour). */
	disabled: boolean;
	variant: MatrixVariant;
	onChange: (next: ReadonlySet<string>, change: MatrixChange) => void;
	renderCell?: (ctx: CellContext) => React.ReactNode;
	/** Owning group (synthetic flat group for `columns`). */
	group?: MatrixColumnGroup;
	/** Merged lock / tone / badge state. */
	state?: MatrixCellState;
	diff?: MatrixDiffState;
	baseline?: ReadonlySet<string>;
	labels?: Required<MatrixLabels>;
	/** Radio `name` for single-select groups. */
	radioName?: string;
	/** First column of a single-select group (draws the accent rule). */
	groupStart?: boolean;
	/** Latest value at event time; the row may be memoized with a stale `value`. */
	getValue?: () => ReadonlySet<string>;
}

const FLAT_GROUP: MatrixColumnGroup = { id: '__flat__', label: '', columns: [] };

const UndoIcon = () => (
	<svg width="12" height="12" viewBox="0 0 24 24" aria-hidden focusable="false">
		<path
			d="M4 12a8 8 0 1 0 2.5-5.8M4 4v5h5"
			fill="none"
			stroke="currentColor"
			strokeWidth="2.5"
			strokeLinecap="round"
			strokeLinejoin="round"
		/>
	</svg>
);

const WarningIcon = () => (
	<svg width="14" height="14" viewBox="0 0 24 24" aria-hidden focusable="false">
		<path d="M12 3l10 18H2z" fill="currentColor" />
		<path
			data-mark
			d="M12 10v5M12 18v.01"
			fill="none"
			stroke="currentColor"
			strokeWidth="2"
			strokeLinecap="round"
		/>
	</svg>
);

export const MatrixCell = ({
	row,
	column,
	value: valueProp,
	disabled,
	variant,
	onChange,
	renderCell,
	group = FLAT_GROUP,
	state,
	diff = 'none',
	baseline,
	labels,
	radioName,
	groupStart,
	getValue,
}: MatrixCellProps) => {
	const descId = useId();
	const single = group.selection === 'single';
	const noneId = single ? noneColumnId(group.id) : undefined;
	const isNone = column.id === noneId;
	const groupColIds = single ? group.columns.map((c) => c.id) : undefined;

	const key = cellKey(row.id, column.id);
	const checked = isNone
		? !groupColIds!.some((id) => valueProp.has(cellKey(row.id, id)))
		: valueProp.has(key);
	const locked = !!state?.disabled;
	const blocked = disabled || locked;

	const toggle = useCallback(
		(nextChecked: boolean) => {
			if (blocked) return;
			const value = getValue?.() ?? valueProp;
			if (single) {
				// Radios only fire on select; ignore deselect requests.
				if (!nextChecked) return;
				const { next, deselected } = selectSingle(
					value,
					row.id,
					groupColIds!,
					isNone ? null : column.id,
				);
				onChange(next, { rowId: row.id, colId: column.id, checked: true, deselected });
				return;
			}
			const next = new Set(value);
			if (nextChecked) next.add(key);
			else next.delete(key);
			onChange(next, { rowId: row.id, colId: column.id, checked: nextChecked });
		},
		[
			blocked,
			column.id,
			getValue,
			groupColIds,
			isNone,
			key,
			onChange,
			row.id,
			single,
			valueProp,
		],
	);

	const reset = useCallback(() => {
		if (!baseline || blocked) return;
		const value = getValue?.() ?? valueProp;
		if (single) {
			const next = resetRowToBaseline(value, baseline, row.id, groupColIds!);
			const deselected = groupColIds!.filter(
				(id) => value.has(cellKey(row.id, id)) && !next.has(cellKey(row.id, id)),
			);
			onChange(next, {
				rowId: row.id,
				colId: column.id,
				checked: next.has(key),
				reset: true,
				deselected,
			});
			return;
		}
		const next = resetRowToBaseline(value, baseline, row.id, [column.id]);
		onChange(next, { rowId: row.id, colId: column.id, checked: next.has(key), reset: true });
	}, [
		baseline,
		blocked,
		column.id,
		getValue,
		groupColIds,
		key,
		onChange,
		row.id,
		single,
		valueProp,
	]);

	const rowText = toPlainText(row.label);
	const colText = toPlainText(column.label);
	const ariaLabel = `${rowText} — ${colText}`;

	const diffText =
		labels && diff !== 'none'
			? diff === 'inherited'
				? labels.diffInherited
				: diff === 'added'
					? labels.diffAdded
					: labels.diffRemoved
			: undefined;
	const description = [state?.reason, diffText].filter(Boolean).join('. ');
	const describedBy = description ? descId : undefined;

	// Locked cells keep focus (aria-disabled) so the reason can be read;
	// master-gated cells keep the native `disabled` they always had.
	// Set aria-disabled only for locks: an explicit `undefined` would wipe the
	// one the control sets itself when it is natively disabled.
	const a11yProps = {
		'aria-label': ariaLabel,
		'aria-describedby': describedBy,
		...(locked ? { 'aria-disabled': true } : {}),
	};

	let control: React.ReactNode;
	if (renderCell) {
		control = renderCell({
			row,
			column,
			checked,
			disabled: blocked,
			toggle,
			selectionKey: key,
			state,
			diff,
			group,
		});
	} else if (single) {
		control = (
			<Radio
				type="radio"
				name={radioName}
				value={column.id}
				checked={checked}
				disabled={disabled}
				onChange={(e) => toggle(e.currentTarget.checked)}
				{...a11yProps}
			/>
		);
	} else if (variant === 'toggle') {
		control = (
			<Switch
				className={styles['cell-switch']}
				checked={checked}
				disabled={disabled}
				onCheckedChange={toggle}
				{...a11yProps}
			/>
		);
	} else {
		control = (
			<Checkbox
				className={styles['cell-checkbox']}
				checked={checked}
				disabled={disabled}
				onCheckedChange={toggle}
				{...a11yProps}
			/>
		);
	}

	const showReset = !!baseline && !!labels && isOverride(diff) && !blocked && !renderCell;
	const tone = state?.tone && state.tone !== 'default' ? state.tone : undefined;

	return (
		<LeafCell
			data-disabled={disabled || undefined}
			data-locked={locked || undefined}
			data-diff={diff !== 'none' ? diff : undefined}
			data-tone={tone}
			data-selection={single ? 'single' : undefined}
			data-group-start={groupStart || undefined}
			title={state?.reason}
		>
			<CellInner>
				<CellControlWrap>{control}</CellControlWrap>
				{diff === 'added' && (
					<DiffMarker $kind="added" aria-hidden>
						+
					</DiffMarker>
				)}
				{diff === 'removed' && (
					<DiffMarker $kind="removed" aria-hidden>
						−
					</DiffMarker>
				)}
				{tone === 'warning' && !state?.badge && (
					<ToneIcon>
						<WarningIcon />
					</ToneIcon>
				)}
				{state?.badge}
				{showReset && (
					<CellResetButton
						type="button"
						aria-label={labels!.resetCell(rowText, colText)}
						title={labels!.resetCell(rowText, colText)}
						onClick={reset}
					>
						<UndoIcon />
					</CellResetButton>
				)}
			</CellInner>
			{description && (
				<VisuallyHidden render={<span />} id={descId}>
					{description}
				</VisuallyHidden>
			)}
		</LeafCell>
	);
};
