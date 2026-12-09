<script lang="ts">
	import { page } from '$app/state';
	const data = $derived(page.data.portfolio);
	const groups = [
		{ key: 'frontend', title: 'Frontend', number: '01' },
		{ key: 'backend', title: 'Backend & Database', number: '02' },
		{ key: 'uidesign', title: 'Design', number: '03' },
		{ key: 'tools', title: 'Workflow', number: '04' }
	] as const;
	const icons: Record<string, string> = {
		Html: 'html5',
		Css: 'css',
		TailwindCSS: 'tailwindcss',
		'Express js': 'express',
		'Node Js': 'nodejs'
	};
</script>

<section class="section">
	<div class="section-head">
		<div>
			<span class="eyebrow">THE TOOLKIT</span>
			<h2>The right tools.<br /><span class="muted">Thoughtfully applied.</span></h2>
		</div>
		<p>
			From the first wireframe to the last line of code,<br />here’s what brings my ideas to life.
		</p>
	</div>
	<div class="stack-grid">
		{#each groups as group (group.key)}<article>
				<div class="stack-heading">
					<h3>{group.title}</h3>
					<span class="eyebrow">{group.number}</span>
				</div>
				<div class="stack-items">
					{#each data.technologies[group.key] as tech (tech.id)}<span
							><img
								src={`/assets/icons/${icons[tech.name] ?? tech.name.toLowerCase()}.svg`}
								alt=""
								loading="lazy"
							/>{tech.name}</span
						>{/each}
				</div>
			</article>{/each}
	</div>
</section>

<style>
	.stack-grid {
		display: grid;
		grid-template-columns: 1fr 1fr;
		border: 1px solid var(--line);
	}
	article {
		padding: 28px;
		background: #101010;
	}
	article:nth-child(odd) {
		border-right: 1px solid var(--line);
	}
	article:nth-child(-n + 2) {
		border-bottom: 1px solid var(--line);
	}
	.stack-heading {
		display: flex;
		align-items: center;
		justify-content: space-between;
		margin-bottom: 25px;
	}
	h3 {
		font-size: 20px;
	}
	.stack-items {
		display: flex;
		flex-wrap: wrap;
		gap: 10px;
	}
	.stack-items span {
		display: flex;
		align-items: center;
		gap: 9px;
		font-size: 12px;
		background: var(--surface-raised);
		padding: 9px 12px;
		border-radius: 6px;
	}
	img {
		width: 16px;
		height: 16px;
		filter: brightness(0) invert(1);
	}
	@media (max-width: 580px) {
		.stack-grid {
			grid-template-columns: 1fr;
		}
		article:nth-child(n) {
			border-right: 0;
			border-bottom: 1px solid var(--line);
		}
		article:last-child {
			border-bottom: 0;
		}
	}
</style>
