<template>
	<view :style="{'-webkit-filter': GrayColor}">
		<!-- 自定义navbar -->
		<f-navbar title="联系作者" fontColor="#262626" bgColor="#ffffff"></f-navbar>
		<image :src="setting.auther_wx" mode="widthFix" @click="savePhoto(setting.auther_wx)"></image>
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
		methods: {
			savePhoto(photoImg) {
				let imgsArray = [];
				imgsArray[0] = photoImg;
				uni.previewImage({
					current: 0,
					urls: imgsArray
				})
			}
		}
	}
</script>

<style lang="scss" scoped>
	image {
		margin: 50upx auto;
	}
</style>
