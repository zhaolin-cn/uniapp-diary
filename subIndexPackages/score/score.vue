<template>
	<view :style="{'-webkit-filter': GrayColor}">
		<!-- 自定义navbar -->
		<f-navbar title="我的M币" fontColor="#262626" bgColor="#ffffff"></f-navbar>
		<view class="p30">

			<u-empty text="暂无M币" marginTop="50%" mode="data" icon="http://cdn.uviewui.com/uview/empty/data.png">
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
