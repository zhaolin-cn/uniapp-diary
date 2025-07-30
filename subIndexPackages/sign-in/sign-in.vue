<template>
	<view class="container" :style="{'-webkit-filter': GrayColor}">
		<public-module></public-module>
		<f-navbar title="签到" fontColor="#262626" bgColor="#fff" :scrollTop="scrollTop" navbarType='5'
			:isShowTransparentTitle="false"></f-navbar>
		<view class="header">
			<view class="sign-in-info">
				<view class="left">
					<view class="d-flex align-items-baseline">
						<image class="integral-icon"
							src="https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1665841880983.png"></image>
						<u-count-to :startVal="0" :endVal="integral" color="262626" bold :fontSize="40"></u-count-to>
						<view class="font-size-base"> M币</view>
					</view>
				</view>
				<view class="right" @click="goPage('/subIndexPackages/sign-in/consumption-record')">
					消费记录
				</view>
			</view>
		</view>
		<view style="padding: 0 30rpx;">
			<view class="sign-in-box">
				<view class="text-color-base font-weight-bold font-size-lg" style="margin: 20rpx 0;">连续签到赚M币</view>
				<uni-steps :active="activeDay" :options="stepsOption"></uni-steps>
				<view class=" flex-column align-items-center just-content-center" style="margin: 20rpx 0;">
					<u-button color="#262626" class="sign-in-btn" @click="getSignIn">签到</u-button>
				</view>
				<view class="look-ad" style="text-align: center;color: #262626;" @click="lookAd" v-if="userInfo.token">
					看广告领M币 (<text style="color: #E968A8;"> +2 </text>) </view>
			</view>
			<view class="uni-calendar-title">
				签到日历
			</view>
			<uni-calendar :show-month="true" :start-date="startDate" :selected="attendanceList"
				:continuous="todayAttendance.attendance_continuity_day" @change="getDate">
			</uni-calendar>
		</view>
		<modal custom :show="signInModalVisible">
			<view class="attendance-modal">
				<view class="modal-header">
					<image src="https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1665841472960.png"
						mode="widthFix"></image>
				</view>
				<view
					class="modal-content d-flex align-items-center just-content-center flex-column font-size-sm text-color-base">
					<view>赠送的{{attendance[activeDay].points}}M币已发到您的账户中</view>
					<view>连续签到1天可额外获得2M币</view>
				</view>
				<view class="d-flex align-items-center just-content-center">
					<u-button color="#262626" class="btn" @tap="signInModalVisible=false">我知道了</u-button>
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
	import uniSteps from '../components/uni-steps/uni-steps.vue'
	import fNavbar from '@/components/module/f-navbar/f-navbar.vue';
	import modal from '@/components/module/modal/modal'
	import uniCalendar from '../components/uni-calendar/uni-calendar'
	import {
		getIntegralAdd,
		getUserInfo
	} from "@/config/api.js"
	export default {
		components: {
			fNavbar,
			uniSteps,
			modal,
			uniCalendar
		},
		data() {
			return {
				scrollTop: 0,
				signInModalVisible: false,
				startDate: '',
				endDate: '',
				customPoints: {
					soonExpiredPoints: 0,
					totalPoints: 487,
					expiredTime: null,
					foreverPoints: 0
				},
				stepsOption: [],
				activeDay: 0,
				pointsMall: [],
				attendance: [{
						"points": 1,
						"day_name": 1,
						"is_day": 1
					},
					{
						"points": 1,
						"day_name": 2,
						"is_day": 0
					},
					{
						"points": 1,
						"day_name": 3,
						"is_day": 0
					},
					{
						"points": 100,
						"day_name": 4,
						"is_day": 4
					},
					{
						"points": 1,
						"day_name": 5,
					},
					{
						"points": 1,
						"day_name": 6,
						"is_day": 0
					},
					{
						"points": 10,
						"day_name": 7,
						"is_day": 0
					}
				],
				todayAttendance: {
					"is_attendance": 2,
					"total_points": 0,
					"attendance_points": 1,
					"attendance_category": 1,
					"attendance_continuity_day": 1,
					"list": [{
						"points": 1,
						"updated_at": "2020-01-15 05:29:25",
						"attendances_id": 312,
						"id": 770,
						"status": 0,
						"receive_type": 0,
						"created_at": "2019-10-23 19:17:21",
						"coupon_name": "",
						"attendance_category": 1,
						"coupon_id": "0",
						"attendance_day": 1,
						"coupon_num": 0,
						"deleted_at": null
					}, ]
				}
			}
		},
		computed: {
			...mapState(['PrimaryColor', 'userInfo', 'GrayColor']),
			integral() {
				return this.userInfo.integral
			}
		},
		onPageScroll(e) {
			this.scrollTop = e.scrollTop;
		},
		onLoad(options) {
			let that = this
			that.getStepsOptions()


			that.adLoad()

		},
		methods: {
			...mapMutations(['setLoginPopupShow', 'setUserInfo']),
			onJump(url) {
				uni.navigateTo({
					url: url
				})
			},
			openLogin() {
				this.setLoginPopupShow(true)
			},
			async getStepsOptions() {
				let stepsOptions = []

				this.attendance.forEach((item, index) => {
					if (item.is_day == 4) {
						this.activeDay = index
					}

					let arr = {
						title: item.day_name + '天',
						desc: '+' + item.points
					}
					if (index == this.attendance.length - 1) {
						arr.circle = 'https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1665841959090.png'
						arr.circleStyle = 'width: 47rpx; height: 39rpx;'
					}

					stepsOptions.push(arr)
				})

				this.stepsOption = stepsOptions
			},
			getSignIn() {
				if (!this.userInfo.token) {
					this.openLogin()
					return
				}
				this.signInModalVisible = true
				uni.requestSubscribeMessage({
					tmplIds: ['Yp8-bhKisYtFChp1u0DHQZ0eqqV1bINjRLMMVrkXhq8'],
					success(res) {
						if (res["Yp8-bhKisYtFChp1u0DHQZ0eqqV1bINjRLMMVrkXhq8"] ==
							'accept') {

						} else if (res["Yp8-bhKisYtFChp1u0DHQZ0eqqV1bINjRLMMVrkXhq8"] ==
							'reject') {}
					}
				})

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
						load: false,
						isFactory: false
					}
				}).then((res) => {
					that.getUserInfo()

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
						adUnitId: "adunit-627fd48b6cc81213"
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
			getDate(data) {
				console.log(data.fulldate)
			},
			goPage(url) {
				if (!this.userInfo.token) {
					this.openLogin()
				}
				uni.navigateTo({
					url
				})
			}
		}
	}
