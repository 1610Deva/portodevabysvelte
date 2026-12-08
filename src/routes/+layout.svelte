<script lang="ts">
	import './layout.css';
	import favicon from '$lib/assets/img/favico.ico';
	import { page } from '$app/state';
	import { resolve } from '$app/paths';
	import { socials } from '$lib/portfolio';
	let { children } = $props();
	let isOpen = $state(false);
	const links = [
		{ label: 'Home', href: '/' },
		{ label: 'About', href: '/about' },
		{ label: 'Projects', href: '/projects' },
		{ label: 'Contact', href: '/contact' }
	] as const;
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<meta name="theme-color" content="#090909" />
</svelte:head>

<a href="#main-content" class="skip-link">Skip to content</a>
<header class="site-header">
	<div class="nav-inner">
		<a class="wordmark" href={resolve('/')} onclick={() => (isOpen = false)}
			>deva<span class="brand-star">✳</span><span class="wordmark-note">DEVELOPER & DESIGNER</span
			></a
		>
		<nav class="desktop-nav" aria-label="Main navigation">
			{#each links as link (link.href)}<a
					href={resolve(link.href)}
					class:active={page.url.pathname === link.href}
					aria-current={page.url.pathname === link.href ? 'page' : undefined}>{link.label}</a
				>{/each}
		</nav>
		<a href={resolve('/contact')} class="button nav-cta">Let’s talk <span>↗</span></a>
		<button
			class="menu-toggle"
			onclick={() => (isOpen = !isOpen)}
			aria-expanded={isOpen}
			aria-controls="mobile-nav"
			aria-label={isOpen ? 'Close menu' : 'Open menu'}>{isOpen ? 'Close −' : 'Menu +'}</button
		>
	</div>
	{#if isOpen}
		<nav id="mobile-nav" class="mobile-nav" aria-label="Mobile navigation">
			{#each links as link (link.href)}<a
					href={resolve(link.href)}
					aria-current={page.url.pathname === link.href ? 'page' : undefined}
					onclick={() => (isOpen = false)}>{link.label}<span>↗</span></a
				>{/each}
		</nav>
	{/if}
</header>
<main id="main-content" class="site-frame">{@render children()}</main>
<footer class="site-footer">
	<div class="footer-top">
		<div>
			<a class="wordmark" href={resolve('/')}>deva<span class="brand-star">✳</span></a>
			<p>Thoughtful design. Meaningful code.<br />Made with care in Indonesia.</p>
		</div>
		<div class="footer-links">
			<span class="eyebrow">EXPLORE</span>{#each links.slice(1) as link (link.href)}<a
					href={resolve(link.href)}>{link.label}</a
				>{/each}
		</div>
		<div class="footer-links">
			<span class="eyebrow">ELSEWHERE</span
			>{#each socials as social (social.href)}<!-- eslint-disable-next-line svelte/no-navigation-without-resolve --><a
					href={social.href}
					target="_blank"
					rel="noreferrer">{social.name} ↗</a
				>{/each}
		</div>
	</div>
	<div class="footer-bottom">
		<span>© {new Date().getFullYear()} Devadatta Giri</span><span
			>Built with SvelteKit <span aria-hidden="true">✳</span> Always evolving.</span
		><a href="#main-content">Back to top ↑</a>
	</div>
</footer>
