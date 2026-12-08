<script lang="ts">
	import { email, socials } from '$lib/portfolio';
	import { resolve } from '$app/paths';
	let copyState = $state('Copy email');
	async function copyEmail() {
		try {
			await navigator.clipboard.writeText(email);
			copyState = 'Email copied ✓';
		} catch {
			copyState = 'Couldn’t copy — use the email link';
		}
	}
</script>

<svelte:head
	><title>Contact — Devadatta Giri</title><meta
		name="description"
		content="Get in touch with Devadatta Giri for web development, design projects, and creative opportunities."
	/></svelte:head
>
<section class="section page-heading">
	<span class="eyebrow">LET’S CONNECT</span>
	<h1>It starts with<br /><span class="muted">a simple hello.</span></h1>
	<p>
		Have a project in mind, a creative idea to share, or an opportunity to collaborate? I’d love to
		hear about it.
	</p>
	<div class="actions">
		<a class="button" href={`mailto:${email}`}>Say hello <span>↗</span></a><button
			class="button secondary"
			onclick={copyEmail}>{copyState}</button
		>
	</div>
	<span class="copy-status" role="status">{copyState !== 'Copy email' ? copyState : ''}</span>
</section>
<section class="section contact-grid">
	<div class="email-block">
		<span class="eyebrow">DROP ME A LINE</span><a class="email-link" href={`mailto:${email}`}
			>{email} <span>↗</span></a
		>
		<p>
			No complicated forms. Just a conversation.<br />I’ll try to get back to you within 24 hours.
		</p>
	</div>
	<div class="contact-details">
		<div>
			<span class="eyebrow">BASED IN</span>
			<h3>Surabaya, Indonesia</h3>
			<p>Local roots. Digital connections.</p>
		</div>
		<div>
			<span class="eyebrow">FIND ME ELSEWHERE</span
			>{#each socials as social (social.href)}<!-- eslint-disable svelte/no-navigation-without-resolve --><a
					class="social-row"
					href={social.href}
					target="_blank"
					rel="noreferrer">{social.name}<span>↗</span></a
				><!-- eslint-enable svelte/no-navigation-without-resolve -->{/each}
		</div>
	</div>
</section>
<section class="section">
	<div class="section-head">
		<div>
			<span class="eyebrow">A FEW GOOD STARTING POINTS</span>
			<h2>Before we say hello.</h2>
		</div>
	</div>
	<div class="faq">
		<details>
			<summary>What kind of projects do you work on?<span>+</span></summary>
			<p>
				I work on responsive websites, landing pages, frontend applications, and UI/UX design. You
				can explore examples on my <a href={resolve('/projects')}>projects page ↗</a>.
			</p>
		</details>
		<details>
			<summary>Can we collaborate remotely?<span>+</span></summary>
			<p>
				Absolutely. I’m based in Surabaya, Indonesia, and happy to discuss remote collaborations.
				Send me your idea and we can figure out the best way to work together.
			</p>
		</details>
		<details>
			<summary>What should I include in my message?<span>+</span></summary>
			<p>
				A little about you, your project, and what you have in mind is a great start. If you have a
				timeline or references, feel free to include those too.
			</p>
		</details>
	</div>
</section>

<style>
	.copy-status {
		display: block;
		min-height: 24px;
		margin-top: 12px;
		font-size: 12px;
		color: var(--muted);
	}
	.contact-grid {
		display: grid;
		grid-template-columns: 1.3fr 1fr;
		gap: 70px;
	}
	.email-link {
		display: flex;
		gap: 15px;
		align-items: start;
		margin: 25px 0;
		font-size: clamp(19px, 2vw, 27px);
		line-height: 1.4;
		letter-spacing: -0.04em;
		overflow-wrap: anywhere;
	}
	.email-link:hover {
		color: var(--accent);
	}
	.email-block p {
		font-size: 14px;
	}
	.contact-details > div + div {
		margin-top: 40px;
	}
	.contact-details h3 {
		font-size: 22px;
		margin: 18px 0 8px;
	}
	.contact-details p {
		font-size: 13px;
	}
	.social-row {
		display: flex;
		justify-content: space-between;
		border-bottom: 1px solid var(--line);
		padding: 16px 0;
		font-size: 14px;
	}
	.social-row:hover {
		color: var(--accent);
	}
	.faq {
		max-width: 850px;
		margin-left: auto;
	}
	details {
		border-top: 1px solid var(--line);
	}
	details:last-child {
		border-bottom: 1px solid var(--line);
	}
	summary {
		display: flex;
		justify-content: space-between;
		gap: 20px;
		cursor: pointer;
		padding: 25px 0;
		list-style: none;
	}
	summary::-webkit-details-marker {
		display: none;
	}
	summary span {
		color: var(--muted);
	}
	details[open] summary span {
		transform: rotate(45deg);
	}
	details p {
		max-width: 700px;
		font-size: 14px;
		padding-bottom: 15px;
	}
	details a {
		color: var(--accent);
	}
	@media (max-width: 810px) {
		.contact-grid {
			grid-template-columns: 1fr;
			gap: 40px;
		}
	}
</style>
