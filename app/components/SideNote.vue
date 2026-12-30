<template>
	<span class="side-note">
		<!-- The word joiner keeps the number on the same line as its word. -->
		<sup class="marker number">&#8288;<span aria-hidden="true">{{ number }}</span>
			<button
				type="button"
				:aria-label="`Note ${number}`"
				:popovertarget="id"
			/>
		</sup>
		<span :id="id" popover role="note" class="note">
			<sup class="number">{{ number }}</sup>
			<SanityContent :value="text" :components="components" />
		</span>
	</span>
</template>

<script setup lang="ts">
	import type { SetupContext } from 'vue';

	defineProps<{ number: number; text: { _type: string }[] }>();

	const id = useId();

	// A note sits inside a paragraph, which can't contain other paragraphs.
	const components = {
		block: (_: unknown, { slots }: SetupContext) =>
			h('span', { class: 'note-paragraph' }, slots.default?.()),
	};
</script>

<style scoped>
	.number {
		color: var(--clay);
		font: 500 0.7em/0 var(--font-body);
		vertical-align: super;
	}

	.marker {
		position: relative;
	}

	/* Laid over the number, because a line can break before a button. */
	button {
		position: absolute;
		top: 50%;
		left: 50%;
		width: 36px;
		height: 36px;
		border: 0;
		background: none;
		cursor: pointer;
		translate: -50% -50%;
		-webkit-tap-highlight-color: transparent;
	}

	.note {
		color: var(--ink);
		font-size: 16px;
		font-style: normal;
		font-weight: 400;
		line-height: 1.45;
	}

	.note .number {
		margin-right: 0.3em;
	}

	.note :deep(.note-paragraph + .note-paragraph) {
		display: block;
		margin-top: 0.6em;
	}

	/* With room beside the text, a note floats level with its number. */
	@media (width >= 1340px) {
		button {
			display: none;
		}

		.note {
			/* What's left of the page's right side, less room for a scrollbar. */
			--width: min(280px, (100vw - 944px) / 2 - 8px);
			display: block;
			position: static;
			float: right;
			clear: right;
			width: var(--width);
			height: auto;
			margin: 5px calc(-48px - var(--width) - var(--indent, 0px)) 20px 0;
			padding: 0;
			border: 0;
			background: none;
			overflow: visible;
		}
	}

	/* Otherwise it slides up from the bottom, in line with the text. */
	@media (width < 1340px) {
		.note {
			position: fixed;
			inset: auto 0 0;
			width: 100%;
			max-width: none;
			max-height: 50vh;
			margin: 0;
			padding: 24px max(var(--page-inset), (100% - 720px) / 2)
				calc(24px + env(safe-area-inset-bottom));
			border: 0;
			border-top: 1px solid var(--fog);
			background: var(--paper);
			font-size: 18px;
			overflow-y: auto;
			translate: 0 100%;
			transition:
				translate 220ms cubic-bezier(0.16, 1, 0.3, 1),
				display 220ms allow-discrete,
				overlay 220ms allow-discrete;
		}

		.note:popover-open {
			translate: 0 0;
		}

		@starting-style {
			.note:popover-open {
				translate: 0 100%;
			}
		}

		/* Marks the open note's number, without filling its whole tap area. */
		.side-note:has(:popover-open) button {
			background: color-mix(in srgb, var(--clay) 13%, transparent);
			clip-path: inset(9px);
		}
	}
</style>
