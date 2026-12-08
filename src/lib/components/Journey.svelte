<script lang="ts">
	import { page } from '$app/state';
	const data = $derived(page.data.portfolio);
	let active = $state('work');
	const tabs = [
		{ id: 'work', label: 'Experience' },
		{ id: 'education', label: 'Education' },
		{ id: 'organization', label: 'Community' },
		{ id: 'achievements', label: 'Achievements' }
	];
	const rows = $derived(
		active === 'work'
			? data.experiences
					.filter((x) => x.type === 'work')
					.map((x) => ({
						title: x.position,
						subtitle: x.company,
						period: x.period,
						description: x.description,
						note: x.workingtype
					}))
			: active === 'education'
				? data.education.map((x) => ({
						title: x.degree,
						subtitle: x.institution,
						period: x.period,
						description: x.description,
						note: `GPA ${x.gpa}`
					}))
				: active === 'organization'
					? data.organization.map((x) => ({
							title: x.position,
							subtitle: x['organization-name'],
							period: x.period,
							description: x.description,
							note: ''
						}))
					: data.achievements.map((x) => ({
							title: x.title,
							subtitle: x.organization,
							period: x.date,
							description: x.description,
							note: ''
						}))
	);
</script>

<section class="section">
	<div class="section-head">
		<div>
			<span class="eyebrow">ALWAYS LEARNING</span>
			<h2>A little more<br />with every step.</h2>
		</div>
		<p>The experiences, people, and challenges<br />that shape how I design and build.</p>
	</div>
	<div class="filter-bar" aria-label="Journey categories">
		{#each tabs as tab (tab.id)}<button
				class:selected={active === tab.id}
				aria-pressed={active === tab.id}
				onclick={() => (active = tab.id)}>{tab.label}</button
			>{/each}
	</div>
	<div aria-live="polite">
		{#each rows as row (row.title + row.subtitle)}<article class="journey-row">
				<span class="eyebrow">{row.period}</span>
				<div>
					<h3>{row.title}</h3>
					<div class="institution">{row.subtitle}</div>
					<p>{row.description}</p>
					{#if row.note}<span class="tag">{row.note}</span>{/if}
				</div>
				<span class="row-arrow" aria-hidden="true">↗</span>
			</article>{/each}
	</div>
</section>

<style>
	.journey-row {
		display: grid;
		grid-template-columns: 190px 1fr 20px;
		gap: 30px;
		border-top: 1px solid var(--line);
		padding: 30px 0;
	}
	.journey-row > .eyebrow {
		padding-top: 5px;
		font-size: 10px;
	}
	h3 {
		font-size: 21px;
	}
	.institution {
		font-size: 13px;
		margin: 10px 0;
	}
	p {
		font-size: 13px;
		max-width: 630px;
		margin-bottom: 15px;
	}
	.row-arrow {
		color: var(--muted);
	}
	@media (max-width: 810px) {
		.journey-row {
			grid-template-columns: 130px 1fr;
			gap: 20px;
		}
		.row-arrow {
			display: none;
		}
	}
	@media (max-width: 580px) {
		.journey-row {
			grid-template-columns: 1fr;
			gap: 12px;
		}
	}
</style>
