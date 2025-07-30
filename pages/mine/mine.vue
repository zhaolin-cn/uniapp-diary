<template>
	<view class="myInfo" :style="{'-webkit-filter': GrayColor}">
		<!-- 公共组件-每个页面必须引入 -->
		<public-module></public-module>
		<f-navbar navbarType='5' :isShowLeft="false" :isShowTransparentTitle="false"></f-navbar>
		<view class="headBox" :style="{background:'#fff',paddingTop:systemInfo.navBarH+'px'}">

			<!-- :style="{background:`url(${setting.mine_cover})  no-repeat`,'background-size': 'cover',paddingTop:systemInfo.navBarH+'px'}" -->
			<!-- #ifdef MP -->
			<!-- 登录 -->
			<view class="u-flex u-p-l-30 u-p-r-20 ">
				<block v-if="userInfo.token">
					<view class="u-m-r-20">
						<image class="avatar" mode="aspectFill" :src="userInfo.avatar || setting.logo"></image>
					</view>
					<view class="u-flex-1" @click="onJump(`/subMinePackages/user-info/user-info?id=${userInfo.id}`)">
						<view class="nickName u-flex">
							<view class="name u-m-r-10" v-if="userInfo.nickname">{{userInfo.nickname}}</view>
							<view class="placardLv" v-if="userInfo.isVip">
								<image :src="userInfo.isVipImage" mode="heightFix"></image>
							</view>
						</view>
						<view class="text"
							style="display: inline-block;padding: 0rpx 6rpx;margin-top: 8upx;font-size: 22upx;"
							:style="{border:'1px solid '+ PrimaryColor, color:PrimaryColor}"
							v-if="userInfo.authentication===1">
							官方</view>
						<view class="detail d-flex" style="font-size: 24upx;padding-top: 10rpx;">
							M币：{{userInfo.integral}}
						</view>
					</view>
					<view @click="onJump(`/subMinePackages/user-info/user-info?id=${userInfo.id}`)">
						<u-icon name="arrow-right" color="#7A7E83" size="16"></u-icon>
					</view>
				</block>
				<block v-else>
					<view class="u-m-r-20">
						<view class="u-m-r-20">
							<image class="avatar" mode="aspectFill" :src="setting.logo"></image>
						</view>
					</view>
					<view class="u-flex-1" @click="openLogin">
						<view class="u-font-lg" style="color: #262626;font-weight: bold;font-size: 30upx;">登录 / 注册
						</view>
						<view class="detail">登录后享受更好的服务体验</view>
					</view>
				</block>

			</view>
			<!-- #endif -->
			<!-- #ifndef MP -->
			<!-- 登录 -->
			<view class="u-flex u-p-l-30 u-p-r-20 u-p-t-30 u-p-b-30">
				<block v-if="userInfo.token">
					<view class="u-m-r-20">
						<image class="avatar" mode="aspectFill" :src="userInfo.headLogo"></image>
					</view>
					<view class="u-flex-1" @click="onJump(' /subMinePackages/user-info/user-info')">
						<view class="nickName">{{userInfo.userName}}</view>
						<view class="detail" v-if="userInfo.phoneNum">手机号：{{userInfo.phoneNum | phone}}</view>
						<view class="detail" v-else>手机号:未绑定</view>
					</view>
				</block>
				<block v-else>
					<view class="u-m-r-20">
						<view class="avatar u-flex" style="justify-content: center;">
							<u-icon name="account-fill" color="#fff" size="30"></u-icon>
						</view>
					</view>
					<view class="u-flex-1" @click="openLogin">
						<view class="u-font-lg" style="color: #262626;font-weight: bold;font-size: 30upx;">登录 / 注册
						</view>
						<view class="detail">登录后享受更好的服务体验</view>
					</view>
				</block>
				<view>
					<u-icon name="arrow-right" color="#7A7E83" size="16"></u-icon>
				</view>
			</view>
			<!-- #endif -->
			<view class="itemBox">
				<u-grid :col="3" :border="false">
					<u-grid-item v-for="(item,index) in userCountList" :key="index" @click="goPage(item)">
						<view class="u-flex u-p-t-30 u-p-b-30" style="flex-direction: column;justify-content: center;">
							<u-count-to :startVal="0" :endVal="item.count" color="#262626" :fontSize="18">
							</u-count-to>
							<view class="grid-text">{{item.title}}</view>
						</view>
					</u-grid-item>
				</u-grid>
			</view>
			<!-- 会员卡 -->
			<view class="vipBox">
				<view class="card">
					<view class="left">
						<view class="title">VIP</view>
						<view class="tips" v-if="userInfo.isVip" @click="visible=true">尊贵的会员，您好！</view>
						<view class="tips" v-else>成为会员，享受更好的服务体验~</view>
					</view>
					<view class="right">
						<view class="button" v-if="userInfo.isVip" @click="visible=true">会员中心</view>
						<view class="button" v-else @click="visible=true">成为会员</view>
					</view>
				</view>
			</view>
		</view>
		<view class="main">
			<view class="ad-banner" style="margin-top: 20upx;">
				<u-swiper :list="bannerList" keyName="image_url" :indicatorActiveColor="PrimaryColor" height="100"
					radius="5" indicator indicatorMode="line" circular>
				</u-swiper>
			</view>
			<view class="itemBox_">
				<view class="titleBox u-flex" style="border: none;padding-bottom: 0;">
					<view class="title">常用功能</view>
				</view>
				<u-grid :col="5" :border="false">
					<u-grid-item v-for="(item,index) in moreFun" :key="index" @click="navClick(item)">
						<view class="u-flex u-p-t-30 u-p-b-30"
							style="position: relative;flex-direction: column;justify-content: center;">
							<image style="width: 60rpx;height: 60rpx;" :src="item.icon" />
							<view class="grid-text" style="color: #262626;font-size: 22rpx;margin-top: 4rpx;">
								{{item.title}}
							</view>
							<!-- #ifdef MP-WEIXIN -->
							<button style="opacity: 0;width: 100%;height: 100%;position: absolute;left: 0;top: 0;"
								:open-type="item.type"></button>
							<!-- #endif -->
						</view>
					</u-grid-item>
				</u-grid>
			</view>
			<view class="itemBox_">
				<view class="titleBox u-flex" style="border: none;padding-bottom: 0;">
					<view class="title">推荐服务</view>
				</view>
				<u-grid :col="5" :border="false">
					<u-grid-item v-for="(item,index) in moreFw" :key="index" @click="navClick(item)">
						<view class="u-flex u-p-t-30 u-p-b-30"
							style="position: relative;flex-direction: column;justify-content: center;">
							<image style="width: 60rpx;height: 60rpx;" :src="item.icon" />
							<view class="grid-text" style="color: #262626;font-size: 22rpx;margin-top: 4rpx;">
								{{item.title}}
							</view>
							<!-- #ifdef MP-WEIXIN -->
							<button style="opacity: 0;width: 100%;height: 100%;position: absolute;left: 0;top: 0;"
								:open-type="item.type"></button>
							<!-- #endif -->
						</view>
					</u-grid-item>
				</u-grid>
			</view>
		</view>
		<!-- 广告 -->
		<view style="margin:20upx 20upx">
			<ad unit-id="adunit-a0dcd7c00e6fb601"></ad>
		</view>
		<modal custom :show="visible">
			<view class="attendance-modal">
				<image class="images" :src="images" mode="" v-if="images">
					<view class="modal-header logo" v-else>
						<image class="modal-header" :src="setting.logo" mode="widthFix"></image>
					</view>
					<view
						class="modal-content d-flex align-items-center just-content-center flex-column font-size-sm text-color-base">
						<view class="" v-if="images">
							进入 <text :style="{color:PrimaryColor}">设置</text> 复制 <text
								:style="{color:PrimaryColor}">openid</text> 联系作者开通后台账号
						</view>
						<view v-else>待开发</view>
						<view></view>
					</view>

				</image>
				<view class="d-flex align-items-center just-content-center">
					<u-button color="#262626" class="btn" @tap="()=>{visible=false;images=''}">我知道了</u-button>
				</view>
			</view>
		</modal>
	</view>
