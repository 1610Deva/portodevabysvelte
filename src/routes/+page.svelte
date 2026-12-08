<script lang="ts">
	import { cv } from '$lib/portfolio';
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	const data = $derived(page.data.portfolio);
	import ProjectCard from '$lib/components/ProjectCard.svelte';
	import TechStack from '$lib/components/TechStack.svelte';
	import Journey from '$lib/components/Journey.svelte';
	import ContactCTA from '$lib/components/ContactCTA.svelte';
	const featured = $derived(data.projects.filter((project) => project.featured));
</script>

<svelte:head
	><title>Devadatta Giri — Developer & Designer</title><meta
		name="description"
		content="Devadatta Giri, frontend developer and UI/UX designer based in Surabaya, Indonesia. Explore selected web development and design projects."
	/></svelte:head
>

<section class="section hero">
	<div class="hero-meta">
		<span class="eyebrow">INDEPENDENT DEVELOPER & DESIGNER</span><span class="eyebrow"
			>SURABAYA, INDONESIA ↗</span
		>
	</div>
	<div class="hero-grid">
		<div class="hero-copy">
			<span class="hello">Hey, I’m Deva.</span>
			<h1>Turning ideas<br />into digital<br /><span class="muted">experiences.</span></h1>
			<p>
				Frontend developer & UI/UX designer. I bring thoughtful design and clean code together to
				build things that feel right.
			</p>
			<div class="actions">
				<a class="button" href="#projects">Explore my work <span>↗</span></a
				><!-- eslint-disable svelte/no-navigation-without-resolve --><a
					class="button secondary"
					href={cv}
					download>Download CV <span>↓</span></a
				><!-- eslint-enable svelte/no-navigation-without-resolve -->
			</div>
		</div>
		<div class="hero-visual">
			<div class="visual-top">
				<span class="eyebrow">THE PERSON BEHIND THE PIXELS</span><span>↗</span>
			</div>
			<div class="portrait-wrap">
				<img src="/assets/img/test1.webp" alt="Devadatta Giri" fetchpriority="high" />
			</div>
			<div class="visual-bottom">
				<div><strong>Devadatta Giri</strong><span>Creating with curiosity.</span></div>
				<span class="visual-star" aria-hidden="true">✳</span>
			</div>
		</div>
	</div>
	<div class="hero-bottom">
		<span class="eyebrow">DESIGN WITH INTENTION. BUILD WITH CARE.</span><a
			href="#projects"
			class="eyebrow">SCROLL TO EXPLORE ↓</a
		>
	</div>