</script>

<style lang="scss" lang="scss">
	.header {
		position: relative;
		width: 100%;
		height: 33.333vh;

		image {
			width: 100%;
			height: 100%;
		}
	}

	.sign-in-info {
		position: absolute;
		width: 100%;
		height: 33.333vh;
		display: flex;
		align-items: center;
		background: #262626;
		border-radius: 10upx;
		top: 0;
		left: 0;

		.left {
			color: #FFFFFF;
			margin-left: 40rpx;
			flex: 1;
			display: flex;
			font-family: 'SY_Tiger';

			.integral-icon {
				width: 64rpx;
				height: 64rpx;
				margin-right: 20rpx;
			}

			.number {
				font-size: 80rpx;
				margin-right: 10rpx;

			}
		}

		.right {
			background-color: #FFFFFF;
			color: #262626;
			border-radius: 10upx 0 0 10upx;
			font-size: 24upx;
			padding: 10rpx 30rpx;
		}
	}

	.sign-in-box {
		position: relative;
		background-color: #FFFFFF;
		margin-top: -90rpx;
		border-radius: 10upx;
		margin-bottom: 30rpx;
		width: 100%;
		box-shadow: 0 0 20rpx rgba($color: #000000, $alpha: 0.1);
		padding: 20rpx;
		display: flex;
		flex-direction: column;
		font-size: 26upx;

		.sign-in-btn {
			width: 50%;
		}
	}

	.uni-calendar-title {
		font-size: 28rpx;
		color: #262626;
		margin-bottom: 20upx;
	}
</style>
