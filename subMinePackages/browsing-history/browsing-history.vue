<template>
	<view :style="{'-webkit-filter': GrayColor}">
		<!-- 自定义navbar -->
		<f-navbar title="浏览历史" fontColor="#262626" bgColor="#ffffff"></f-navbar>
		<view class="p30">

			<u-empty text="暂无记录" marginTop="50%" mode="history" icon="http://cdn.uviewui.com/uview/empty/history.png">
			</u-empty>
		</view>
	</view>
</template>

<script>
	import {
		mapState
	} from 'vuex';
	import fNavbar from '@/components/module/f-navbar/f-navbar.vue';
	export default {
		components: {
			fNavbar
		},
		data() {
			return {

			};
		},
		computed: {
			...mapState(['PrimaryColor', 'userInfo', 'logo', 'GrayColor']),

		},
	}
</script>

<style lang="scss">

</style>
