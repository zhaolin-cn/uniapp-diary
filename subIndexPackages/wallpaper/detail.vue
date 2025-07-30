<template>
	<view class="detail-container" :style="{'-webkit-filter': GrayColor}">
		<public-module></public-module>
		<!-- 自定义navbar -->
		<!-- <f-navbar bgColor="transparent" navbarType='5' :isShowLeft="true" :isShowTransparentTitle="false"></f-navbar> -->
		<view class="image-url" v-if="item.image_url&&w_type==1" :style="{ backgroundImage: `url(${item.image_url})` }">
		</view>
		<view class="avatar" v-if="item.image_url&&w_type==2" :style="{ backgroundImage: `url(${item.image_url})` }">
		</view>


		<view class="bottom" :class="cssTran ? 'closeCss' : 'openCss'">
			<!-- 			<view class="num">{{indexCurrent}} / {{detail.images.length}}</view> -->
			<view class="nav-box">
				<view class="nav-tab" @click="backClick">
					<u-icon name="/static/icon/back.png" :size="20"></u-icon>
					<text>返回</text>
				</view>
				<!-- <view class="nav-tab" @click="collectClick()">
					<u-icon :name="isColl?'/static/icon/coll_art.png':'/static/icon/coll.png'" :size="20"></u-icon>
					<text>{{isColl?'已收藏':'收藏'}}</text>
				</view> -->
				<view class="nav-tab" @click="savePhoto(item.image_url)">
					<u-icon name="/static/icon/duihuan.png" :size="20"></u-icon>
					<text>下载</text>
				</view>
				<!-- 			<view class="nav-tab" @click="zanClick(isZan)">
					<u-icon :name="isZan?'/static/icon/zan_art.png':'/static/icon/zan.png'" :size="isZan?20:20">
					</u-icon>
					<text>{{isZan?'已点赞':'点赞'}}</text>
				</view> -->
				<view class="nav-tab" @click="share">
					<u-icon name="/static/icon/shares.png" :size="20"></u-icon>
					<text>分享</text>
					<button open-type="share"
						style="position: absolute;top: 0;left: 0;width: 100%;height: 100%;opacity: 0;"></button>
				</view>
			</view>
		</view>
		<modal custom :show="visible">
			<view class="attendance-modal">
				<view class="modal-header logo">
					<image class="modal-header" :src="logo" mode="widthFix"></image>
				</view>
				<view
					class="modal-content d-flex align-items-center just-content-center flex-column font-size-sm text-color-base">
					<view>{{signTitle}}</view>
					<view></view>
				</view>
				<view class="d-flex align-items-center just-content-center">
					<u-button color="#262626" class="btn" @click="visible=false">我知道了</u-button>
					<u-button class="btn" @click="lookAd" v-if="showAd">观看广告</u-button>
				</view>
			</view>
		</modal>
	</view>

</template>

