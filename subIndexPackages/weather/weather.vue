<template>
	<view class="weather-container" :style="{'-webkit-filter': GrayColor}">
		<public-module></public-module>
		<!-- 自定义navbar -->
		<f-navbar title="今日推荐" fontColor="#262626" bgColor="#fff" :scrollTop="scrollTop" navbarType='5'
			:isShowTransparentTitle="false"></f-navbar>

		<u--image :showLoading="true" :src="ipCard" width="100%" height="250"></u--image>

		<!-- 公众文章 -->
		<view class="hot-resource_content ">
			<view class="hot-resource_content_title p30">
				<view class="title">
					我的公众号 <text>({{gzhPostList.length}}个)</text>
				</view>
				<view class="more" v-if="gzhPostList.length>4">
					更多
				</view>
			</view>
			<view class="hot-resource_content_list">
				<sySwiper :list="gzhPostList" :autoplay="gzhPostList.length>4" width="280rpx" height="140rpx"
					margin="200rpx" @click="goWebViewPage"></sySwiper>
			</view>
		</view>
	</view>
</template>

<script>
	import fNavbar from '@/components/module/f-navbar/f-navbar.vue';
	var QQMapWX = require('@/config/qqmap-wx-jssdk.min.js');
	// 实例化API核心类
	var qqmapsdk = new QQMapWX({
		key: '6DGBZ-GTPR3-CRR3C-YKMWN-YQDTO-YVBTT' // 必填
	});
	import sySwiper from '@/components/module/sy-swiper/sy-swiper.vue'
	import {
		getWeatherInfo,
		getGzhPost,
		getIpCard
	} from '@/config/api.js';
	import {
		mapMutations,
		mapState
	} from 'vuex';
	export default {
		components: {
			fNavbar,
			sySwiper
		},
		data() {
			return {
				scrollTop: 0,
				district: "",
				lives: null,
				gzhPostList: [],
				ipCard: ""
			};
		},
		computed: {
			...mapState(['PrimaryColor', 'userInfo', 'logo', 'GrayColor']),
		},
		onPageScroll(e) {
			this.scrollTop = e.scrollTop;
		},
		onReady() {
			// #ifdef MP-WEIXIN
			// this.getAuthorize()
			// #endif
			this.getGzhPostList()
			this.getIpCard()
		},

		methods: {
			...mapMutations(['setGzhPostList']),
			// 定位授权
			getAuthorize() {
				let that = this
				if (!that.district) {
					uni.authorize({
						scope: 'scope.userLocation',
						success() {
							uni.getLocation({
								type: 'gcj02', //返回可以用于uni.openLocation的经纬度
								altitude: true,
								success: function(res) {
									that.getCityName()
								}
							});
						},
						fail() {
							uni.showModal({
								title: '提示',
								content: '未开启地理位置授权将影响您正常使用小程序',
								confirmText: "授权",
								success: res => {
									if (res.confirm) {
										uni.openSetting()
									} else if (res.cancel) {}
								}
							})
						}
					})
				}
			},
			// 获取当前所在城市 区
			getCityName() {
				let that = this
				uni.getLocation({
					type: 'gcj02',
					geocode: true,
					success: function(res) {
						//逆地址解析  坐标转地址信息
						qqmapsdk.reverseGeocoder({
							//Object格式
							location: {
								latitude: res.latitude,
								longitude: res.longitude
							},
							success: function(res) { //成功后的回调
								const mapdata = res.result.ad_info;
								that.district = mapdata.district;
								let adcode = mapdata.adcode
								that.getCityWeather(that.district, adcode)
							},
							fail: function(error) {
								console.error(error);
							}
						});
					}
				});
			},
			// 获取当前  城市 区 天气
			getCityWeather(district, adcode) {
				let that = this
				let httpData = {
					key: "4aae383e5e058d5f631ffbe9e795811a",
					city: adcode,
				}
				getWeatherInfo({
					params: httpData,
					custom: {
						isFactory: false,
						toast: false
					}
				}).then((res) => {
					that.lives = res.data.data.lives[0]
				}).catch((err) => {})
			},
			getIpCard() {
				let that = this

				// let httpData = {
				// 	title: that.userInfo.nickname ? that.userInfo.nickname : "微信朋友"
				// }
				getIpCard({
					// params: httpData,
					custom: {
						isFactory: false,
						toast: false
					}
				}).then((res) => {
					console.log(res)
					that.ipCard = res.data.imageUrl
				}).catch((err) => {})
			},
			// 获取公众列表
			getGzhPostList() {
				getGzhPost({
					custom: {
						isFactory: false,
						toast: false
					}
				}).then((res) => {
					this.gzhPostList = res.data.list
					this.setGzhPostList(res.data.list)
				}).catch((err) => {})
			},
			// 跳转到webview
			goWebViewPage(index) {
				let id = this.gzhPostList[index].target_id

				uni.navigateTo({
					url: "/subIndexPackages/webview/webview?id=" + id
				})
			}
		}
	}
</script>

<style lang="scss" scoped>
	.hot-resource_content {
		margin: 20upx 0;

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
</style>
