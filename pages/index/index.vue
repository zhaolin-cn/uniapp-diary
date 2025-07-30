<template>
	<view class="index-container" :style="{'-webkit-filter': GrayColor}">
		<!-- <public-module></public-module> -->
		<!-- 自定义navbar -->
		<f-navbar fontColor="#262626" navbarType="3" :logoAvatar="true">
			<block class="tab_list" slot="tab">

			<!-- 	<u-tabs :list="list4" lineWidth="30" :current="current" :lineColor="PrimaryColor" :activeStyle="{
		            color: PrimaryColor,
		            fontWeight: 'bold',
		            transform: 'scale(1.05)'
		        }" :inactiveStyle="{
		            color: '#606266',
		            transform: 'scale(1)'
		        }" itemStyle="padding-left: 15px; padding-right: 15px; height: 34px;" @click="changeTab">
				</u-tabs> -->
			</block>
		</f-navbar>
		<view class="content">
			<template>
				<u-notice-bar :text="text" v-if="text" bgColor="#fff" color="#262626" mode="closable"
					@click="wapperClick">
				</u-notice-bar>
				<!-- 日历 轮播图 搜索框 -->
				<view class="date-swiper-search p30">
					<view class="date-search">
						<view class="date radius-10" @click="goWeatherPage">
							<image :src="dataBgImg" mode="widthFix"></image>
							<view class="text-week">
								<text class="text">{{day}}</text>
								<view class="week">{{week}}</view>
							</view>
						</view>
						<view class="search radius-10" @click="goSearchPage">
							<image class="icon-search"
								src="https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1665844137555.png"
								mode="widthFix"></image>
						</view>
					</view>
					<view class="swiper">
						<u-swiper :list="bannerList" keyName="image_url" interval="5000"
							:indicatorActiveColor="PrimaryColor" height="150" radius="5" indicator indicatorMode="line"
							circular @click="goPageWithBanner($event,1)">
						</u-swiper>
					</view>
				</view>
				<!-- 金刚区 -->
				<view class="cate_content p30">
					<view class="cate_content_list">
						<view class="cate_content_list_item" v-for="(v,i) in  cateList" :key="i"
							@click="goSubPackagesPage(v)">
							<view class="image">
								<image :src="v.image_url" mode="widthFix"></image>
								<image class="icon" v-if="v.iconText=='Hot'"
									src="https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1671695929987.png"
									mode=""></image>
								<image class="icon" v-if="v.iconText=='New'"
									src="https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1671696005849.png"
									mode=""></image>
							</view>


							<view class="cate_content_list_item_text">
								{{v.title}}
							</view>
						</view>
					</view>
				</view>

				<!-- 活动 -->
				<view class="hot-resource_content p30">
					<view class="hot-resource_content_title">
						<view class="title">
							福利活动
						</view>

					</view>
					<view class="hot-activity_list ">
						<view class="hot-activity_list_item" v-for="(item,index) in activityList" :key="index"
							:style="{ backgroundImage: `url(${item.url})` }" @click="goActivityPage(index)">

							<!-- <text class="hot-activity_list_item_btn">
								{{item.btnName}}
							</text> -->
						</view>
					</view>
				</view>
				<!-- 快捷入口 -->
				<view class="hot-resource_content ">
					<view class="hot-resource_content_title p30">
						<view class="title">
							快捷入口
						</view>
					</view>
					<view class="hot-resource_content_list">
						<sySwiper :list="fastBannerList" @click="goPage"></sySwiper>
					</view>
				</view>
				<!-- 工具 -->
				<view class="ad-banner" style="margin:20upx 30upx;">
					<!-- <u-swiper :list="bannerList[2]" keyName="image_url" :indicatorActiveColor="PrimaryColor"
						height="100" radius="5" indicator indicatorMode="line" interval="8000" circular
						@click="goPageWithBanner($event,2)">
					</u-swiper> -->
				</view>
			</template>
			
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
	import sySwiper from '@/components/module/sy-swiper/sy-swiper.vue'
	import modal from '@/components/module/modal/modal'
	import attention from '@/components/module/attention/attention.vue'
	import {
		mapState,
		mapMutations
	} from 'vuex';
	import {
		getBannerList,
		getCateList,
		getUserInfo,
		getSetting,
		postAttentionList,
		postNoticeList
	} from "@/config/api.js"
	export default {
		components: {
			fNavbar,
			sySwiper,
			modal,
			attention
		},
		data() {
			return {
				current: 1,
				visible: false,
				keyWord: "",
				list4: [{
					name: '收藏'
				}, {
					name: '推荐',
				}],
				attentionList: [],
				activeStyle: {
					color: '#262626',
					fontWeight: 'bold',
					transform: 'scale(1.05)'
				},
				inactiveStyle: {
					color: '#606266',
					transform: 'scale(1)'
				},
				text: '',
				notice: {},
				activityList: [{
						id: 1,
						btnName: "赚M币",
						url: "https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1665895734230.png"
					},
					{
						id: 2,
						btnName: "M币兑换",
						url: "https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1665897348026.png"
					}
				],
				dataBgImg:"https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1665895734230.png"
			}
		},
		computed: {
			...mapState(['PrimaryColor', 'userInfo', 'setting', 'bannerList', 'cateList', 'GrayColor','fastBannerList']),
			// 日期  日
			day() {
				let date = new Date();
				return date.getDate();
			},
			week() {
				let week = new Date().getDay();
				switch (week) {
					case 1:
						week = "星期一";
						break;
					case 2:
						week = "星期二";
						break;
					case 3:
						week = "星期三";
						break;
					case 4:
						week = "星期四";
						break;
					case 5:
						week = "星期五";
						break;
					case 6:
						week = "星期六";
						break;
					case 0:
						week = "星期日";
						break;
				}
				return week
			},

		},
		onReady() {
			// this.postNoticeList()
		},
		onShow() {
			this.getSetting()

			// if (this.userInfo.id) {
			// 	this.getUserInfo()
			// }

			// this.getBannerList()
			// this.getCateList()
		},
		onPullDownRefresh() {
			setTimeout(() => {
				if (this.userInfo.id) {
					this.getUserInfo()
					this.postAttentionList()
				}
				this.getBannerList()
				this.getCateList()

			}, 800);

		},
		methods: {
			...mapMutations(['setLoginPopupShow', 'setBannerList', 'setCateList', 'setOpenGray', 'setUserInfo',
				'setSetting'
			]),
			changeTab(e) {
				this.current = e.index
				if (this.userInfo && this.current == 0 && this.userInfo.id) {

					this.postAttentionList()

				}
			},
			onJump(url) {
				uni.navigateTo({
					url: url
				})
			},
			// 跳转前判断登录
			onTokenJump(url) {
				this.judgeLogin(() => {
					uni.navigateTo({
						url: url
					});
				});
			},
			openLogin() {
				this.judgeLogin()
			},
			getUserInfo() {
				let that = this
				let httpData = {
					id: that.userInfo.id
				}
				getUserInfo({
					params: httpData,
					custom: {
						load: false,
						isFactory: false
					}
				}).then((res) => {
					let userInfo = {
						...res.data.data,
						token: true, //token用于判断是否登录
					}
					that.setUserInfo(userInfo)
				}).catch((err) => {})
			},
			postNoticeList() {
				let that = this
				let httpData = {
					type: 9
				}
				postNoticeList(httpData).then((res) => {
					// conosle.log(res)
					that.text = res.list[0].title
					that.notice = res.list[0]
				}).catch((err) => {})
			},
			getBannerList() {
				let that = this
				let httpData = {
					status: 1
				}
				getBannerList({
					params: httpData,
					custom: {
						load: false,
						isFactory: false
					}
				}).then((res) => {
					that.setBannerList(res.data.list)
					uni.stopPullDownRefresh();
				}).catch((err) => {})
			},
			getCateList() {
				let that = this
				let httpData = {
					status: 1
				}
				getCateList({
					params: httpData,
					custom: {
						load: false,
						isFactory: false
					}
				}).then((res) => {
					that.setCateList(res.data.list)
					uni.stopPullDownRefresh();
				}).catch((err) => {})
			},
			getSetting() {
				let that = this
				getSetting({
					custom: {
						isFactory: false,
						load: false
					}
				}).then((res) => {
					that.setSetting(res.data)
					if (res.data.open_gray == 2) {
						that.setOpenGray('grayscale(.95)')
					} else {
						that.setOpenGray('grayscale(0)')
					}
				}).catch((err) => {})
			},
			postAttentionList() {
				let that = this
				let httpData = {
					userId: that.userInfo.id
				}
				postAttentionList(
					httpData
				).then((res) => {
					console.log(res)
					that.attentionList = res.list
				}).catch((err) => {})
			},
			goDetailsPage(v) {
				uni.navigateTo({
					url: "/subClassifyPackages/details/details?id=" + v.id + '&cover=' + v.cover + '&remark=' + v
						.remark + '&title=' + v
						.title
				})
				this.$set(v, 'views_count', v.views_count + 1)
			},
			// 去消息页面
			goMessagePage() {
				uni.showToast({
					title: "消息",
					icon: "none"
				})
			},
			goWeatherPage() {
				uni.navigateTo({
					url: "/subIndexPackages/weather/weather"
				})
			},
			goPageWithBanner(e, type) {


				if (!this.userInfo.token) {
					this.onTokenJump()
					return
				}
				if (type == 1) {
					if (this.bannerList[0][e].target_id && this.bannerList[0][e].link_url) {
						uni.navigateTo({
							url: `${this.bannerList[0][e].link_url}?id=` + this.bannerList[0][e].target_id +
								'&type=' + 1
						})
					} else {
						uni.navigateTo({
							url: `${this.bannerList[0][e].link_url}`
						})
					}
				} else {
					if (this.bannerList[2][e].link_url) {
						console.log(this.bannerList[2][e].link_url)
						uni.navigateTo({
							url: this.bannerList[2][e].link_url
						})
					}
				}
			},

			goActivityPage(index) {
				if (index == 0) {
					uni.navigateTo({
						url: "/subIndexPackages/sign-in/sign-in"
					})
				} else {
					uni.navigateTo({
						url: "/subIndexPackages/score/score"
					})
				}
			},
			goSearchPage() {
				uni.navigateTo({
					url: "/subIndexPackages/search/search"
				})
			},
			goPage(index) {

				let url = this.bannerList[1][index].link_url
				if (url !== "") {
					uni.navigateTo({
						url
					})
				}
			},
			goSubPackagesPage(item) {
				if (item.url) {
					if (item.switch) {
						uni.switchTab({
							url: item.url
						})
					} else {
						uni.navigateTo({
							url: item.url
						})
					}
				} else {
					this.visible = true
				}
			},
			wapperClick() {
				uni.navigateTo({
					url: this.notice.link_url
				})
			},
		}
	}
