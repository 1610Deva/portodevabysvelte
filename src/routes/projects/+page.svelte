<script lang="ts">
	import { page } from '$app/state';
	const data = $derived(page.data.portfolio);
	import ProjectCard from '$lib/components/ProjectCard.svelte';
	import ContactCTA from '$lib/components/ContactCTA.svelte';
	let selectedTag = $state('All');
	const tags = $derived([
		'All',
		...new Set(data.projects.flatMap((project) => project.tags).sort())
	]);
	const filtered = $derived(
		data.projects.filter((project) => selectedTag === 'All' || project.tags.includes(selectedTag))
	);
</script>

<svelte:head
	><title>Projects — Devadatta Giri</title><meta
		name="description"
		content="Explore Devadatta Giri’s web development and UI/UX design projects. Filter projects by technology."
	/></svelte:head
>
<section class="section page-heading">
	<span class="eyebrow">THE PROJECT ARCHIVE</span>
	<h1>Ideas, made real.<br /><span class="muted">One project at a time.</span></h1>
	<p>
		From web experiences to interface explorations. A collection of things I’ve built, designed, and
		learned along the way.
	</p>
</section>
<section class="section">
	<div class="section-head">
		<span class="eyebrow">FILTER BY TECHNOLOGY</span><span class="eyebrow" aria-live="polite"
			>{filtered.length} PROJECTS</span
		>
	</div>
	<div class="filter-bar" aria-label="Filter by technology">
		{#each tags as tag (tag)}<button
				class:selected={selectedTag === tag}
				aria-pressed={selectedTag === tag}
				onclick={() => (selectedTag = tag)}>{tag}</button
			>{/each}
	</div>
	<div class="grid-two">
		{#each filtered as project, index (project.id)}<ProjectCard
				{project}
				{index}
				onTag={(tag) => (selectedTag = tag)}
			/>{/each}
	</div>
</section>
<ContactCTA />