</template>

<script>
	import {
		mapState,
		mapMutations
	} from 'vuex';
	import fNavbar from '@/components/module/f-navbar/f-navbar';
	import modal from '@/components/module/modal/modal';
	import base from '@/config/baseUrl';
	import {
		getMineCount,
		getDataUserCount
	} from "@/config/api.js"
	export default {
		components: {
			fNavbar,
			modal
		},
		computed: {
			...mapState(['PrimaryColor', 'userInfo', 'setting', 'GrayColor', 'bannerList']),
			freeSpecsButtonBackground() {
				return this.$u.colorToRgba(this.$u.rgbToHex(this.PrimaryColor), 0.75)
			},
		},
		data() {
			return {
				systemInfo: base.systemInfo,
				scrollTop: 0,
				images: "",
				isVIP: false,
				visible: false,
				count: {},
				countList: [],
				userCountList: [],
				moreFun: [{
						icon: 'https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1666016382671.png',
						title: '浏览历史',
						url: '/subMinePackages/browsing-history/browsing-history',
						isLogin: true
					},
					// {
					// 	icon: 'https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1666016356936.png',
					// 	title: '专栏',
					// 	url: '/subMinePackages/like/like',
					// 	isLogin: true
					// },
					{
						icon: "https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1666016406473.png",
						title: '我的收藏',
						url: '/subMinePackages/collect/collect',
						isLogin: true
					},
					{
						icon: 'https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1666016435526.png',
						title: '邀请好友',
						isLogin: false,
						type: 'share',
					}, {
						icon: 'https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1667010168042.png',
						title: '作品投稿',
						url: '',
						isLogin: true
					},
					{
						icon: 'https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1672319430341.png',
						title: '申请入驻',
						url: '',
						image: "https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1672320037242.png",
						isLogin: true
					},

				],
				moreFw: [{
						icon: 'https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1666105462532.png',
						title: '联系作者',
						url: '/subMinePackages/author/author',
						isLogin: true,
					},
					{
						icon: 'https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1666016589016.png',
						title: '联系客服',
						type: 'contact'
					},
					{
						icon: 'https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1666016463347.png',
						title: '设置',
						url: '/subMinePackages/setting/setting',
						isLogin: true
					}
				]
			}
		},
		onShow() {
			// this.getMineCount()
			// this.getDataUserCount()
		},
		onPullDownRefresh() {
			uni.stopPullDownRefresh();
			this.getMineCount()
			this.getDataUserCount()
		},
		methods: {
			...mapMutations(['setLoginPopupShow']),
			onJump(url) {
				uni.navigateTo({
					url: url
				})
			},
			openLogin() {
				this.setLoginPopupShow(true)
			},
			getMineCount() {
				let that = this
				getMineCount({
					custom: {
						load: false,
						isFactory: false
					}
				}).then((res) => {
					that.countList = res.data
				}).catch((err) => {})
			},
			getDataUserCount() {
				let that = this
				let httpData = {
					openid: that.userInfo.openid,
					attention_openid: that.userInfo.openid,
					page: 1
				}
				getDataUserCount({
					params: httpData,
					custom: {
						load: false,
						isFactory: false
					}
				}).then((res) => {
					that.userCountList = res.data
				}).catch((err) => {})
			},
			navClick(item) {
				if (item.type == 'share') {
					uni.$u.mpShare = {
						title: '小赵同学博客，记录生活笔记', // 默认为小程序名称
						path: '/pages/index/index', // 默认为当前页面路径
						imageUrl: 'https://s1.ax1x.com/2022/11/20/zMT8XD.jpg' // 默认为当前页面的截图
					}
					return
				}
				if (item.image) {
					this.images = item.image
					this.visible = true
					return
				}
				if (!item.url && item.title !== '联系客服') {
					this.visible = true
					return
				}
				if (item.isLogin && !this.userInfo.token) {
					this.openLogin()
				} else {
					this.onJump(item.url)
				}
			},
			goPage(item) {
				if (!this.userInfo.token) {
					this.openLogin()
					return
				}
				if (item.open && this.userInfo.openid == item.openid) {
					uni.navigateTo({
						url: item.page + '?id=' + this.userInfo.id
					})
				}
			},
		},
		onPageScroll(e) {
			this.scrollTop = e.scrollTop;
		},
	}
