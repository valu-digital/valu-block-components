import { VisuallyHidden } from '@wordpress/ui';

import { ExtensionPill, type ExtensionTone } from '../styles';
import { extensionA11yLabel } from '../utils';

const toneFor = (extension: string): ExtensionTone => {
	const ext = extension.toUpperCase();
	if (ext === 'PDF') return 'error';
	if (ext === 'DOC' || ext === 'DOCX' || ext === 'RTF' || ext === 'ODT') return 'info';
	if (ext === 'XLS' || ext === 'XLSX' || ext === 'CSV' || ext === 'ODS') return 'success';
	if (ext === 'PPT' || ext === 'PPTX' || ext === 'ODP') return 'warning';
	return 'neutral';
};

export interface ExtensionBadgeProps {
	extension: string;
	/** Override of the visible label (defaults to the uppercase extension). */
	label?: string;
}

export const ExtensionBadge = ({ extension, label }: ExtensionBadgeProps) => {
	const visible = label ?? (extension || '?');
	return (
		<>
			<ExtensionPill tone={toneFor(extension)} aria-hidden="true">
				{visible}
			</ExtensionPill>
			<VisuallyHidden render={<span />}>{extensionA11yLabel(extension)}</VisuallyHidden>
		</>
	);
};
