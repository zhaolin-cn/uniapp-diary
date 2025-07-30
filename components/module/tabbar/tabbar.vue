<template>
	<view class="cu-tabbar-height">
		<view class="cu-bar tabbar bg-white foot">
			<block v-for="v,k in tablist" :key="k">
				<view v-if="v.isbulge" class="action  add-action" :class="tabbarIndex==k?'text-cyan':''"
					@click="tabbarItemClick(v,k)">
					<view class="cu-btn cuIcon-cu-image center">
						<image :src="tabbarIndex==k?v.selectedIconPath:v.iconPath"></image>
					</view>
					<!-- <text style="font-size: 24upx;">{{v.text}}</text> 想这里显示文本就把注释去掉-->
				</view>
				<view class="action " v-else :class="tabbarIndex==k?'text-cyan':''" @click="tabbarItemClick(v,k)">
					<view class="cuIcon-cu-image">
						<image :src="tabbarIndex==k?v.selectedIconPath:v.iconPath">
						</image>
					</view>
					<text style="font-size: 24upx;">{{v.text}}</text>
				</view>
			</block>
		</view>
	</view>
</template>

<script>
	export default {
		name: "tabbar",
		props: ["index"],
		data() {
			return {
				tabbarIndex: 0,
				show: false,
				tablist: [{
						"pagePath": "/pages/index/index",
						isbulge: false,
						"iconPath": "https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/index.png",
						"selectedIconPath": "https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/index_a.png",
						"text": "首页"
					},
					{
						"pagePath": "/pages/classify/classify",
						isbulge: false,
						"iconPath": "https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/resource.png",
						"selectedIconPath": "https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/resource_a.png",
						"text": "专栏"
					},
					{
						"pagePath": "/pages/blog/blog",
						isbulge: true,
						"iconPath": "https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/add.png",
						"selectedIconPath": "https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/add.png",
						"text": ""
					},
					{
						"pagePath": "/pages/message/message",
						isbulge: false,
						"iconPath": "https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/message.png",
						"selectedIconPath": "https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/message_a.png",
						"text": "消息"
					},
					{
						"pagePath": "/pages/mine/mine",
						isbulge: false,
						"iconPath": "https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/mine.png",
						"selectedIconPath": "https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/mine_a.png",
						"text": "我的"
					}
				]
			};
		},
		mounted() {
			this.tabbarIndex = this.index
			uni.hideTabBar()
		},
		methods: {
			tabbarItemClick(v, k) {
				this.$emit("update")
				uni.switchTab({
					url: v.pagePath
				})
			},
		}
	}
</script>

<style lang="scss" scoped>
	/* 引入相应的样式 */
	@import './tabbar.css';
</style>
