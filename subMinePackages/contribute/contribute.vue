<template>
	<view :style="{'-webkit-filter': GrayColor}">
		<!-- 自定义navbar -->
		<f-navbar title="作品投稿" fontColor="#262626" bgColor="#ffffff"></f-navbar>
		<u-sticky :offset-top="0">
			<view class="my-tabs" style="background: #fff;">
				<u-tabs :list="cateCodeList" :scrollable="false" lineWidth="30" keyName="name" :current="current"
					lineColor="#262626" :activeStyle="{
		            color: '#303133',
		            fontWeight: 'bold',
		            transform: 'scale(1.05)'
		        }" :inactiveStyle="{
		            color: '#606266',
		            transform: 'scale(1)'
		        }" itemStyle="padding-left: 15px; padding-right: 15px; height: 34px;" @click="changeTab">
				</u-tabs>
			</view>

		</u-sticky>
		<view class="p30">

			<u-empty text="暂无作品" marginTop="50%">
			</u-empty>
		</view>
	</view>
</template>

<script>
	import fNavbar from '@/components/module/f-navbar/f-navbar.vue';
	import base from '@/config/baseUrl';
	import {
		mapState
	} from 'vuex';
	export default {
		components: {
			fNavbar
		},
		data() {
			return {
				current: 0,
				systemInfo: base.systemInfo,
				cateCodeList: [{
					name: '壁纸',

				}, {
					name: '文章',
					disabled: true

				}]
			}
		},
		computed: {
			...mapState(['PrimaryColor', 'userInfo', 'logo', 'GrayColor']),

		},
		methods: {
			changeTab(e) {
				this.current = e.index
				console.log(e.index)
			}
		}


	}
</script>

<style lang="scss">

</style>
