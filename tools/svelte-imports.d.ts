// Vite+ cannot run the content mapper, and svelte-check removes Svelte's
// wildcard declaration. Only the Vite+ configs include this fallback.
declare module '*.svelte' {
	import type { Component } from 'svelte';
	const component: Component;
	export default component;
}
