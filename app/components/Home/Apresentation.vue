<template>
	<HomeParallax>
		<div class="">
			<h1 class="display-4">Welcome to My Website</h1>
			<p class="lead">This is a simple hero unit, a simple jumbotron-style component for calling extra attention to featured content or information.</p>
			<div class="grid gap-0 w-50">
				<div class="grid-col-2">
					<span class="icon icon-github" aria-hidden="true"></span>
				</div>
				<div class="grid-col-2">
					<span class="icon icon-linkedin" aria-hidden="true"></span>
				</div>
				<div class="grid-col-2">
					<span class="icon icon-instagram" aria-hidden="true"></span>
				</div>
			</div>
		</div>
	</HomeParallax>
	<section class="jumbotron shadow-sm">
	</section>
</template>

<style lang="scss" scoped>
	.w-50 {
		color: var(--neutral-800);
	}

	h1,
	p {
		color: var(--neutral-800);
	}

		.icon {
			width: 2.625rem;
			height: 2.625rem;
			display: inline-block;
			background-color: var(--neutral-700);
			transition: transform 0.3s ease, background-color 0.3s ease;
			cursor: pointer;
			mask-repeat: no-repeat;
			mask-position: center;
			mask-size: contain;
			mask-repeat: no-repeat;
			mask-position: center;
			mask-size: contain;

			&:hover {
				transform: scale(1.2);
				background-color: var(--neutral-500);
			}
		}

		.icon-github {
			mask-image: url('/icons/Fa7BrandsGithubSquare.svg');
			mask-image: url('/icons/Fa7BrandsGithubSquare.svg');
		}

		.icon-linkedin {
			mask-image: url('/icons/Fa7BrandsSquareLinkedin.svg');
			mask-image: url('/icons/Fa7BrandsSquareLinkedin.svg');
		}

		.icon-instagram {
			mask-image: url('/icons/Fa7BrandsInstagramSquare.svg');
			mask-image: url('/icons/Fa7BrandsInstagramSquare.svg');
		}
</style>