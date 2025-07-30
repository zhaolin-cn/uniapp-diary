<template>
	<view class="myInfo" :style="{'-webkit-filter': GrayColor}">
		<!-- 公共组件-每个页面必须引入 -->
		<public-module></public-module>
		<f-navbar :title="userinfo.nickname" fontColor="#262626" bgColor="#fff" :scrollTop="scrollTop" navbarType='5'
			:isShowTransparentTitle="false"></f-navbar>

		<view class="headBox"
			:style="{background:`url(${topBgCover})  no-repeat`,'background-size': 'cover',paddingTop:systemInfo.navBarH+'px'}">
			<!-- #ifdef MP -->
			<!-- 登录 -->
			<view class="u-flex u-p-l-30 u-p-r-20 u-p-t-30 u-p-b-30">
				<block>
					<view class="u-m-r-20">
						<image class="avatar" mode="aspectFill"
							:src="userInfo.openid==userinfo.openid?userInfo.avatar:userinfo.avatar"></image>
					</view>
					<view class="u-flex-1">
						<view class="nickName u-flex">
							<view class="name u-m-r-10">{{userinfo.nickname || '微信用户'}}</view>
							<view class="placardLv" v-if="userinfo.isVip">
								<image :src="userinfo.isVipImage" mode="heightFix"></image>
							</view>
						</view>
						<view class="detail d-flex" style="font-size: 24upx;padding-top: 10rpx;" v-if="!userinfo.isVip">
							普通用户
						</view>
						<view class="text" style="display: inline-block;padding: 2rpx 6rpx;margin-top: 8upx"
							:style="{border:'1px solid '+ PrimaryColor, color:PrimaryColor}"
							v-if="userinfo.authentication===1">
							官方</view>
						<view class="detail d-flex" style="font-size: 24upx;padding-top: 10rpx;"
							v-if="userInfo.openid==userinfo.openid">
							M币：{{userinfo.integral}}
						</view>
					</view>
					<view class="gz-content" v-if="userInfo.openid!==userinfo.openid">
						<text class="black" v-if="attention_status==1" @click="postAttention(2)">关注</text>
						<text class="gray" v-if="attention_status==2" @click="postAttention(1)">取消关注</text>
					</view>
				</block>

			</view>
			<!-- #endif -->
			<!-- #ifndef MP -->
			<!-- 登录 -->
			<view class="u-flex u-p-l-30 u-p-r-20 u-p-t-30 u-p-b-30">
				<block>
					<view class="u-m-r-20">
						<image class="avatar" mode="aspectFill" :src="userinfo.headLogo"></image>
					</view>
					<view class="u-flex-1">
						<view class="nickName">{{userinfo.userName}}</view>
						<view class="detail" v-if="userinfo.phoneNum">手机号：{{userinfo.phoneNum | phone}}</view>
						<view class="detail" v-else>手机号:未绑定</view>
					</view>
				</block>
			</view>
			<!-- #endif -->
			<view class="itemBox">
				<u-grid :col="3" :border="false">
					<u-grid-item v-for="(item,index) in countList" :key="index" @click="goPage(item)">
						<view class="u-flex u-p-t-30 u-p-b-30" style="flex-direction: column;justify-content: center;">
							<u-count-to :startVal="0" :endVal="item.count" color="#fff" :fontSize="18">
							</u-count-to>
							<view class="grid-text">{{item.title}}</view>
						</view>
					</u-grid-item>
				</u-grid>
			</view>
		</view>
		<view class="main">
			<view class="main-content">
				<u-sticky :offset-top="systemInfo.navBarH">
					<view class="tabs" style="background: #fff;margin-bottom: 20upx;">
						<u-tabs :list="tabsList" :current="current" :scrollable="scrollable" :lineColor="PrimaryColor"
							:activeStyle="{ color:PrimaryColor,transform: 'scale(1.01)'}"
							:inactiveStyle="{color: '#606266',transform: 'scale(1)'}" @change="handleTab">
						</u-tabs>
					</view>
				</u-sticky>
				<view class="content-box">
					<block v-if="current==0">
						<block v-if="list.length">
							<custom-waterfalls-flow ref="waterfallsFlowRef" :value="list" imageKey="cover"
								:column="column" :columnSpace="1.5" :seat="2" @wapperClick="imageClick"
								@imageClick="imageClick" @loaded="loaded">
								<view class="item" v-for="(item,index) in list" :key="index" slot="slot{{index}}">
									<view class="content">
										<view class="title">{{item.title}}</view>

										<view style="display: flex;align-items: center;justify-content: space-between;">
											<!-- <view class="money">浏览量 {{item.views_count}}</view> -->
											<view class="money" v-if="item.integral"
												style="display: flex;align-items: center;justify-content: space-between;color:#FFC707;">
												<image style="width: 30upx;height: 30upx;"
													src="https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1665841959090.png"
													mode="widthFix">
												</image>消耗{{item.integral}}金币
											</view>
										</view>
										<view style="margin: 6rpx 0 12rpx 0;" v-if="item.label_title">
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
						</block>
						<block v-else>
							<u-empty text="暂无数据" marginTop="50%">
							</u-empty>
						</block>
					</block>
					<block v-if="current==1">
						<u-empty text="暂无数据" marginTop="50%">
						</u-empty>
					</block>
					<block v-if="current==2">
						<u-empty text="暂无数据" marginTop="50%">
						</u-empty>
					</block>
					<block v-if="current==3">
						<u-empty text="暂无数据" marginTop="50%">
						</u-empty>
					</block>
				</view>

			</view>

		</view>

	</view>
