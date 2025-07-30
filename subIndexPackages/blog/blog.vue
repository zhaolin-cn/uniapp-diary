<template>
	<view class="myblog" :style="{'-webkit-filter': GrayColor}">
		<!-- 公共组件-每个页面必须引入 -->
		<public-module></public-module>
		<f-navbar title="博客" fontColor="#262626" bgColor="#fff"></f-navbar>



		<u-sticky :offset-top="systemInfo.navBarH" zIndex="9999" bgColor="#fff">
			<view class="tab-content">

				<u-tabs :list=" tabList" :lineColor="PrimaryColor" :current="current" :activeStyle="{
				    color: PrimaryColor,
				    fontWeight: 'bold',
				    transform: 'scale(1.05)'
				}" :inactiveStyle="{
				    color: '#606266',
				    transform: 'scale(1)'
				}" itemStyle="padding-left: 15px; padding-right: 15px; height: 34px;" @click="changeTab">
				</u-tabs>
				<u-notice-bar v-if="current==1" bgColor="#fff" color="#E968A8" text="加载时间较长,请耐心等待" mode="link ">
				</u-notice-bar>





			</view>
		</u-sticky>
		<block v-if="current==0">
			<view class="blog-container">
				<view class="swiper-content" style="margin-top: 20upx;">
					<u-swiper :list="bannerList[4]" keyName="image_url" interval="5000"
						:indicatorActiveColor="PrimaryColor" height="160" radius="5" indicator indicatorMode="line"
						circular @click="goPageWithBanner">
					</u-swiper>
				</view>
				<view class="notice-content" style="margin-top: 20upx;" v-if="noticeList">
					<u-notice-bar bgColor="#fff" color="#262626" direction="column" :text="noticeList">
					</u-notice-bar>
				</view>
				<view class="main-content">
					<view class="hot-subject" v-if="subjectList.length">
						<view class="title-more">
							<view class="title">
								热门专题
							</view>
							<view class="more" v-if="subjectList.length>2">
								查看更多
							</view>
						</view>
						<view class="hot-subject-list">
							<view class="hot-subject-list_item" v-for="(v,i) in subjectList" :key="i"
								@click="goSubjectDetailPage(v)">
								<image :src="v.image_url" mode=""></image>
							</view>
						</view>
					</view>
					<view class="all-content">
						<view class="title">
							推荐文章
						</view>
					</view>
					<custom-waterfalls-flow ref="waterfallsFlowRef" :value="list" imageKey="cover" :column="column"
						:columnSpace="1.5" :seat="2" @imageClick="imageClick" @wapperClick="imageClick"
						@loaded="loaded">
						<view class="item" v-for="(item,index) in list" :key="index" slot="slot{{index}}">
							<view class="content">
								<view class="title">{{item.title}}</view>

								<view
									style="display: flex;align-items: center;justify-content: space-between;margin-top:8upx">
									<view class="avatar" :style="{color: item.author_info.authentication==1 ? PrimaryColor
										: '' }" style="display: flex;align-items: center;justify-content: space-between;">
										<image style="width: 40upx;height: 40upx;border-radius: 50%;margin-right: 4upx;"
											:src="item.author_info.avatar" mode="widthFix">
										</image>{{item.author_info.nickname | ellipsis}}
									</view>
									<view class="money" v-if="item.integral"
										style="display: flex;align-items: center;justify-content: space-between;color:#FFC707;">
										<image style="width: 30upx;height: 30upx;"
											src="https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1665841959090.png"
											mode="widthFix">
										</image>消耗{{item.integral}}金币
									</view>
								</view>
								<view style="margin: 0 0 8rpx 0;" v-if="item.label_title">
									<text class="label" v-for="(v,i) in item.label_title.split(',')"
										:key="i">{{v}}</text>
								</view>
								<view class="card"
									style="display: flex;align-items: center;justify-content: space-between;vertical-align: middle;font-size: 22rpx;margin-top: 18upx;color:#7A7E83">
									<view class=" u-flex">
										<u-icon
											name="https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1672152081161.png"
											color="#999999" size="16"></u-icon>
										<text style="margin-left: 6upx;">{{item.views_count}}</text>
									</view>
									<view class="u-flex">
										<u-icon
											name="https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1672238539120.png"
											color="#999999" size="16"></u-icon>
										<text style="margin-left: 6upx;">{{item.like_count}}</text>
									</view>
									<view class="u-flex" style="margin: 0 24rpx;">
										<u-icon
											name="https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1672152162009.png"
											color="#999999" size="16"></u-icon>
										<text style="margin-left: 6upx;">{{item.comment_count}}</text>
									</view>
								</view>
								<!-- <view class="shop-name"> {{$getFormatMsgTime(item.createTime)}}</view> -->
							</view>
						</view>
					</custom-waterfalls-flow>
					<uni-load-more :contentText="load.txt" :status="load.status" v-if="!initPage&&list.length">
					</uni-load-more>
				</view>

			</view>

		</block>
		<block v-if="current==1">
			<view class="moyu-image">
				<image :src="muYuimage" mode=""></image>
			</view>
		</block>
		<block v-if="current==2">
			<sixtySeconds :data="sixtySecondData" />
		</block>
		<block v-if="current==3">
			<history :data="historyData" />
		</block>
		<block v-if="current==5">

		</block>
		<block v-if="current==6">
			<u-empty text="暂无数据" marginTop="50%">
			</u-empty>
		</block>


		<modal custom :show="visible">
			<view class="attendance-modal">
				<view class="modal-header logo">
					<image class="modal-header" :src="setting.logo" mode="widthFix"></image>
				</view>
				<view
					class="modal-content d-flex align-items-center just-content-center flex-column font-size-sm text-color-base">
					<view>{{signTitle}}</view>
					<view></view>
				</view>
				<view class="d-flex align-items-center just-content-center">
					<u-button color="#262626" class="btn" @click="visible=false">我知道了</u-button>
					<u-button class="btn" @click="lookAd" v-show="showAd">观看广告</u-button>
				</view>
			</view>
		</modal>
	</view>
