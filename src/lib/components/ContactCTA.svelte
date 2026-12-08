<script lang="ts">
	import { resolve } from '$app/paths';
</script>

<section class="section contact-cta">
	<span class="eyebrow">HAVE SOMETHING IN MIND?</span>
	<div>
		<h2>Good things start<br />with a conversation.</h2>
		<div class="cta-side">
			<p>A new project, a creative idea, or just a hello.<br />I’d love to hear from you.</p>
			<a href={resolve('/contact')} class="button">Let’s work together <span>↗</span></a>
		</div>
	</div>
</section>

<style>
	.eyebrow {
		margin-bottom: 28px;
	}
	.contact-cta > div {
		display: flex;
		justify-content: space-between;
		align-items: end;
		gap: 35px;
	}
	.cta-side p {
		font-size: 14px;
	}
	@media (max-width: 810px) {
		.contact-cta > div {
			align-items: start;
			flex-direction: column;
		}
	}
</style>
