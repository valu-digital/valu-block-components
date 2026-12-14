import { forwardRef, type KeyboardEvent } from 'react';
import { Button } from '@wordpress/components';
import { Icon, Input, InputLayout, VisuallyHidden } from '@wordpress/ui';
import { search, closeSmall } from '@wordpress/icons';
import { __ } from '@wordpress/i18n';

import { HelpText, pickerStyles as styles } from './styles';
import { aria } from './utils';
import type { DocumentPickerLabels } from './types';

export interface SearchComboboxProps {
	rootId: string;
	value: string;
	onChange: (value: string) => void;
	onFocus?: () => void;
	onBlur?: () => void;
	onKeyDown: (event: KeyboardEvent) => void;
	placeholder?: string;
	label: string;
	hideLabelFromVision: boolean;
	help?: string;
	disabled?: boolean;
	open: boolean;
	listboxId: string;
	activeOptionId?: string;
	labels: DocumentPickerLabels;
}

export const SearchCombobox = forwardRef<HTMLInputElement, SearchComboboxProps>(
	(
		{
			rootId,
			value,
			onChange,
			onFocus,
			onBlur,
			onKeyDown,
			placeholder,
			label,
			hideLabelFromVision,
			help,
			disabled,
			open,
			listboxId,
			activeOptionId,
			labels,
		},
		ref,
	) => {
		const inputId = aria(rootId, 'input');
		const helpId = help ? aria(rootId, 'help') : undefined;

		return (
			<div>
				{hideLabelFromVision ? (
					<VisuallyHidden render={<label htmlFor={inputId} />}>{label}</VisuallyHidden>
				) : (
					<label htmlFor={inputId} className={styles['field-label']}>
						{label}
					</label>
				)}
				<Input
					ref={ref as React.Ref<HTMLElement>}
					id={inputId}
					type="text"
					role="combobox"
					aria-expanded={open}
					aria-controls={listboxId}
					aria-autocomplete="list"
					aria-activedescendant={activeOptionId}
					aria-describedby={helpId}
					aria-label={hideLabelFromVision ? label : undefined}
					value={value}
					placeholder={
						placeholder ??
						labels.input ??
						__('Search documents', 'valu-block-components')
					}
					disabled={disabled}
					autoComplete="off"
					spellCheck={false}
					onValueChange={(next) => onChange(next)}
					onFocus={onFocus}
					onBlur={onBlur}
					onKeyDown={onKeyDown}
					prefix={
						<InputLayout.Slot padding="minimal">
							<Icon icon={search} size={20} className={styles['search-icon']} />
						</InputLayout.Slot>
					}
					suffix={
						value.length > 0 && !disabled ? (
							<InputLayout.Slot padding="minimal">
								<Button
									size="small"
									icon={closeSmall}
									label={__('Clear search', 'valu-block-components')}
									onClick={() => onChange('')}
								/>
							</InputLayout.Slot>
						) : undefined
					}
				/>
				{help ? <HelpText id={helpId}>{help}</HelpText> : null}
			</div>
		);
	},
);

SearchCombobox.displayName = 'SearchCombobox';