</template>

<script>
	let videoAd = null;
	import {
		mapState,
		mapMutations
	} from 'vuex';
	import fNavbar from '@/components/module/f-navbar/f-navbar';
	import modal from '@/components/module/modal/modal';
	import sixtySeconds from "./components/sixty-seconds/sixty-seconds.vue"
	import history from "./components/history/history.vue"
	import base from '@/config/baseUrl';
	import customWaterfallsFlow from "./components/custom-waterfalls-flow/custom-waterfalls-flow.vue";
	import uniLoadMore from "./components/uni-load-more/uni-load-more.vue";
	import {
		getSixtySeconds,
		getHistory,
		getPostList,
		getMoYu,
		getUserInfo,
		getIntegralAdd,
		getIntegralSub,
		postNoticeList
	} from "@/config/api.js"
	export default {
		components: {
			fNavbar,
			modal,
			sixtySeconds,
			history,
			customWaterfallsFlow,
			uniLoadMore,
		},
		computed: {
			...mapState(['PrimaryColor', 'userInfo', 'setting', 'bannerList', 'GrayColor']),
			freeSpecsButtonBackground() {
				return this.$u.colorToRgba(this.$u.rgbToHex(this.PrimaryColor), 0.75)
			},
		},
		data() {
			return {
				systemInfo: base.systemInfo,
				visible: false,
				showAd: false,
				current: 0,
				muYuimage: "",
				signTitle: "待开发",
				sixtySecondData: {
					data: {},
					time: [],
					name: ""
				},
				historyData: [],
				noticeList: [],
				tabList: [{
						name: '博客',
					}, {
						name: '摸鱼日历'
					}, {
						name: '60秒懂世界'
					}, {
						name: '历史上的今天'
					},
					{
						name: '代码笔记'
					}
				],
				subjectList: [{
					image_url: 'https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1666367375763.jpg'
				}, {
					image_url: 'https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1666367484172.png',
				}],
				column: 2,
				list: [],
				page: 1,
				pageSize: 8,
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

			}
		},
		onReachBottom() {
			switch (this.current) {
				case 0:
					if (this.load.status == 'noMore' || this.load.status == 'noData' || this.loading) return false;
					this.load.show = true;
					this.load.status = 'loading';
					this.page++;
					this.init();
					break;
			}
		},
		onPullDownRefresh() {
			this.update();
		},
		onReady() {
			this.update();
		},
		methods: {
			...mapMutations(['setLoginPopupShow', 'setUserInfo']),
			onJump(url) {
				uni.navigateTo({
					url: url
				})
			},
			// 打开登录弹窗
			openLogin() {
				this.setLoginPopupShow(true)
			},
			// tab 切换
			changeTab(e) {
				this.current = e.index
				switch (this.current) {
					case 0:
						// this.update();
						break;
					case 1:
						this.getMoYu();
						break;
					case 2:
						this.getSixtySeconds();
						break;
					case 3:
						this.getHistory();
						break;
				}
			},
			// 60秒懂世界
			getSixtySeconds() {
				let that = this
				getSixtySeconds({
					custom: {
						isFactory: false
					}
				}).then((res) => {
					that.sixtySecondData = res.data
					uni.stopPullDownRefresh();

				}).catch((err) => {})
			},
			// 摸鱼
			getMoYu() {
				let that = this
				getMoYu({
					custom: {
						isFactory: false
					}
				}).then((res) => {
					that.muYuimage = res.data.imageUrl
					uni.stopPullDownRefresh();

				}).catch((err) => {})
			},
			// 历史上的今天
			getHistory() {
				let that = this
				getHistory({
					custom: {
						isFactory: false
					}
				}).then((res) => {
					that.historyData = res.data.content
					uni.stopPullDownRefresh();

				}).catch((err) => {})
			},
			// 公告
			postNoticeList() {
				let that = this
				let httpData = {
					type: 2
				}
				postNoticeList(httpData).then((res) => {
					let list = res.list
					list.forEach((ele) => {
						that.noticeList.push(ele.title)
					})
				}).catch((err) => {})
			},
			// 跳转到专题
			goSubjectDetailPage(v) {
				uni.navigateTo({
					url: '/subBlogPackages/subject/subject'
				})
				// this.visible = true
			},
			// 更新列表
			async update() {
				this.page = 1;
				await this.init();
				await this.postNoticeList()
				this.$refs.waterfallsFlowRef.refresh();
				uni.stopPullDownRefresh();
			},
			// 获取博客文章
			init() {
				this.loading = true;
				let httpData = {
					status: 1,
					currentPage: this.page,
					pageSize: this.pageSize,
				}
				getPostList(httpData).then((res) => {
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
				}).catch((err) => {})


			},
			// 文章列表加载完成
			loaded() {
				console.log('加载完成')
				this.loading = false;
				this.initPage = false;
			},
			// 点击博客文章
			imageClick(data) {
				if (!this.userInfo.token) {
					this.openLogin()
				} else {
					console.log(data)
					this.$set(data, 'views_count', data.views_count + 1)
					uni.navigateTo({
						url: '/subBlogPackages/blog-detail/blog-detail?id=' + data.id + '&title=' +
							data
							.title
					})

				}
			}

		},
	}
</script>
<style lang="scss" scoped>
	.content {
		padding: 16rpx;

		.title {
			font-size: 26upx;
			color: #262626;
		}

		.avatar {
			font-size: 22upx;
		}

		.money {
			color: #606266;
			margin-top: 8rpx;
			font-size: 20upx;
			margin: 14upx 0;
		}

		.label {
			background-color: #262626;
			color: #fff;
			font-size: 20rpx;
			padding: 6rpx 8rpx;
			margin: 8upx 8upx 0 0;
			border-radius: 4upx;
		}

		.shop-name {
			font-size: 20rpx;
			color: #7A7E83;
			margin-top: 10upx;
		}
	}


	.blog-container {
		padding: 0 30upx;

		.swiper-content {
			width: 100%;
			height: 100%;

			.u-swiper__wrapper__item {
				height: 100%;
			}
		}


	}

	.moyu-image {
		width: 100vw;
		height: 80vh;
		padding: 20upx;

		image {
			width: 100%;
			height: 100%;
		}
	}
</style>
