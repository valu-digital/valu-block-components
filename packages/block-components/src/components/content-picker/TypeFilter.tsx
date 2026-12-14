import { __ } from '@wordpress/i18n';

import { styles } from './styles';
import { useTypeLabels } from './hooks/useTypeLabels';
import type { ContentKind } from './types';

export interface TypeFilterProps {
	types: string[];
	kind: ContentKind;
	active: string | null;
	onChange: (type: string | null) => void;
	allLabel?: string;
}

export const TypeFilter = ({ types, kind, active, onChange, allLabel }: TypeFilterProps) => {
	const typeLabels = useTypeLabels(types, kind);

	if (types.length < 2) return null;

	return (
		<div
			className={styles['type-filter']}
			role="toolbar"
			aria-label={__('Filter by type', 'valu-block-components')}
		>
			<button
				className={styles['type-chip']}
				type="button"
				aria-pressed={active === null}
				onClick={() => onChange(null)}
				onMouseDown={(e) => e.preventDefault()}
			>
				{allLabel ?? __('All', 'valu-block-components')}
			</button>
			{types.map((type) => (
				<button
					key={type}
					className={styles['type-chip']}
					type="button"
					aria-pressed={active === type}
					onClick={() => onChange(active === type ? null : type)}
					onMouseDown={(e) => e.preventDefault()}
				>
					{typeLabels[type]}
				</button>
			))}
		</div>
	);
};
