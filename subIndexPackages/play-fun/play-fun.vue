<template>
	<view class="play-fun" :style="{'-webkit-filter': GrayColor}">
		<public-module></public-module>
		<f-navbar title="玩趣" fontColor="#262626" bgColor="#fff"></f-navbar>
		<view class="list">
			<view class="item" :style="[{animation: 'show  ' + ((i+1)*0.2+.2) + 's'}]" v-for="(v,i) in list" :key="i"
				@click="openPopup(v,i)">
				{{v.title}}
			</view>
			<ad unit-id="adunit-195f82bf6c18d103"></ad>
		</view>
		<u-popup :show="show" @close="show =false" @open="show=true">
			<view class="mufasa-popup">

				<view class="mufasa-image-container" v-if="current==0">
					<u-button color="#262626" @click="GetSaoHua()" :plain="true" :hairline="true" text="换一句"></u-button>
					<view class="mufasa-image-text">
						<!-- <image :src="image" mode="widthFix" @click="preview(image)"></image> -->
						<text>{{ishan}}</text>
					</view>
					<view class="center" v-if="ishan" @click="copy(ishan)">
						点击复制文字
					</view>
					<ad unit-id="adunit-33464a52b54a6eda" ad-type="video" ad-theme="white"></ad>
				</view>
				<view class="mufasa-image-container" v-if="current==1">
					<u-button color="#262626" @click="GetQingHua()" :plain="true" :hairline="true" text="换一句">
					</u-button>
					<view class="mufasa-image-text">
						<text>{{ishan}}</text>
					</view>
					<view class="center" v-if="ishan" @click="copy(ishan)">
						点击复制文字
					</view>
					<ad unit-id="adunit-a7f34e9b9479e264" ad-type="video" ad-theme="white"></ad>
				</view>
				<view class="mufasa-image-container" v-if="current==2">
					<view style="display: flex;">
						<u-button color="#262626" @click.stop="getGirl()" :plain="true" :hairline="true" text="下一张">
						</u-button>
						<u-button color="#262626" open-type="share" @click.stop="share" text="分享">
						</u-button>
					</view>
					<view class="mufasa-image">
						<!-- <image :src="image_url" mode="widthFix"></image> -->
						<u--image style="margin: 0 auto;" :showLoading="true" mode="aspectFill" :src="image_url"
							width="300px" height="500px">
							<template v-slot:loading>
								<u-loading-icon color="#262626"></u-loading-icon>
							</template>
						</u--image>
					</view>

					<!-- <ad unit-id="adunit-27f35bdc982c6c9d" ad-type="video" ad-theme="white"></ad> -->
				</view>
				<!-- <view class="mufasa-image-container" v-if="current==5">
					<u-button color="#262626" @click="GetXiaoHua()" :plain="true" :hairline="true" text="换一句">
					</u-button>
					<view class="mufasa-image">
						<text>{{ishan}}</text>
					</view>
					<view class="center" v-if="ishan" @click="copy(ishan)">
						点击复制文字
					</view>
					<ad unit-id="adunit-a9819ac38a049eea" ad-type="video" ad-theme="white"></ad>
				</view> -->
			</view>
		</u-popup>


	</view>
</template>

<script>
	import {
		getSaoHua,
		getQingHua,
		getGirl
	} from '@/config/api.js';
	import fNavbar from '@/components/module/f-navbar/f-navbar';
	import {
		mapState,
		mapMutations
	} from 'vuex';

	export default {
		components: {
			fNavbar
		},
		data() {
			return {
				scrollTop: 0,
				current: 0,
				show: false,
				ishan: "",
				image_url: "",
				list: [{
						id: 1,
						title: "渣男渣女语录",
						url: ""
					},
					{
						id: 2,
						title: "恋爱情话",
						url: ""
					}, {
						id: 3,
						title: "二次元手机壁纸",
						url: ""
					}
				]
			}
		},
		computed: {
			...mapState(['PrimaryColor', 'userInfo', 'GrayColor']),
		},
		onLoad(option) {
			if (option.type == 'share') {
				this.show = true
				this.current = option.current
				this.getGirl()
			}
		},
		methods: {
			openLogin() {
				this.judgeLogin()
			},
			...mapMutations(['setLoginPopupShow']),
			openPopup(v, i) {
				if (!this.userInfo.token) {
					this.openLogin()
					return
				}
				this.show = true
				this.current = i
				switch (i) {
					case 0:
						this.GetSaoHua()
						break;
					case 1:
						this.GetQingHua()
						break;
					case 2:

						this.getGirl()
						break;
				}
			},
			GetSaoHua() {
				let that = this
				getSaoHua({
					custom: {
						isFactory: false,
						toast: false
					}
				}).then((res) => {
					that.ishan = res.data.ishan
				}).catch((err) => {})
			},
			GetQingHua() {
				let that = this
				getQingHua({
					custom: {
						isFactory: false,
						toast: false
					}
				}).then((res) => {
					that.ishan = res.data.ishan
				}).catch((err) => {})
			},
			getGirl() {
				let that = this
				getGirl({
					custom: {
						isFactory: false,
						toast: false
					}
				}).then((res) => {
					that.image_url = res.data.image_url
				}).catch((err) => {})
			},
			copy(value) {
				uni.setClipboardData({
					data: value,
					success: function(res) {
						uni.getClipboardData({
							success: function(res) {
								uni.showToast({
									title: '已复制到剪贴板',
									icon: "none"
								});
							}
						});
					}
				});
			},
			share() {
				uni.$u.mpShare = {
					title: "随机二次元手机壁纸", // 默认为小程序名称
					path: '/subIndexPackages/play-fun/play-fun?show=' + this.show + '&current=' +
						this.current + '&type=' + 'share', // 默认为当前页面路径
					imageUrl: 'https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1666425247229.webp' // 默认为当前页面的截图
				}
			}



		}
	}
</script>

<style lang="scss" scoped>
	.center {
		margin: 30upx 0 10vw 0;
		font-weight: 550;
		font-size: 22upx;
		color: #262626;
	}

	.center-bz {
		margin: 30upx 0 30upx 0;
		font-weight: 550;
		font-size: 28upx;
		color: #262626;
		text-align: center;
	}

	.mufasa-image-container {
		box-sizing: border-box;
	}

	.play-fun {


		.list {
			padding: 20upx;

			.item {
				margin: 20upx 0;
				height: 60upx;
				line-height: 60upx;
				font-size: 26upx;
				text-align: center;
				background: #262626;
				color: #fff;
			}
		}

		.mufasa-popup {
			height: 70vh;
			padding: 20upx;
			overflow-y: scroll;

			.mufasa-image {
				width: 600rpx;
				height: 1000rpx;
				padding-top: 20upx;
				text-align: center;
				box-sizing: border-box;
				margin: 0 auto;

			}

			.mufasa-image-text {
				margin-top: 20upx;
			}

			.info {
				text-align: center;
				padding: 50upx 0;

				.avatar {
					width: 200upx;
					height: 200upx;
					margin: 0 auto;

				}
			}
		}
	}

	.share {
		// background: #F8F8F8;
		// padding: 0 20upx;
		// color: #333333;
		// text-align: center;
		// line-height: 40upx;
		margin-left: 20upx;
		// font-weight: 550;
	}
</style>
