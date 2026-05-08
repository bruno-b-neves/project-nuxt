<template>
	<NuxtRouteAnnouncer />
	<LayoutsMenuHeader />
	<main class="main">
		<slot></slot>
	</main>
	<LayoutsFooterSimple />
</template>

<style lang="scss" scoped>
.main {
	width: 100%;
	min-height: calc(100vh - 60px);
}
</style>
