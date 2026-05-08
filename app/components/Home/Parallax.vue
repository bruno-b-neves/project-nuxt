<template>
	<section class="hero">
    <div class="parallax shadow-sm"">
      <div class="container content">
				<slot></slot>	
			</div>
    </div>
  </section>
</template>

<script setup></script>

<style lang="scss" scoped>
	.hero {
		overflow: hidden;

		.parallax {
			min-height: 600px;
			background-image:
				linear-gradient(90deg, rgb(247 245 241 / 95%) 0%, rgb(247 245 241 / 72%) 45%, rgb(237 245 234 / 38%) 100%),
				url('/image/img_parallax2.png');
			background-attachment: fixed;
			background-position: left center ;
			background-repeat: no-repeat;
			background-size: cover;
			border: 1px solid var(--neutral-200);
			border-bottom-left-radius: 2.5rem;
			border-bottom-right-radius: 2.5rem;
			display: flex;
			align-items: center;
			justify-content: start;
		}

		.content {
			z-index: 0;
			max-width: 45rem;
			min-height: 22.64875rem;
			max-height: 22.64875rem;
			display: flex;
			align-items: center;
			padding: 2rem 2.5rem;
			margin-left: 2rem;
			background: transparent;
			backdrop-filter: blur(2px);
			border: 1px solid rgb(95 128 87 / 18%);
			border-radius: 1.25rem;
			color: var(--neutral-800);
		}
	}
</style>