<template>
	<view :style="{'-webkit-filter': GrayColor}">
		<!-- 自定义navbar -->
		<f-navbar title="我的好友" fontColor="#262626" bgColor="#ffffff"></f-navbar>
		<u-sticky :offset-top="systemInfo.navBarH">
			<view class="tabs" style="background: #fff;">
				<u-tabs :list="tabsList" :current="current" :scrollable="scrollable" :lineColor="PrimaryColor"
					:activeStyle="{
		    color: PrimaryColor,
		    transform: 'scale(1.01)'
		}" :inactiveStyle="{
		    color: '#606266',
		    transform: 'scale(1)'
		}" @change="handleTab">
				</u-tabs>
			</view>
		</u-sticky>
		<block v-if="current==0">
			<view class="u-flex u-p-l-30 u-p-r-20 u-p-t-30 u-p-b-30" v-for="(v,i) in attentionUserList" :key="v.id"
				@click="goPageToInfo(v)" style="background-color: #fff;">
				<block>
					<view class="u-m-r-20">
						<image class="avatar" mode="aspectFill" :src="v.avatar"></image>
					</view>

					<view class="u-flex-1">
						<view class="nickName u-flex">
							<view class="name u-m-r-10">{{v.nickname}}</view>
							<view class="placardLv" v-if="v.isVip">
								<image :src="v.isVipImage" mode="heightFix"></image>
							</view>
						</view>

						<view class="detail d-flex" style="font-size: 24upx;padding: 10rpx 0;" v-if="!v.isVip">
							普通用户
						</view>
						<view class="detail d-flex" style="font-size: 24upx;padding: 10rpx 0;" v-else>
							{{v.isVip==1?'一':"一"}}星会员
						</view>
						<u-line></u-line>
					</view>
					<view class="gz-content">
						<text class="gray" @click.stop="postAttention(1,v)">取消关注</text>

					</view>
				</block>

			</view>
			<view class="p30" v-if="!attentionUserList.length">

				<u-empty text="暂无好友" marginTop="50%">
				</u-empty>
			</view>
		</block>
		<block v-else>
			<view class="u-flex u-p-l-30 u-p-r-20 u-p-t-30 u-p-b-30" v-for="(v,i) in attentionFansList" :key="v.id"
				@click="goPageToInfo(v)" style="background-color: #fff;">
				<block>
					<view class="u-m-r-20">
						<image class="avatar" mode="aspectFill" :src="v.avatar"></image>
					</view>

					<view class="u-flex-1">
						<view class="nickName u-flex">
							<view class="name u-m-r-10">{{v.nickname || '微信用户'}}</view>
							<view class="placardLv" v-if="v.isVip">
								<image :src="v.isVipImage" mode="heightFix"></image>
							</view>
						</view>

						<view class="detail d-flex" style="font-size: 24upx;padding: 10rpx 0;" v-if="!v.isVip">
							普通用户
						</view>
						<view class="detail d-flex" style="font-size: 24upx;padding: 10rpx 0;" v-else>
							{{v.isVip==1?'一':"一"}}星会员
						</view>
						<u-line></u-line>
					</view>
					<!-- 		<view class="gz-content">
						<text class="black" @click.stop="postAttention(v.num,v)">{{v.aa}}</text>
						<u-line margin="20rpx 0 0 0"></u-line>
					</view> -->
				</block>

			</view>
			<view class="p30" v-if="!attentionUserList.length">

				<u-empty text="暂无好友" marginTop="50%">
				</u-empty>
			</view>
		</block>
	</view>
</template>

<script>
	import {
		mapState
	} from 'vuex';
	import {
		getAttentionUserList,
		getAttentionFansList,
		postAttentionUser,
	} from "@/config/api.js"
	import fNavbar from '@/components/module/f-navbar/f-navbar.vue';
	import base from '@/config/baseUrl';
	export default {
		components: {
			fNavbar
		},
		data() {
			return {
				systemInfo: base.systemInfo,
				attentionUserList: [],
				attentionFansList: [],
				scrollable: 0,
				current: 0,
				tabsList: [{
					name: '关注'
				}, {
					name: '粉丝'
				}]

			};
		},
		computed: {
			...mapState(['PrimaryColor', 'userInfo', 'setting', 'GrayColor']),

		},
		onLoad(options) {
			console.log(options)
			this.current = options.current
			if (this.current == 0) {
				this.getAttentionUserList()
			} else {
				this.getAttentionFansList()
			}
		},
		onShow() {
			this.getAttentionUserList()
		},
		methods: {
			getAttentionUserList() {
				let that = this
				let httpData = {
					openid: that.userInfo.openid,
				}
				getAttentionUserList({
					params: httpData,
					custom: {
						load: false,
						isFactory: false
					}
				}).then((res) => {
					that.attentionUserList = res.data
					console.log(res.data)
				}).catch((err) => {})
			},
			getAttentionFansList() {
				let that = this
				let httpData = {
					openid: that.userInfo.openid,
				}
				getAttentionFansList({
					params: httpData,
					custom: {
						load: false,
						isFactory: false
					}
				}).then((res) => {
					that.attentionFansList = res.data
					console.log(res.data)
				}).catch((err) => {})
			},
			postAttention(attention_status, author_info) {
				let that = this
				let httpData = {
					openid: that.userInfo.openid,
					attention_openid: author_info.openid,
					attention_status
				}
				postAttentionUser(httpData).then((res) => {
					// that.attention_status = res.attention_status
					that.getAttentionUserList()
					// this.$set(data.user_post, 'like_status', res.like_status)
					// this.getPostItem(data.id, 'views_count')
				}).catch((err) => {})
			},
			goPageToInfo(v) {
				console.log(v)
				uni.navigateTo({
					url: "/subMinePackages/user-info/user-info?id=" + v.id + '&openid=' + v
						.openid
				})
			},
			handleTab(e) {
				this.current = e.index
				if (this.current == 0) {
					this.getAttentionUserList()
				} else {
					this.getAttentionFansList()
				}
			},
		}
	}
</script>

<style lang="scss" scoped>
	.avatar {
		width: 40px;
		height: 40px;
		border-radius: 50%;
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
			font-size: 28rpx;
		}

		.placardLv {
			image {
				// width: 90rpx;
				height: 40rpx;
			}

			margin-top: -14rpx;
		}
	}

	.detail {
		color: #999999;
		font-size: 24rpx;


	}

	.gz-content {

		.gray {
			width: 120upx;
			height: 40upx;
			text-align: center;
			line-height: 40upx;
			display: inline-block;
			background: #e5e5e5;
			color: #999999;

		}

		.black {
			width: 120upx;
			height: 40upx;
			text-align: center;
			line-height: 40upx;
			display: inline-block;
			background: #262626;
			color: #fff;
		}
	}
</style>
