/**
 * CSS Modules, compiled by `@wordpress/build`. Each class name maps to its
 * scoped, hashed name; the styles are injected at runtime through
 * `@wordpress/style-runtime`.
 */
declare module '*.module.css' {
	const classes: Readonly<Record<string, string>>;
	export default classes;
}
