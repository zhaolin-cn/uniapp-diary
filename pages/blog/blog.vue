<template v-cloak>
	<view class="detail">
		<view class="mask1" :class="{ maskClose: !isShow, maskOpen: isShow }" catchtouchmove="preventdefault"></view>
		<view class="menu-container" catchtouchmove="preventdefault" v-show="isShow">
			<view class="menu">
				<view class="menu-list">
					<view class="menu-item" @click="goPage">
						<view class="image">
							<image mode="aspectFill"
								src="https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1672321424104.png"
								class="menu-icon"></image>
						</view>
						<text class="menu-name">发布文章</text>
					</view>
					<view class="menu-item" @click="goPage">
						<view class="image">
							<image mode="aspectFill"
								src="https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1672321469740.png"
								class="menu-icon"></image>
						</view>
						<text class="menu-name">去提问</text>
					</view>
					<view class="menu-item" @click="goPage">
						<view class="image">
							<image mode="aspectFill"
								src="https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1672321447788.png"
								class="menu-icon"></image>
						</view>
						<text class="menu-name">上传壁纸</text>
					</view>

				</view>
			</view>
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
		<tabbar index="2"></tabbar>
	</view>
</template>

<script>
	import {
		mapState
	} from 'vuex'
	import modal from '@/components/module/modal/modal';
	export default {
		components: {
			modal
		},
		data() {
			return {
				visible: false,
				isShow: false,

				maskAnimation: "",
				btnAnimation: "",
				scrollTop: 0,
				menuList: [{
						name: "返回首页",
						src: "/static/share/icon-home.png",
					},
					{
						name: "生成海报",
						src: "/static/share/icon-poster.png",
					},
					// {
					// 	name: "分享好友",
					// 	src: "/static/icon/vx_login.png",
					// },
				],



			}
		},
		computed: {
			...mapState(["setting"])
		},
		onShow() {
			this.click()
		},
		onHide() {
			this.isShow = false
		},
		methods: {
			click() {
				this.isShow = !this.isShow
				if (this.isShow) {
					this.maskAnimation = "maskClose"
					this.btnAnimation = "menuClose"
				} else {
					this.maskAnimation = "maskOpen"
					this.btnAnimation = "menuOpen"
				}
			},
			goPage() {
				this.visible = true
			}
		},
	}
</script>
<style lang="scss" scoped>
	.detail {
		.mask1 {
			height: 48px;
			width: 48px;
			background: rgba(0, 0, 0, 0.4);
			/*ie*/
			opacity: 0.7;
			filter: alpha(opacity=0.7);
			z-index: 1000;
			border-radius: 750upx;
			transform: scale(0);
			position: fixed;
			bottom: 100px;
			left: 50%;
			margin-left: -24px;
		}

		.maskOpen {
			animation: maskO 0.3s both;
		}

		.maskClose {
			animation: maskC 0.1s both;
		}

		@keyframes maskO {
			0% {
				transform: scale(0);
			}

			75% {
				transform: scale(24);
			}

			100% {
				transform: scale(48);
			}
		}

		@keyframes maskC {
			0% {
				transform: scale(48);
			}

			25% {
				transform: scale(24);
			}

			100% {
				transform: scale(0);
			}
		}

		.btn {
			width: 100%;
			height: 48px;
			display: flex;
			justify-content: center;
			align-items: center;
			position: fixed;
			left: 0;
			z-index: 1005;
			bottom: calc(10rpx + env(safe-area-inset-bottom));
		}

		.btn-main {
			border-radius: 50%;
			z-index: 1005;
			height: 48px;
			font-size: 28px;
			width: 48px;
			line-height: 44px;
			text-align: center;
			box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
			color: #fff;
			background: #8486f8;
		}

		.menuOpen {
			animation: menuO 0.3s both;
		}

		.menuClose {
			animation: menuC 0.3s both;
		}

		@keyframes menuO {
			0% {
				transform: rotate(0deg);
				color: #fff;
				background: #8486f8;
			}

			100% {
				transform: rotate(45deg);
				color: #000;
				background: #fff;
			}
		}

		@keyframes menuC {
			0% {
				transform: rotate(45deg);
				color: #000;
				background: #fff;
			}

			100% {
				transform: rotate(-0deg);
				color: #fff;
				background: #8486f8;
			}
		}

		.menu-container {
			position: fixed;
			width: 100%;
			z-index: 1002;
			bottom: 0;
			left: 0;
		}

		.menu {
			padding-bottom: calc(48px + 40rpx + env(safe-area-inset-bottom));
		}

		.menu-list {
			display: flex;
			align-items: center;
			justify-content: space-around;
			flex-wrap: wrap;
			width: 100%;
			padding-bottom: 15rpx;
		}

		.menu-item {
			display: flex;
			width: 20%;
			flex-direction: column;
			align-items: center;
			animation: bounceInDown 0.45s linear both;
		}

		.image {
			position: relative;
			width: 80upx;
			height: 80upx;
			border-radius: 50%;
			// background: #000;
			// filter: alpha(opacity=60);
			// -moz-opacity: 0.6;
			// -khtml-opacity: 0.6;
			// opacity: 0.6;
			margin-bottom: 8upx;

			.menu-icon {
				position: absolute;
				left: 50%;
				top: 50%;
				transform: translate(-50%, -50%);
				width: 70upx;
				height: 70upx;
				// margin-bottom: 15rpx;
			}
		}

		.menu-name {
			color: #333;
			font-size: 22upx;
			color: #fff;
			margin-bottom: 10ipx;
			font-weight: 600;
		}

		@keyframes bounceInDown {
			0% {
				opacity: 0;
				transform: translateY(100%);
			}

			60% {
				transform: translateY(-10%);
			}

			80% {
				transform: translateY(10%);
			}

			100% {
				opacity: 1;
				transform: translateY(0%);
			}
		}
	}
</style>
