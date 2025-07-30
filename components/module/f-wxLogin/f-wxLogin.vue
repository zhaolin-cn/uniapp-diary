<template>
	<view>
		<u-popup :show="showWxLogin" mode="bottom" :closeable="true" @close="onClose">
			<view class="popupBox">
				<view class="h2 bold">获取您的昵称、头像</view>
				<view class="h3">获取用户头像、昵称，主要用于向用户提供具有辨识度的用户中心界面</view>
				<view class="form">
					<view class="input u-flex">
						<view class="h2">头像</view>
						<view class="info">
							<button class="avatar-wrapper" open-type="chooseAvatar" @chooseavatar="onChooseAvatar">
								<image class="avatar" :src="avatarUrl || '/static/head.png'"></image>
							</button>
						</view>
						<u-icon name="arrow-right" size="32rpx" color="#999"></u-icon>
					</view>
					<view class="input u-flex">
						<view class="h2">昵称</view>
						<view class="info">
							<input type="nickname" v-module="nickName" placeholder-style="font-family: 'Aa';"
								placeholder="请输入昵称" @blur="onBlur" maxlength="10" />
						</view>
					</view>
				</view>
				<view class="submit" :style="{background:PrimaryColor}" @click="submit">确定</view>
			</view>
		</u-popup>
	</view>
</template>

<script>
	import {
		mapState,
		mapMutations
	} from 'vuex';
	import {
		upload
	} from "@/config/api.js"
	export default {
		computed: {
			...mapState(['showWxLogin', 'PrimaryColor']),
		},
		data() {
			return {
				avatarUrl: '',
				nickName: ''
			}
		},
		methods: {
			...mapMutations(['setShowWxLogin', 'setUserInfo', 'setUserCountList']),
			onClose() {
				this.setShowWxLogin(false);
			},
			onChooseAvatar(e) {
				var that = this
				uni.$u.http.upload('/file/upload/image', {
					filePath: e.detail.avatarUrl,
					name: 'file',
				}).then(res => {
					that.avatarUrl = res.imageUrl
				})
			},
			onBlur(e) {
				console.log(e)
				this.nickName = e.detail.value
			},
			submit() {
				var that = this
				if (!this.avatarUrl) {
					uni.showToast({
						title: '请上传头像~',
						icon: 'none'
					});
					return
				}
				if (!this.nickName) {
					uni.showToast({
						title: '请输入昵称~',
						icon: 'none'
					});
					return
				}
				uni.login({
					success(res) {
						let httpData = {
							provider: 'weixin',
							openid: uni.getStorageSync("openid"),
							code: res.code,
							nickName: that.nickName, //昵称
							avatarUrl: that.avatarUrl, //头像
							// gender: info.gender || 0, //性别 0:未知 1:男 2:女
						}
						console.log(httpData)
						let config = {
							isFactory: false,
							toast: false
						}
						uni.$u.http.post('/xcx/auth/userInfo', httpData, config).then(res => {
							let userInfo = {
								...res.data,
								token: true, //token用于判断是否登录
							}
							that.setUserInfo(userInfo)
							uni.$emit("loginCallback")
							console.log(userInfo)

							setTimeout(() => {
								uni.showToast({
									title: '登录成功',
									icon: 'none'
								});
								that.onClose();
							}, 100)
						})
					}
				})
			},
		},
	}
</script>

<style lang="scss" scoped>
	button {
		background-color: #fff;
	}

	.popupBox {
		width: 100%;
		padding: 50rpx 40rpx 30rpx;

		.h2 {
			color: #333;
			font-size: 32rpx;
		}

		.h3 {
			font-size: 26rpx;
			color: #999;
			line-height: 1.4;
			padding-top: 14rpx;
		}

		.bold {
			font-weight: bold;
		}

		.form {
			margin-top: 30rpx;
			border-top: 1px solid #EFEFEF;

			.input {
				padding: 24rpx 0;
				border-bottom: 1px solid #EFEFEF;

				.info {
					flex: 1;
					margin-left: 30rpx;

					.avatar-wrapper {
						// width: 70rpx;
						height: 70rpx;


						.avatar {
							width: 70rpx;
							height: 70rpx;

						}
					}

					input {
						background: transparent;
						width: 100%;
						height: 70rpx;
						color: #333;
						font-size: 30rpx;
					}
				}
			}
		}
	}

	.submit {
		margin-top: 30rpx;
		width: 100%;
		height: 80rpx;
		text-align: center;
		line-height: 80rpx;
		color: #fff;
		font-size: 28rpx;
	}
</style>
