<template>
	<view :style="{'-webkit-filter': GrayColor}">
		<web-view :src="href_url"></web-view>
	</view>
</template>

<script>
	import {
		mapState
	} from 'vuex';
	export default {

		data() {
			return {
				href_url: "",
			}
		},
		computed: {
			...mapState(['gzhPostList', 'GrayColor'])
		},

		onLoad(options) {
			this.href_url = this.gzhPostList[options.id - 1].href_url
			uni.setNavigationBarTitle({
				title: this.gzhPostList[options.id - 1].title
			})
		}
	}
</script>

<style>

</style>
