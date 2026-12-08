<script lang="ts">
	import { asset, type Project } from '$lib/portfolio';
	let {
		project,
		index = 0,
		onTag
	}: { project: Project; index?: number; onTag?: (tag: string) => void } = $props();
</script>

<article class="project-card">
	<div class="project-preview" class:warm={index % 3 === 1} class:neutral={index % 3 === 2}>
		<div class="browser-top">
			<span>● ● ●</span><span
				>{project.tags.includes('Figma') ? 'DESIGN EXPLORATION' : 'WEB EXPERIENCE'}</span
			><span>↗</span>
		</div>
		<img src={asset(project.image)} alt={`${project.title} preview`} loading="lazy" />
	</div>
	<div class="project-info">
		<div class="project-title">
			<h3>{project.title}</h3>
			<span class="muted">↗</span>
		</div>
		<p>{project.description}</p>
		<div class="tags">
			{#each project.tags as tag (tag)}{#if onTag}<button class="tag" onclick={() => onTag?.(tag)}
						>{tag}</button
					>{:else}<span class="tag">{tag}</span>{/if}{/each}
		</div>
		{#if project.link !== '#'}<!-- eslint-disable svelte/no-navigation-without-resolve --><a
				class="text-link"
				href={project.link}
				target="_blank"
				rel="noreferrer">View project <span>↗</span></a
			><!-- eslint-enable svelte/no-navigation-without-resolve -->{:else}<span
				class="text-link muted">Design concept · Preview only</span
			>{/if}
	</div>
</article>

<style>
	.project-card {
		min-width: 0;
	}
	.project-preview {
		overflow: hidden;
		padding: 35px 28px 0;
		background: radial-gradient(ellipse at 50% 110%, #6a4cf566, transparent 70%), #17141e;
		border: 1px solid var(--line);
		border-radius: 15px;
	}
	.project-preview.warm {
		background: radial-gradient(ellipse at 50% 110%, #ff7a3d44, transparent 70%), #211915;
	}
	.project-preview.neutral {
		background: #1c1c1c;
	}
	.browser-top {
		display: flex;
		justify-content: space-between;
		align-items: center;
		background: #141414;
		padding: 9px 12px;
		border: 1px solid #ffffff1a;
		border-bottom: 0;
		border-radius: 6px 6px 0 0;
		color: #999;
		font:
			8px ui-monospace,
			monospace;
		letter-spacing: 0.05em;
	}
	.browser-top > :first-child {
		font-size: 6px;
	}
	.project-preview img {
		width: 100%;
		aspect-ratio: 1.65;
		object-fit: cover;
		object-position: top;
		transition: transform 0.5s;
	}
	.project-card:hover img {
		transform: scale(1.025);
	}
	.project-info {
		padding: 23px 2px 10px;
	}
	.project-title {
		display: flex;
		gap: 20px;
		justify-content: space-between;
	}
	h3 {
		font-size: 20px;
	}
	p {
		font-size: 13px;
		margin: 12px 0 17px;
	}
	button.tag {
		border: 0;
	}
	button.tag:hover {
		color: white;
	}
	.text-link {
		margin-top: 12px;
	}
	@media (max-width: 580px) {
		.project-preview {
			padding: 25px 18px 0;
		}
	}
</style>
