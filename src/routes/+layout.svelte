<script lang="ts">
	import { Header, Footer } from "$components";
	import favicon from '$assets/favicon.svg';
	import '../app.css'

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<Header />

{@render children()}

<Footer />