</script>
<style lang="scss" scoped>
	.headBox {
		padding-top: 128rpx;
		background-size: cover;
		border-radius: 50% / 0 0 5% 5%;
		overflow: hidden;

		.avatar {
			width: 60px;
			height: 60px;
			border-radius: 50%;
			overflow: hidden;
			background-color: #fff;
		}

		.nickName {
			.btn {
				font-size: 22rpx;
				font-weight: normal;
				color: #666;
				background: #fff;
				border-radius: 5rpx;
				height: 45rpx;
				line-height: 45rpx;
				padding: 0 10rpx;
				position: relative;

				.itemButton {
					border-radius: 0;
					text-align: left;
					opacity: 0;
					width: 100%;
					height: 100%;
					position: absolute;
					left: 0;
					top: 0;
				}
			}

			.name {
				color: #262626;
				font-weight: bold;
				font-size: 40rpx;
			}

			.placardLv {
				image {
					height: 40rpx;
				}

				margin-top: -14rpx;
			}
		}

		.detail {
			color: #7A7E83;
			font-size: 24rpx;
			padding-top: 6rpx;


		}

		.vipBox {
			padding: 0 24rpx;

			.card {
				background-image: linear-gradient(to right, #ffdded, #ffdded);
				padding: 16rpx 32rpx 24rpx 32rpx;
				border-top-left-radius: 30rpx;
				border-top-right-radius: 30rpx;
				display: flex;
				flex-direction: row;
				justify-content: space-between;
				align-items: center;

				.left {
					display: flex;
					flex-direction: row;
					align-items: center;

					.title {
						font-size: 40rpx;
						font-weight: bold;
						font-style: italic;
						color: #E968A8;
					}

					.tips {
						font-size: 24rpx;
						color: #E968A8;
						margin-left: 20rpx;
					}
				}

				.right {
					.button {
						padding: 8rpx 16rpx;
						color: 212849;
						border: 2upx solid #E968A8;
						border-radius: 6upx;
						color: #E968A8;
						font-size: 22rpx;
					}
				}
			}
		}
	}

	.main {
		padding: 0 24rpx;
	}

	.itemBox_ {
		background: #fff;
	}

	.itemBox,
	.itemBox_ {
		// 
		padding: 0 24rpx;
		overflow: hidden;
		margin-top: 24rpx;

		.titleBox {
			padding: 32rpx 0;
			border-bottom: 1rpx solid #eee;

			.title {
				font-size: 28rpx;
			}

			.word {
				font-size: 24rpx;
				color: #7A7E83;
			}
		}

		.grid-text {
			font-size: 24rpx;
			color: #7A7E83;
			padding-top: 10rpx;
		}
	}

	// .text {
	// 	display: inline-block;
	// 	padding: 2rpx 6rpx;
	// 	border: 2upx solid #E968A8;
	// 	color: #E968A8;
	// 	margin-top: 8upx;
	// }
	.images {
		width: 275px;
		height: 120px;
		margin: 0 auto;

		image {
			width: 275px;
			height: 120px;
		}
	}
</style>
