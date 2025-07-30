<template>
	<view class="wallpaper-container" :style="{'-webkit-filter': GrayColor}">
		<public-module></public-module>
		<!-- 自定义navbar -->
		<f-navbar title="壁纸" :fontColor="PrimaryColor" :bgColor="WhiteColor" :scrollTop="scrollTop" navbarType='5'
			:isShowLeft="true" :isShowTransparentTitle="false"></f-navbar>
		<u-swiper :list="bannerList[3]" keyName="image_url" :indicatorActiveColor="PrimaryColor" height="280" radius="0"
			indicator indicatorMode="line" circular></u-swiper>
		<view class="notice-content" style="margin: 20upx 30upx" v-if="noticeList">
			<u-notice-bar bgColor="#fff" color="#262626" direction="column" :text="noticeList">
			</u-notice-bar>
		</view>
		<view class="cate_content p30">
			<view class="cate_content_list">
				<view class="cate_content_list_item" v-for="(v,i) in  cateList[1]" :key="i"
					@click="goSubPackagesPage(v)">
					<view class="image">
						<image :src="v.image_url" mode="widthFix"></image>
						<image class="icon" v-if="v.iconText=='Hot'"
							src="https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1671695929987.png" mode="">
						</image>
						<image class="icon" v-if="v.iconText=='New'"
							src="https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1671696005849.png" mode="">
						</image>
					</view>


					<view class="cate_content_list_item_text">
						{{v.title}}
					</view>
				</view>
			</view>
		</view>
		<view class="wallpaper-content">
			<view class="hot-subject">
				<view class="title-more">
					<view class="title">
						热门主题
					</view>
					<view class="more" v-if="subjectList.length>3">
						查看更多
					</view>
				</view>
				<view class="hot-subject-list">
					<view class="hot-subject-list_item" v-for="(v,i) in subjectList" :key="i"
						@click="goSubjectDetailPage">
						<image :src="v.cover" mode=""></image>
					</view>
				</view>
			</view>
		</view>

		<u-sticky :offset-top="systemInfo.navBarH">
			<view :style="{background: background}" class="my-tabs">
				<u-tabs :list="tabList" lineWidth="30" keyName="title" :current="current" :lineColor="PrimaryColor"
					:activeStyle="{
		            color: PrimaryColor,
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
				:columnSpace="1.5" :seat="2" @wapperClick="imageClick" @imageClick="imageClick" @loaded="loaded">
				<view class="item" v-for="(item,index) in list" :key="index" slot="slot{{index}}">
				</view>
			</custom-waterfalls-flow>
			<uni-load-more :contentText="load.txt" :status="load.status" v-if="!initPage&&list.length">
			</uni-load-more>
		</view>

		<modal custom :show="visible">
			<view class="attendance-modal">
				<view class="modal-header logo">
					<image class="modal-header" :src="setting.logo" mode="widthFix"></image>
				</view>
				<view
					class="modal-content d-flex align-items-center just-content-center flex-column font-size-sm text-color-base">
					<view>待开发</view>
					<view></view>
				</view>
				<view class="d-flex align-items-center just-content-center">
					<u-button color="#262626" class="btn" @tap="visible=false">我知道了</u-button>
				</view>
			</view>
		</modal>
	</view>
</template>

<script>
	import fNavbar from '@/components/module/f-navbar/f-navbar.vue';
	import uniLoadMore from "@/components/module/uni-load-more/uni-load-more.vue";
	import customWaterfallsFlow from "@/components/module/custom-waterfalls-flow/custom-waterfalls-flow.vue";
	import modal from '@/components/module/modal/modal';
	import base from '@/config/baseUrl';
	import {
		mapMutations,
		mapState
	} from 'vuex';
	import {
		getHiapkSubjectList,
		getWallpaperList,
		getWallpaperCateList,
		postNoticeList
	} from "@/config/api.js"
	export default {
		components: {
			fNavbar,
			customWaterfallsFlow,
			uniLoadMore,
			modal
		},
		data() {
			return {
				scrollTop: 0,
				current: 0,
				visible: false,
				background: "",
				systemInfo: base.systemInfo,
				tab_id: 1,
				tabList: [],
				subjectList: [],
				noticeList: [],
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
			};
		},
		computed: {
			...mapState(['bannerList', 'PrimaryColor', 'WhiteColor', 'setting', 'cateList', 'GrayColor'])
		},
		onReachBottom() {
			if (this.load.status == 'noMore' || this.load.status == 'noData' || this.loading) return false;
			this.load.show = true;
			this.load.status = 'loading';
			this.page++;
			this.init();
		},
		onPageScroll(e) {
			if (e.scrollTop >= this.systemInfo.navBarH) {
				this.background = "#fff"
			} else {
				this.background = ""
			}
			this.scrollTop = e.scrollTop;
		},
		onPullDownRefresh() {
			setTimeout(() => {
				this.page++;
				this.init()

			}, 800);
			uni.stopPullDownRefresh();
		},
		onReady() {
			this.getHiapkSubjectList()
			this.postNoticeList()
			this.getWallpaperCateList()
			this.init()
		},
		methods: {
			goSubjectDetailPage() {
				this.visible = true
			},
			goSubPackagesPage(v) {
				if (!v.url) {
					this.visible = true
					return
				}
				uni.navigateTo({
					url: v.url
				})

			},
			changeTab(e) {
				this.current = e.inde
				this.tab_id = e.id
				this.initPage = true;
				this.list = []
				this.page = 1;
				this.init()
				this.$refs.waterfallsFlowRef.refresh();
			},
			getWallpaperCateList() {
				getWallpaperCateList().then((res) => {
					this.tabList = res.list
				}).catch((err) => {})
			},
			getHiapkSubjectList() {
				let that = this
				let httpData = {
					status: 1
				}
				getHiapkSubjectList(httpData).then((res) => {

					that.subjectList = res.list
				}).catch((err) => {})
			},
			postNoticeList() {
				let that = this
				let httpData = {
					type: 1
				}
				postNoticeList(httpData).then((res) => {
					let list = res.list
					list.forEach((ele) => {
						that.noticeList.push(ele.title)
					})
				}).catch((err) => {})
			},
			update() {

				this.tab_id = 1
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

	.my-tabs {
		transition: all .4s ease-in;
	}
</style>