</section>
<div class="skills-strip">
	<span class="eyebrow">IDEAS INTO REALITY</span
	>{#each ['Frontend development', 'UI/UX design', 'Web experiences'] as item (item)}<span
			>{item} <span class="muted" aria-hidden="true">✳</span></span
		>{/each}
</div>

<section class="section" id="projects">
	<div class="section-head">
		<div>
			<span class="eyebrow">SELECTED WORK · 01—{String(featured.length).padStart(2, '0')}</span>
			<h2>A few things<br />I’ve brought to life.</h2>
			<p>
				A selection of websites and digital experiences.<br />Different challenges. The same
				attention to detail.
			</p>
		</div>
		<a href={resolve('/projects')} class="text-link"
			>All projects ({data.projects.length}) <span>↗</span></a
		>
	</div>
	<div class="grid-two">
		{#each featured as project, index (project.id)}<ProjectCard {project} {index} />{/each}
	</div>
</section>

<section class="section about-band">
	<span class="eyebrow">A LITTLE ABOUT ME</span>
	<div>
		<h2>More than just pixels.<br /><span class="muted">It’s how it all comes together.</span></h2>
		<div>
			<p>
				I’m Devadatta, a developer and designer with a curiosity for how things work—and how they
				can work better.
			</p>
			<p>
				From building websites to exploring interfaces, I care about the details that make digital
				experiences useful, intuitive, and a little more human.
			</p>
			<a href={resolve('/about')} class="text-link">Get to know me <span>↗</span></a>
		</div>
	</div>
</section>
<TechStack />
<Journey />
<ContactCTA />

<style>
	.hero {
		padding-top: 30px;
		padding-bottom: 25px;
	}
	.hero-meta,
	.hero-bottom {
		display: flex;
		justify-content: space-between;
		gap: 20px;
	}
	.hero-meta .eyebrow,
	.hero-bottom .eyebrow {
		font-size: 9px;
	}
	.hero-grid {
		display: grid;
		grid-template-columns: 1.2fr 1fr;
		align-items: center;
		gap: 50px;
		padding: 65px 0 70px;
	}
	.hello {
		display: block;
		margin-bottom: 25px;
		font-size: 15px;
	}
	.hero-copy p {
		max-width: 390px;
		margin: 28px 0 0;
		font-size: 15px;
	}
	.hero-visual {
		position: relative;
		padding: 24px;
		overflow: hidden;
		background:
			radial-gradient(ellipse at 20% 65%, #6a4cf56b, transparent 60%),
			radial-gradient(ellipse at 100% 90%, #d44df053, transparent 65%), #141219;
		border: 1px solid #ffffff15;
		border-radius: 20px;
		transform: rotate(2deg);
	}
	.visual-top {
		display: flex;
		justify-content: space-between;
		align-items: center;
	}
	.visual-top .eyebrow {
		font-size: 8px;
	}
	.portrait-wrap {
		margin: 30px 10px 20px;
		overflow: hidden;
		border-radius: 140px 140px 12px 12px;
		background: #242127;
	}
	.portrait-wrap img {
		width: 100%;
		aspect-ratio: 1.03;
		object-fit: cover;
		filter: grayscale(1);
		mix-blend-mode: luminosity;
	}
	.visual-bottom {
		display: flex;
		justify-content: space-between;
		align-items: center;
	}
	.visual-bottom strong {
		font-size: 16px;
		font-weight: 500;
	}
	.visual-bottom div span {
		display: block;
		color: var(--muted);
		font-size: 11px;
	}
	.visual-star {
		font-size: 50px;
		line-height: 1;
	}
	.hero-bottom {
		border-top: 1px solid var(--line);
		padding-top: 22px;
	}
	.skills-strip {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 20px;
		padding: 23px 60px;
		border-bottom: 1px solid var(--line);
		background: var(--surface);
	}
	.skills-strip > span:not(.eyebrow) {
		font-size: 13px;
		display: flex;
		align-items: center;
		gap: 30px;
	}
	.about-band {
		background: #101010;
	}
	.about-band > .eyebrow {
		margin-bottom: 30px;
	}
	.about-band > div {
		display: grid;
		grid-template-columns: 1.3fr 1fr;
		gap: 60px;
	}
	.about-band h2 {
		font-size: clamp(32px, 3.3vw, 44px);
	}
	.about-band p {
		font-size: 14px;
	}
	@media (max-width: 1000px) {
		.hero-grid {
			gap: 30px;
		}
		.skills-strip {
			padding-inline: 28px;
		}
		.skills-strip > .eyebrow {
			display: none;
		}
	}
	@media (max-width: 810px) {
		.hero-grid {
			padding: 45px 0;
		}
		.hero-visual {
			padding: 16px;
		}
		.visual-top .eyebrow {
			font-size: 7px;
		}
		.portrait-wrap {
			margin-inline: 0;
		}
		.hero-meta > :last-child {
			display: none;
		}
		.about-band > div {
			gap: 30px;
		}
	}
	@media (max-width: 580px) {
		.hero-grid {
			grid-template-columns: 1fr;
			gap: 40px;
		}
		.hero-visual {
			width: 88%;
			justify-self: center;
			transform: rotate(2deg);
		}
		.hero-copy h1 {
			font-size: clamp(53px, 12vw, 70px);
		}
		.hero-bottom > :first-child {
			max-width: 160px;
		}
		.skills-strip {
			flex-wrap: wrap;
			justify-content: center;
			padding: 20px;
			gap: 12px 20px;
		}
		.skills-strip > span:not(.eyebrow) {
			font-size: 11px;
			gap: 15px;
		}
		.about-band > div {
			grid-template-columns: 1fr;
		}
	}
</style>
