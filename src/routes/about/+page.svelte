<script lang="ts">
	import { cv } from '$lib/portfolio';
	import TechStack from '$lib/components/TechStack.svelte';
	import Journey from '$lib/components/Journey.svelte';
	import ContactCTA from '$lib/components/ContactCTA.svelte';
	const services = [
		{
			title: 'Frontend development',
			description:
				'Responsive, interactive websites with React and Svelte. Built with performance, accessibility, and people in mind.'
		},
		{
			title: 'UI/UX design',
			description:
				'Turning complex ideas into intuitive interfaces. From wireframes and prototypes to thoughtful design systems in Figma.'
		},
		{
			title: 'Web design',
			description:
				'Distinctive landing pages and websites that balance visual clarity with a great experience on every screen.'
		}
	];
</script>

<svelte:head
	><title>About — Devadatta Giri</title><meta
		name="description"
		content="Meet Devadatta Giri, frontend developer and UI/UX designer studying Informatics Engineering at State University of Surabaya."
	/></svelte:head
>
<section class="section page-heading">
	<span class="eyebrow">NICE TO MEET YOU</span>
	<h1>A curious mind.<br /><span class="muted">A maker at heart.</span></h1>
</section>
<section class="section split">
	<img class="portrait" src="/assets/img/deva2.jpeg" alt="Devadatta Giri" />
	<div>
		<span class="eyebrow">SURABAYA, INDONESIA</span>
		<h2 class="intro-title">Hey, I’m<br />Devadatta Giri.</h2>
		<p>
			My full name is I Made Nandana Devadatta Giri. I’m a frontend developer and UI/UX designer who
			enjoys making beautiful, functional, and user-friendly web experiences.
		</p>
		<p>
			For more than three years, I’ve been exploring programming, application design, and digital
			marketing—always looking for something new to learn.
		</p>
		<p>
			I’m pursuing a Bachelor’s degree in Informatics Engineering at State University of Surabaya,
			with a GPA of 3.89/4.00, while serving as a Software Development Laboratory Assistant.
		</p>
		<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
		<a href={cv} class="button secondary" download>Download CV <span>↓</span></a>
	</div>
</section>
<section class="section">
	<div class="section-head">
		<div>
			<span class="eyebrow">WHAT I DO</span>
			<h2>From first thought<br />to final detail.</h2>
		</div>
	</div>
	<div class="services">
		{#each services as service, index (service.title)}<article>
				<span class="eyebrow">0{index + 1} /</span>
				<h3>{service.title}</h3>
				<p>{service.description}</p>
			</article>{/each}
	</div>
</section>
<TechStack /><Journey /><ContactCTA />

<style>
	.intro-title {
		margin: 22px 0 28px;
	}
	.split p {
		font-size: 14px;
	}
	.services {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		border: 1px solid var(--line);
	}
	.services article {
		padding: 30px;
		background: var(--surface);
	}
	.services article + article {
		border-left: 1px solid var(--line);
	}
	.services h3 {
		margin: 35px 0 18px;
		font-size: 22px;
	}
	.services p {
		font-size: 13px;
		margin: 0;
	}
	@media (max-width: 810px) {
		.services {
			grid-template-columns: 1fr;
		}
		.services article + article {
			border-left: 0;
			border-top: 1px solid var(--line);
		}
	}
</style>