<script>
	let videoAd = null;
	import {
		getIntegralAdd,
		getIntegralSub,
		getWallpaperItem,
		getWallpaperShare,
		getUserInfo
	} from "@/config/api.js"
	import modal from '@/components/module/modal/modal';
	import {
		mapMutations,
		mapState
	} from 'vuex';
	export default {
		components: {
			modal
		},
		data() {
			return {
				item: {},
				cssTran: false,
				isColl: false,
				isZan: false,
				zanStatus: true,
				collStatus: true,
				showAd: false,
				visible: false,
				signTitle: '',
				type: '',
				w_type: ''
			}
		},
		onLoad(options) {
			let that = this
			that.w_type = options.w_type
			that.adLoad()
			that.getUserInfo()
			that.type = options.type
			that.getWallpaperItem(options.id)
			console.log(options)
		},
		computed: {
			...mapState(['bannerList', 'PrimaryColor', 'WhiteColor', 'logo', 'userInfo', 'GrayColor'])
		},
		methods: {
			...mapMutations(['setLoginPopupShow', 'setUserInfo']),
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
			getWallpaperItem(id) {
				let that = this
				let httpData = {
					id: id
				}
				getWallpaperItem({
					params: httpData,
					custom: {
						isFactory: false
					}
				}).then((res) => {
					that.item = res.data.list
				}).catch((err) => {})
			},
			getWallpaperShare(id) {
				let that = this
				let httpData = {
					id: id
				}
				getWallpaperShare({
					params: httpData,
					custom: {
						load: false,
						isFactory: false
					}
				}).then((res) => {

				}).catch((err) => {})
			},
			getIntegralAdd(integral) {
				let that = this
				let httpData = {
					openid: that.userInfo.openid,
					integral: integral
				}
				getIntegralAdd({
					params: httpData,
					custom: {
						isFactory: false
					}
				}).then((res) => {
					that.getUserInfo()
					setTimeout(() => {
						that.signTitle = `观看成功获得 ${integral} M币,当前剩余 ${that.userInfo.integral} M币 `
						that.visible = true
					}, 1000)

				}).catch((err) => {})
			},
			getIntegralSub(integral, id, title) {
				let that = this
				let httpData = {
					openid: that.userInfo.openid,
					integral: integral,
					target_id: id,
					expense_way: '壁纸',
					title,

				}
				getIntegralSub({
					params: httpData,
					custom: {
						load: false,
						isFactory: false
					}
				}).then((res) => {
					// that.historyData = res.data.content
					// uni.stopPullDownRefresh();
					that.getUserInfo()
					uni.showToast({
						title: "下载成功",
						icon: "none",
						duration: 2000,
					})
				}).catch((err) => {})
			},
			lookAd() {
				if (videoAd) {
					this.visible = false
					this.showAd = false
					videoAd.show().catch(err => {
						// 失败重试
						// console.log("广告拉去失败")
						videoAd.load().then(() => videoAd.show())
					})
				}
			},
			adLoad() {
				var that = this
				if (uni.createRewardedVideoAd) {
					// 加载激励视频广告
					// #ifdef MP-WEIXIN
					videoAd = uni.createRewardedVideoAd({
						adUnitId: "adunit-03705b86582e6e98"
					});
					// #endif
					//捕捉错误
					videoAd.onError(err => {
						// 进行适当的提示
						console.log('videoAd onError', err);
					});
					// 监听关闭
					videoAd.onClose(status => {
						if ((status && status.isEnded) || status === undefined) {
							that.showAd = false
							that.getUserInfo()
							that.getIntegralAdd(2)
						} else {
							// 播放中途退出，进行提示
							console.log('中途退出')
						}
					});
				}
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
			backClick() {
				if (this.type == 'share') {
					uni.switchTab({
						url: '/pages/index/index'
					})
					return
				}
				uni.navigateBack()
			},
			savePhoto(photoImg) {
				let imgsArray = [];
				imgsArray[0] = photoImg;
				uni.previewImage({
					current: 0,
					urls: imgsArray
				})
			},
			downloadClick() {
				let that = this
				if (!that.userInfo.token) {
					that.onTokenJump()
				} else if (that.userInfo.integral < that.item.integral) {
					that.signTitle = `壁纸需要 ${that.item.integral} M币下载，当前剩余 ${that.userInfo.integral} M币`
					that.showAd = true
					that.visible = true
				} else {
					uni.getSetting({
						success(res) {
							if (!res.authSetting['scope.writePhotosAlbum']) {
								uni.authorize({
									scope: 'scope.writePhotosAlbum',
									success(res) {
										that.downloadImg(that.item.image_url)
									},
									fail(err) {
										//  这里在电脑端出现了问题 我就再判断一下 真机的我只判断了authorize:fail auth deny 这是真机上返回的错误
										if (err.errMsg) {
											uni.showModal({
												title: '授权提示',
												content: '是否允许获取保存相册权限',
												success: (res) => {
													if (res.confirm) { // 点击确定，则调用相册授权
														wx.openSetting({
															success(settingdata) {
																if (settingdata
																	.authSetting[
																		"scope.writePhotosAlbum"
																	]) {
																	uni.showToast({
																		title: '授权成功',
																		icon: "none"
																	});
																} else {
																	uni.showToast({
																		title: '请确定已打开保存权限',
																		icon: "none"
																	});
																}
															}
														})
													}
												}
											})
										}
									}
								})
							} else {
								that.downloadImg(that.item.image_url)
							}
						}
					})
				}
			},
			downloadImg(url) {
				let that = this
				uni.downloadFile({
					url,
					success: (res) => {
						if (res.statusCode === 200) {
							// this.save(res.tempFilePath)
							uni.saveImageToPhotosAlbum({
								filePath: res.tempFilePath,
								success: () => {
									this.getIntegralSub(that.item.integral, that.item.id, that.item
										.title)
								},
								fail: () => {

									uni.showToast({
										title: "取消下载",
										icon: "none",
										duration: 2000,
									})
								}
							});
						}
					}
				})
			},
			share() {
				let that = this
				that.getWallpaperShare(that.item.id)
				uni.$u.mpShare = {
					title: that.w_type == 1 ? '送你一张超级好看的壁纸~' : '送你一张超级好看的头像~',
					path: '/subIndexPackages/wallpaper/detail?id=' + that.item.id + '&type=' + 'share' + '&w_type=' +
						that.w_type,
					imageUrl: that.item.image_url // 默认为当前页面的截图
				}
			}
		},
		onShareTimeline(res) {
			let that = this
			return {
				title: '世间所有的相遇，都是久别重逢~',
				imageUrl: that.logo,
				path: '/pages/index/index'
			}
		}
	}
</script>

<style lang="scss" scoped>
	.image-url {
		width: 100vw;
		height: 100vh;
		background-repeat: no-repeat;
		background-position: center center;
		background-size: cover;
		background-attachment: fixed;


	}

	.avatar {
		width: 500upx;
		height: 500upx;
		background-repeat: no-repeat;
		background-position: center center;
		background-size: cover;
		margin: 40vw auto;
	}

	.bottom {
		position: fixed;
		left: 4%;
		right: 0;
		width: 92%;
		height: 52px;
		box-shadow: 0 0px 8px rgba(0, 0, 0, 0.06);
		background: rgba(0, 0, 0, 0.94);
		// border-radius: 49px;
		z-index: 10;
		opacity: 0.8;

		.num {
			position: absolute;
			top: -20rpx;
			top: -70rpx;
			left: 44%;
			background: rgba(0, 0, 0, 0.6);
			color: #FFF;
			padding: 4rpx 20rpx;
			font-size: 12px;
			border-radius: 36px;
		}
	}

	.nav-tab {
		position: relative;
		width: 100%;
		height: 52px;
		font-size: 12px;
		color: #D8D8D8;
		font-weight: 400;

		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: center;

		text {
			padding-top: 6upx;
		}
	}

	.nav-box {
		/* position: absolute; */
		display: flex;
		flex-direction: row;
		justify-content: space-around;
		width: 100%;
		box-sizing: border-box;
	}

	.openCss {
		animation-name: openLinear;
		animation-duration: 0.8s;
		animation-iteration-count: 1;
		bottom: 40px;
	}

	@keyframes openLinear {
		0% {
			transform: translateY(92px);
		}

		100% {
			transform: translateY(0px);
		}
	}

	.closeCss {
		animation-name: closeLinear;
		animation-duration: 0.8s;
		animation-iteration-count: 1;
		bottom: -52px;
	}

	@keyframes closeLinear {
		0% {
			transform: translateY(-92px);
		}

		100% {
			transform: translateY(0px);
		}
	}

	.u-indicator-item-number {
		padding: 6rpx 16rpx;
		line-height: 1;
		background-color: rgba(0, 0, 0, 0.3);
		border-radius: 100rpx;
		font-size: 26rpx;
		color: rgba(255, 255, 255, 0.8);
	}
</style>
