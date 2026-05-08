<script setup>
import { ref, onMounted, onUnmounted } from 'vue';

const submitForm = () => {
	// Lógica para envio do formulário
};

const isScroll = ref(false);
const handleScroll = () => {
	isScroll.value = window.scrollY > 540;
};

onMounted(() => {
	window.addEventListener('scroll', handleScroll);
});

onUnmounted(() => {
	window.removeEventListener('scroll', handleScroll);
});
</script>

<template>
	<nav 
		class="navbar navbar-expand-lg border-bottom border-neutral-900 fixed-top" 
		:class="isScroll ? 'shadow-sm navbar-scrolled' : ''">
		<div class="container">
			<a class="navbar-brand" href="#">Navbar</a>

			<button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
				<span class="navbar-toggler-icon"></span>
			</button>

			<div class="collapse navbar-collapse" id="navbarNav">
				<ul class="navbar-nav mx-auto mb-2 mb-lg-0">
					<li class="nav-item">
						<a class="nav-link" href="#">Teste</a>
					</li>
					<li class="nav-item">
						<a class="nav-link" href="#">Teste</a>
					</li>
					<li class="nav-item">
						<a class="nav-link" href="#">Teste</a>
					</li>
					<li class="nav-item">
						<a class="nav-link" href="#">teste</a>
					</li>
				</ul>
				<button type="button" class="btn btn-outline-neutral" data-bs-toggle="modal" data-bs-target="#staticBackdrop">
					Contato
				</button>
			</div>
		</div>
	</nav>

	<div class="modal fade" id="staticBackdrop" data-bs-backdrop="static" data-bs-keyboard="false" tabindex="-1" aria-labelledby="staticBackdropLabel" aria-hidden="true">
		<div class="modal-dialog modal-dialog-centered">
			<div class="modal-content">
				<div class="modal-header">
					<h1 class="modal-title fs-5" id="staticBackdropLabel">Contato</h1>
					<button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
				</div>
				<div class="modal-body">
					<form @submit.prevent="submitForm" method="POST">
						<div class="mb-3">
							<label for="nome" class="form-label">Nome</label>
							<input type="text" class="form-control" id="nome" name="nome">
						</div>
						<div class="mb-3">
							<label for="email" class="form-label">Email</label>
							<input type="email" class="form-control" id="email" name="email">
						</div>
						<div class="mb-3">
							<label for="mensagem" class="form-label">Mensagem</label>
							<textarea class="form-control" id="mensagem" name="mensagem" rows="3"></textarea>
						</div>
					</form>
				</div>
				<div class="modal-footer">
					<button type="button" class="btn btn-success" @click="submitForm">Enviar</button>
				</div>
			</div>
		</div>
	</div>
</template>

<style lang="scss" scoped>
	nav.navbar {
		border-bottom-left-radius: 2.5rem;
		border-bottom-right-radius: 2.5rem;
		transition: border-radius 0.3s ease;


		.navbar-brand {
			color: var(--neutral-800);
			font-weight: bold;

			&:hover {
				color: var(--neutral-900);
			}
		}

		.collapse {
			ul.navbar-nav {
				li.nav-item {
					a.nav-link {
						color: var(--neutral-800);

						&:hover {
							color: var(--neutral-900);
						}
					}
				}
			}
		}

		button.btn-outline-neutral {
			color: var(--neutral-900);
			border: 1px solid var(--neutral-900);

			&:hover {
				color: var(--neutral-100);
				background-color: var(--neutral-900);
				border-color: var(--neutral-900);
			}
		}
	}
	nav.navbar-scrolled {
		transition: background-color 0.3s ease, box-shadow 0.3s ease;
		background-color: var(--neutral-100);
		border-radius: 0;
		transition: border-radius 0.3s ease;

		.navbar-brand {
			color: var(--neutral-800);
			font-weight: bold;

			&:hover {
				color: var(--neutral-900);
			}
		}

		.collapse {
			ul.navbar-nav {
				li.nav-item {
					a.nav-link {
						color: var(--neutral-800);

						&:hover {
							color: var(--neutral-900);
						}
					}
				}
			}
		}

		button.btn-outline-neutral {
			color: var(--neutral-900);
			border: 1px solid var(--neutral-900);

			&:hover {
				color: var(--neutral-100);
				background-color: var(--neutral-900);
				border-color: var(--neutral-900);
			}
		}
	}

	nav.border-bottom {
		border-bottom: 1px solid !important;
	}
	nav.border-neutral-900 {
		border-color: var(--neutral-400) !important;
	}
</style>
