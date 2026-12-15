import type { ComponentProps } from 'react';
import { Badge } from '@wordpress/ui';
import { __ } from '@wordpress/i18n';

import type { ContentStatus } from '../types';
import { humanizeStatus } from '../utils';

type Intent = NonNullable<ComponentProps<typeof Badge>['intent']>;

/** Design-system intent for each post status; anything else stays neutral. */
const intentFor = (status: ContentStatus): Intent => {
	if (status === 'trash') return 'high';
	if (status === 'draft') return 'draft';
	if (status === 'pending') return 'medium';
	if (status === 'future') return 'informational';
	return 'none';
};

export interface StatusBadgeProps {
	status: ContentStatus;
}

export const StatusBadge = ({ status }: StatusBadgeProps) => {
	const label = humanizeStatus(status);
	if (!label) return null;
	const translated =
		status === 'draft'
			? __('Draft', 'valu-block-components')
			: status === 'pending'
				? __('Pending', 'valu-block-components')
				: status === 'private'
					? __('Private', 'valu-block-components')
					: status === 'future'
						? __('Scheduled', 'valu-block-components')
						: status === 'trash'
							? __('Trash', 'valu-block-components')
							: label;
	return <Badge intent={intentFor(status)}>{translated}</Badge>;
};
