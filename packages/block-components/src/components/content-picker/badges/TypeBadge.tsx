import { Badge } from '@wordpress/ui';

import type { ContentKind } from '../types';
import { useTypeLabel } from '../hooks/useTypeLabels';

export interface TypeBadgeProps {
	type: string;
	kind: ContentKind;
	/** Override the displayed label (e.g. from renderItemType). */
	label?: string;
}

export const TypeBadge = ({ type, kind, label }: TypeBadgeProps) => {
	const typeLabel = useTypeLabel(type, kind);
	return <Badge>{label ?? typeLabel}</Badge>;
};