</template>

<script>
	import {
		mapState,
		mapMutations
	} from 'vuex';
	import fNavbar from '@/components/module/f-navbar/f-navbar';
	import customWaterfallsFlow from "@/components/module/custom-waterfalls-flow/custom-waterfalls-flow.vue";
	import uniLoadMore from "@/components/module/uni-load-more/uni-load-more.vue";
	import base from '@/config/baseUrl';
	import {
		getDataUserCount,
		getPostIdList,
		getUserInfo,
		getIntegralAdd,
		getIntegralSub,
		getAttentionBindUser,
		postAttentionUser,
	} from "@/config/api.js"
	export default {
		components: {
			fNavbar,
			customWaterfallsFlow,
			uniLoadMore
		},
		computed: {
			...mapState(['PrimaryColor', 'setting', 'GrayColor', "userInfo"]),
			freeSpecsButtonBackground() {
				return this.$u.colorToRgba(this.$u.rgbToHex(this.PrimaryColor), 0.75)
			},
		},
		data() {
			return {
				userinfo: {},
				systemInfo: base.systemInfo,
				attention_status: 0,
				scrollTop: 0,
				current: 0,
				isVIP: false,
				topBgCover: "https://img.syt5.com/2021/0222/20210222122545948.jpg.1680.0.jpg",
				bannerList: [{
					image_url: "https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1666094291315.png"
				}],
				count: {},
				countList: [],
				tabsList: [{
					name: '文章'
				}, {
					name: '壁纸'
				}, {
					name: '笔记'
				}, {
					name: '留言'
				}],
				column: 2,
				list: [],
				page: 1,
				pageSize: 8,
				openid: '',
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
					this.init(this.userinfo.openid);
					break;
			}
		},
		// onPullDownRefresh() {
		// 	setTimeout(() => {
		// 		this.page++;

		// 		this.getDataUserCount(this.userinfo.openid)
		// 		this.init(this.userinfo.openid);

		// 	}, 800);
		// 	uni.stopPullDownRefresh();
		// },
		onPullDownRefresh() {
			this.update(this.userinfo.openid);
		},
		onLoad(options) {
			console.log(options)
			if (options.openid) {
				this.openid = options.openid
				this.getDataUserCount(this.userinfo.openid)
				this.getAttentionBindUser(options.openid)
				this.update(this.userinfo.openid)
			}

			if (options.id) {
				this.getUserInfo(options.id)

			}
		},
		// onShow() {
		// 	if (this.userinfo.id) {
		// 		this.page = 1

		// 		this.getAttentionBindUser()
		// 		this.init(this.userinfo.openid);
		// 	}


		// },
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
			async update(openid) {
				this.page = 1;
				await this.init(openid);
				this.$refs.waterfallsFlowRef.refresh();
				uni.stopPullDownRefresh();
			},
			getUserInfo(id) {
				let that = this
				let httpData = {
					id
				}
				getUserInfo({
					params: httpData,
					custom: {
						load: false,
						isFactory: false
					}
				}).then((res) => {
					that.userinfo = res.data.data
					that.getDataUserCount(that.userinfo.openid)
					that.init(that.userinfo.openid)
				}).catch((err) => {})
			},
			getDataUserCount(openid) {
				let that = this
				let httpData = {
					openid,
					attention_openid: openid,
					page: 2
				}
				getDataUserCount({
					params: httpData,
					custom: {
						load: false,
						isFactory: false
					}
				}).then((res) => {
					that.countList = res.data
				}).catch((err) => {})
			},
			handleTab(e) {
				this.current = e.index
				switch (this.current) {
					case 0:
						this.init(this.userinfo.openid);
						break;
					case 1:

						break;
					case 2:

						break;
					case 3:

						break;
				}
			},
			init(openid) {
				this.loading = true;
				let httpData = {
					openid,
					status: 1,
					currentPage: this.page,
					pageSize: this.pageSize,
				}
				getPostIdList(httpData).then((res) => {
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
			loaded() {
				console.log('加载完成')
				this.loading = false;
				this.initPage = false;
			},
			imageClick(data) {
				if (!this.userInfo.token) {
					this.openLogin()
					return
				}
				if (this.userinfo.openid !== data.author_info.openid) {
					if (this.userinfo.integral < data.integral) {
						this.signTitle = `文章需要 ${data.integral} M币浏览，当前剩余 ${this.userinfo.integral} M币`
						this.showAd = true
						this.visible = true
					} else {
						if (data.integral > 0) {
							this.getIntegralSub(data.integral, data.id, data.title)
						}
						uni.navigateTo({
							url: '/subBlogPackages/blog-detail/blog-detail?id=' + data.id + '&title=' +
								data
								.title
						})
					}
					// 


				} else {

					uni.navigateTo({
						url: '/subBlogPackages/blog-detail/blog-detail?id=' + data.id + '&title=' +
							data
							.title
					})
				}
			},
			goPage(item) {
				console.log(item)
				if (item.open && this.userInfo.openid == item.openid) {
					uni.navigateTo({
						url: item.page
					})
				}
			},
			getAttentionBindUser(openid) {
				let that = this
				let httpData = {
					openid: that.userInfo.openid,
					attention_openid: openid
				}
				getAttentionBindUser({
					params: httpData,
					custom: {
						load: false,
						isFactory: false
					}
				}).then((res) => {
					console.log(res, '000')
					that.attention_status = res.data.attention_status
				}).catch((err) => {})
			},
			postAttention(attention_status) {
				let that = this
				let httpData = {
					openid: that.userInfo.openid,
					attention_openid: that.userinfo.openid,
					attention_status
				}
				postAttentionUser(httpData).then((res) => {
					that.attention_status = res.attention_status
				}).catch((err) => {})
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
		overflow: hidden;

		.avatar {
			width: 60px;
			height: 60px;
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
				color: #fff;
				font-weight: bold;
				font-size: 40rpx;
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
			color: #fff;
			font-size: 24rpx;
			padding-top: 6rpx;


		}
	}

	.main-content {
		.content-box {
			padding: 0 24rpx;

			.content {
				padding: 16rpx;

				.title {
					font-size: 26upx;
					color: #262626;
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
		}

	}

	.itemBox_ {
		background: #fff;
	}

	.itemBox {
		// 
		padding: 0 24rpx;
		overflow: hidden;

		.titleBox {
			padding: 32rpx 0;
			border-bottom: 1rpx solid #eee;

			.title {
				font-size: 28rpx;
			}

			.word {
				font-size: 24rpx;
				color: #999;
			}
		}

		.grid-text {
			font-size: 24rpx;
			color: #fff;
			padding-top: 10rpx;
		}
	}

	.text {
		display: inline-block;
		border: 2upx solid #E968A8;
		color: #E968A8;
		padding: 2rpx 6rpx;
		margin-top: 8upx;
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