</script>
<style lang="scss" scoped>
	/**日期 轮播图 搜索**/
	.date-swiper-search {
		height: 150px;
		display: flex;
		overflow: hidden;

		.date-search {
			width: 90px;
			margin-right: 10px;
			height: 140px;

			.date {
				position: relative;
				height: 110px;
				background-size: cover;
				margin-bottom: 10px;
				color: #fff;
				text-align: center;
				overflow: hidden;
				border-radius: 10upx;

				image {

					width: 100%;
					height: 100%;
				}

				.text-week {
					position: absolute;
					left: 50%;
					transform: translateX(-50%);
					top: 20px;
					font-family: 'SY_Tiger';
					font-size: 30px;
					z-index: 99;

					.week {
						font-family: 'Aa';
						font-size: 24upx;
						padding-top: 40rpx;
					}
				}

			}

			.search {
				height: 30px;
				background: #e6e6e6;
				text-align: center;
				border-radius: 10upx;

				.icon-search {
					display: inline-block;
					width: 15px;
					height: 15px;
					margin: 15upx auto;

				}
			}
		}

		.swiper {
			width: 100%;
			height: 100%;

			.u-swiper__wrapper__item {
				height: 100%;
			}
		}
	}

	/**热门资源**/
	.hot-resource_content {
		margin: 20upx 0 40upx 0;

		&_title {
			display: flex;
			justify-content: space-between;
			align-items: center;

			.title {
				font-size: 28rpx;
				color: #262626;

				text {
					font-size: 22upx;
					font-weight: normal;
					margin-left: 20upx;
					color: #999999;
				}
			}

			.more {
				font-size: 22upx;
			}
		}
	}

	.hot-resource_content_list {
		margin-top: 20upx;
		padding-left: 30upx;
	}

	.hot-activity_list {
		display: flex;
		justify-content: space-between;
		width: 100%;
		height: 200upx;
		margin-top: 20upx;

		&_item {
			position: relative;
			width: 49%;
			height: 100%;
			background-size: cover;
			background-repeat: no-repeat;
			border-radius: 10upx;

			&_btn {
				position: absolute;
				right: 10upx;
				top: 10upx;
				background: #262626;
				color: #ffffff;
				font-size: 22upx;
				padding: 6upx 10upx;
			}

			.day,
			.score {
				font-size: 24upx;
				line-height: 300upx;
				color: #ffffff;
				text-align: center;
				font-family: 'SY_Tiger';

				text {

					font-size: 60upx;
					margin: 0 4upx;
				}
			}
		}
	}
</style>
