<script lang="ts">
	import favicon from '#lib/assets/favicon.svg';
  	import { navigating, page, updated } from '$app/state';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();

	const navList = [
		{
			href: '/',
			title: 'Home',
		},
		{
			href: '/about',
			title: 'About',
		},
	]
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<nav>
	{#each navList as navItem (navItem.href)}
		<a href={navItem.href} aria-current={page.url.pathname === navItem.href}>{navItem.title}</a>
	{/each}
</nav>

<!-- This should appear during navigation but the load time is too fast for this to show up -->
<!-- Home page is only slowed down to show this -->
{#if navigating.to}
	navigating to {navigating.to.url.pathname}
{/if}

{#if updated.current}
<div class="toast">
	<p>
		A new version of this demo is available

		<button onclick={()=>location.reload()}>Reload</button>
	</p>
</div>
{/if}

{@render children()}
