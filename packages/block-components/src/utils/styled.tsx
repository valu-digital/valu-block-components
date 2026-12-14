import {
	forwardRef,
	type ComponentPropsWithoutRef,
	type ElementRef,
	type ElementType,
	type JSX,
} from 'react';
import clsx from 'clsx';

type Tag = keyof JSX.IntrinsicElements;

/**
 * Creates an element that carries a CSS Module class, plus modifier classes
 * switched on by boolean props. Modifier props are not passed to the DOM.
 *
 * @example
 * const Option = styled('li', s.option, { highlighted: s['is-highlighted'] });
 * <Option highlighted />;
 *
 * @param tag       HTML element to render.
 * @param className Base class.
 * @param modifiers Class to add for each boolean prop that is true.
 */
export const styled = <T extends Tag, K extends string = never>(
	tag: T,
	className: string | undefined,
	modifiers?: Record<K, string | undefined>,
) => {
	const modifierClasses: Record<string, string | undefined> = modifiers ?? {};

	const Styled = forwardRef<ElementRef<T>, ComponentPropsWithoutRef<T> & { [P in K]?: boolean }>(
		(props, ref) => {
			const Element = tag as ElementType;
			const domProps: Record<string, unknown> = {};
			const classes: Array<string | undefined | false> = [className];
			for (const [name, value] of Object.entries(props)) {
				if (name in modifierClasses) {
					classes.push(Boolean(value) && modifierClasses[name]);
				} else if (name !== 'className') {
					domProps[name] = value;
				}
			}
			return (
				<Element
					{...domProps}
					ref={ref}
					className={clsx(classes, (props as { className?: string }).className)}
				/>
			);
		},
	);
	Styled.displayName = `styled.${tag}`;
	return Styled;
};
