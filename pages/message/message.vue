<template>
	<view :style="{'-webkit-filter': GrayColor}">
		<!-- 自定义navbar -->
		<f-navbar title="消息" fontColor="#262626" bgColor="#fff" navbarType="4"></f-navbar>
		<view class="p30">

			<u-empty text="暂无消息" marginTop="50%" mode="message" icon="http://cdn.uviewui.com/uview/empty/message.png">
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
			...mapState(['PrimaryColor', 'userInfo', 'setting', 'GrayColor']),

		},
	}
</script>

<style lang="scss">

</style>
