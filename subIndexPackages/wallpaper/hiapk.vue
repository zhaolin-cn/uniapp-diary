<template>
	<view :style="{'-webkit-filter': GrayColor}">
		<!-- 自定义navbar -->
		<f-navbar title="手机壁纸" fontColor="#262626" bgColor="#ffffff"></f-navbar>
		<u-sticky :offset-top="systemInfo.navBarH">
			<view class="my-tabs" style="background:#fff">
				<u-tabs :list="tabList" lineWidth="30" keyName="title" :current="current" :lineColor="PrimaryColor"
					:activeStyle="{
		            color:PrimaryColor,
		            fontWeight: 'bold',
		            transform: 'scale(1.05)'
		        }" :inactiveStyle="{
		            color: '#606266',
		            transform: 'scale(1)'
		        }" itemStyle="padding-left: 15px; padding-right: 15px; height: 44px;" @click="changeTab">
				</u-tabs>
			</view>

		</u-sticky>
		<view class="wallpaper-content">
			<custom-waterfalls-flow ref="waterfallsFlowRef" :value="list" imageKey="image_url" :column="column"
				:columnSpace="1.5" :seat="2" @wapperClick="wapperClick" @imageClick="imageClick" @loaded="loaded">
				<view class="item" v-for="(item,index) in list" :key="index" slot="slot{{index}}">
				</view>
			</custom-waterfalls-flow>
			<uni-load-more :contentText="load.txt" :status="load.status" v-if="!initPage&&list.length">
			</uni-load-more>
		</view>

	</view>
</template>

<script>
	import {
		mapState
	} from 'vuex';
	import fNavbar from '@/components/module/f-navbar/f-navbar.vue';
	import uniLoadMore from "@/components/module/uni-load-more/uni-load-more.vue";
	import customWaterfallsFlow from "@/components/module/custom-waterfalls-flow/custom-waterfalls-flow.vue";
	import base from '@/config/baseUrl';
	import {
		getWallpaperList,
		getWallpaperCateList
	} from "@/config/api.js"
	export default {
		components: {
			fNavbar,
			customWaterfallsFlow,
			uniLoadMore,
		},
		data() {
			return {
				current: 0,
				tabList: [],
				background: "",
				systemInfo: base.systemInfo,
				column: 2,
				list: [],
				page: 1,
				pageSize: 10,
				load: {
					status: 'more',
					txt: {
						contentdown: '加载更多',
						contentrefresh: '正在加载',
						contentnomore: '没有更多数据啦~'
					}
				},
				initPage: true,
				loading: true,
				tab_id: 1,
			};
		},
		computed: {
			...mapState(['PrimaryColor', 'userInfo', 'logo', 'GrayColor']),

		},
		onReachBottom() {
			if (this.load.status == 'noMore' || this.load.status == 'noData' || this.loading) return false;
			this.load.show = true;
			this.load.status = 'loading';
			this.page++;
			this.init();
		},
		onPullDownRefresh() {
			setTimeout(() => {
				this.page++;
				this.init()

			}, 800);
			uni.stopPullDownRefresh();
		},
		onReady() {
			this.getWallpaperCateList()
			this.init()
		},
		methods: {
			changeTab(e) {
				this.current = e.index
				this.tab_id = e.id
				this.list = []
				this.initPage = true;
				this.page = 1;
				this.init()
				this.$refs.waterfallsFlowRef.refresh();
			},
			getWallpaperCateList() {
				let httpData = {
					type: 1
				}
				getWallpaperCateList(httpData).then((res) => {
					this.tabList = res.list
				}).catch((err) => {})
			},
			update() {

				this.tab_id = this.tabList[this.current].id
				this.page = 1;
				this.init();
				// this.$refs.waterfallsFlowRef.refresh();
				uni.stopPullDownRefresh();

			},

			init() {
				let httpData = {
					cate_id: this.tab_id,
					type: 1,
					currentPage: this.page,
					pageSize: this.pageSize,
				}
				getWallpaperList(
					httpData
				).then((res) => {
					const list = res.list
					const count = res.total ? res.total : 0;
					if (this.page == 1) {
						this.list = list;
					} else {
						this.list.push.apply(this.list, list);
					}
					this.load.status = (this.list.length >= count || list.length == 0) ? 'noMore' : 'more';
					if (this.list.length == 0) this.load.status = 'noData';
					this.load.show = this.list.length > 0 ? true : false;
					return this.list;
				}).catch((err) => {
					console.log(err, 'catch')
				})
			},
			loaded() {
				console.log('加载完成')
				this.loading = false;
				this.initPage = false;
			},
			wapperClick(data) {
				uni.navigateTo({
					url: "/subIndexPackages/wallpaper/detail?id=" + data.id + '&w_type=' + data.type_id
				})
			},
			imageClick(data) {
				uni.navigateTo({
					url: "/subIndexPackages/wallpaper/detail?id=" + data.id + '&w_type=' + data.type_id
				})
			}
		}
	}
</script>

<style lang="scss" scoped>
	.wallpaper-content {
		padding: 0 30upx;
		margin: 20upx 0;
	}
</style>
