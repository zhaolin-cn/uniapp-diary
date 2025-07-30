<template>
	<view class="weather-container" :style="{'-webkit-filter': GrayColor}">
		<public-module></public-module>
		<!-- 自定义navbar -->
		<f-navbar :title="title" fontColor="#262626" bgColor="#fff" :scrollTop="scrollTop" navbarType='5'
			:isShowTransparentTitle="false"></f-navbar>
		<view class="cover">
			<view class="images">
				<image :src="imageUrl" />
			</view>
			<view class="mask"></view>
			<view class="title-remark">
				<view class="title">
					{{title}}
				</view>
				<view class="remark" v-if="remark!=='null'">
					{{remark}}
				</view>
			</view>
			<view class="num-gz">
				<view class="nums">
					<text>内容 {{list.length}}</text>
					<text>收藏 {{attentionNum}} </text>
				</view>
				<view class="gz-content">
					<text class="black" v-if="attention==0" @click="postAttention(1)">收藏专栏</text>
					<text class="gray" v-if="attention==1" @click="postAttention(0)">已收藏</text>
				</view>
			</view>
		</view>
		<view class="details-content">
			<custom-waterfalls-flow ref="waterfallsFlowRef" :value="list" imageKey="cover" :column="column"
				:columnSpace="1.5" :seat="2" @wapperClick="imageClick" @imageClick="imageClick" @loaded="loaded">
				<view class="item" v-for="(item,index) in list" :key="index" slot="slot{{index}}">
					<view class="content">
						<view class="title">{{item.title}}</view>
						<view style="display: flex;align-items: center;justify-content: space-between;margin-top:8upx">
							<view class="avatar" :style="{color: item.author_info.authentication==1 ? PrimaryColor
										: '' }" style="display: flex;align-items: center;justify-content: space-between;">
								<image style="width: 40upx;height: 40upx;border-radius: 50%;margin-right: 4upx;"
									:src="item.author_info.avatar" mode="widthFix">
								</image>{{item.author_info.nickname | ellipsis}}
							</view>
							<view class="money" v-if="item.integral"
								style="display: flex;align-items: center;justify-content: space-between;color:#FFC707;">
								<image style="width: 30upx;height: 30upx;"
									src="https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1665841959090.png"
									mode="widthFix">
								</image>消耗{{item.integral}}金币
							</view>
						</view>
						<view style="margin: 8rpx 0 8rpx 0;" v-if="item.label_title">
							<text class="label" v-for="(v,i) in item.label_title.split(',')" :key="i">{{v}}</text>
						</view>
						<!-- 		<view class="card"
							style="display: flex;align-items: center;justify-content: space-between;font-size: 22rpx;margin-top: 18upx;color:#7A7E83">
							<view class="count">浏览 {{item.views_count}}</view>
							<view class="count">赞 {{item.like_count}}</view>
							<view class="count">评论 {{item.comment_count}}</view>
						</view> -->
						<view class="card"
							style="display: flex;align-items: center;justify-content: space-between;vertical-align: middle;font-size: 22rpx;margin-top: 18upx;color:#7A7E83">
							<view class=" u-flex">
								<u-icon name="https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1672152081161.png"
									color="#999999" size="16"></u-icon>
								<text style="margin-left: 6upx;">{{item.views_count}}</text>
							</view>
							<view class="u-flex">
								<u-icon name="https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1672238539120.png"
									color="#999999" size="16"></u-icon>
								<text style="margin-left: 6upx;">{{item.like_count}}</text>
							</view>
							<view class="u-flex" style="margin: 0 24rpx;">
								<u-icon name="https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1672152162009.png"
									color="#999999" size="16"></u-icon>
								<text style="margin-left: 6upx;">{{item.comment_count}}</text>
							</view>
						</view>
						<!-- <view class="shop-name">{{$getFormatMsgTime(item.createTime)}}</view> -->
					</view>
				</view>
			</custom-waterfalls-flow>
			<uni-load-more :contentText="load.txt" :status="load.status" v-if="!initPage&&list.length">
			</uni-load-more>
		</view>
	</view>
</template>

<script>
	import fNavbar from '@/components/module/f-navbar/f-navbar.vue';
	import uniLoadMore from "@/components/module/uni-load-more/uni-load-more.vue";
	import customWaterfallsFlow from "@/components/module/custom-waterfalls-flow/custom-waterfalls-flow.vue";
	import {
		getLabelByPostList,
		getIntegralAdd,
		getIntegralSub,
		postAttention,
		postBindAttention
	} from "@/config/api.js"
	import {
		mapState,
		mapMutations
	} from 'vuex';
	export default {
		components: {
			fNavbar,
			customWaterfallsFlow,
			uniLoadMore
		},
		data() {
			return {
				imageUrl: "",
				remark: "",
				title: "",
				scrollTop: 0,
				id: null,
				attention: 0,
				attentionNum: 0,
				column: 2,
				list: [],
				page: 1,
				pageSize: 10,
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

			};
		},
		computed: {
			...mapState(['PrimaryColor', 'userInfo', 'setting', 'bannerList', 'GrayColor']),
			freeSpecsButtonBackground() {
				return this.$u.colorToRgba(this.$u.rgbToHex(this.PrimaryColor), 0.75)
			},
		},
		onLoad(options) {
			let that = this
			// if (!that.userInfo.token) {
			// 	uni.switchTab({
			// 		url: "/pages/classify/classify"
			// 	})
			// 	return
			// }
			that.imageUrl = options.cover
			that.title = options.title
			that.remark = options.remark
			that.id = options.id

			that.init()
			that.postBindAttention()
		},
		onReachBottom() {

			if (this.load.status == 'noMore' || this.load.status == 'noData' || this.loading) return false;
			this.load.show = true;
			this.load.status = 'loading';
			this.page++;
			this.init();
		},
		onPullDownRefresh() {
			this.update();
		},
		onPageScroll(e) {
			this.scrollTop = e.scrollTop;
		},
		onShareAppMessage(res) {
			let that = this
			if (res.from === 'button') { // 来自页面内分享按钮
				console.log(res.target)
			}
			return {
				title: that.remark, // 默认为小程序名称
				path: "/subClassifyPackages/details/details?id=" + that.id + '&cover=' + that.imageUrl + '&remark=' + that
					.remark + '&title=' + that
					.title,
				imageUrl: that.imageUrl // 默认为当前页面的截图
			}
		},
		async update() {
			this.page = 1;
			await this.init();
			this.$refs.waterfallsFlowRef.refresh();
			uni.stopPullDownRefresh();
		},
		onShareTimeline(res) {
			let that = this
			return {
				title: that.remark,
				imageUrl: that.imageUrl,
				path: "/subClassifyPackages/details/details?id=" + that.id + '&cover=' + that.imageUrl + '&remark=' + that
					.remark + '&title=' + that
					.title
			}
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
			postAttention(flag) {
				let that = this
				let httpData = {
					userId: that.userInfo.id,
					cateId: that.id,
					flag
				}
				postAttention(
					httpData
				).then((res) => {
					that.attention = res.flag
					that.attentionNum = res.num
				}).catch((err) => {})
			},
			postBindAttention() {
				let that = this
				let httpData = {
					userId: that.userInfo.id,
					cateId: that.id,
				}
				postBindAttention(
					httpData
				).then((res) => {

					that.attention = res.flag
					that.attentionNum = res.num
				}).catch((err) => {})
			},
			// 获取博客列表
			init() {
				let httpData = {
					id: this.id,
					status: 1,
					currentPage: this.page,
					pageSize: this.pageSize,
				}
				getLabelByPostList(
					httpData
				).then((res) => {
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
				}).catch((err) => {
					console.log(err, 'catch')
				})
			},
			loaded() {
				console.log('加载完成')
				this.loading = false;
				this.initPage = false;
			},
			imageClick(data) {
				if (!this.userInfo.token) {
					this.openLogin()
				} else {
					this.$set(data, 'views_count', data.views_count + 1)
					uni.navigateTo({
						url: '/subBlogPackages/blog-detail/blog-detail?id=' + data.id + '&title=' +
							data
							.title
					})
				}
			}
		}
	}
</script>

<style lang="scss" scoped>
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

	.details-content {
		padding: 30upx;
	}

	.cover {
		position: relative;
		height: 450upx;
		background-repeat: no-repeat;
		background-size: cover;
		overflow: hidden;

		.images {
			width: 100%;
			position: absolute;
			left: 0;
			top: 0;
			height: 450upx;

			image {
				width: 100%;
				height: 100%;
			}
		}

		.mask {
			position: absolute;
			top: 0;
			right: 0;
			left: 0;
			bottom: 0;
			width: 100%;
			height: 100%;
			background: rgba(0, 0, 0, .4);
		}

		.title-remark {
			position: absolute;
			left: 30upx;
			right: 30upx;
			top: 180upx;

			.title {
				font-size: 40upx;
				font-weight: 500;
				color: #fff;
				margin-bottom: 20upx;
			}

			.remark {
				color: #f3f3f3;
				line-height: 34upx;
			}
		}

		.num-gz {
			position: absolute;
			left: 30upx;
			right: 30upx;
			bottom: 20upx;
			color: #ffffff;
			display: flex;

			align-items: center;

			.nums {
				flex: 1;

				text {
					margin-right: 40upx;
				}
			}

			.gz-content {

				.gray {
					width: 120upx;
					height: 40upx;
					text-align: center;
					line-height: 40upx;
					display: inline-block;
					background: #fff;
					color: #999999;
					border-radius: 6upx;

				}

				.black {
					width: 120upx;
					height: 40upx;
					text-align: center;
					line-height: 40upx;
					display: inline-block;
					background: #E968A8;
					color: #fff;
					border-radius: 6upx;

				}
			}
		}
	}

	.avatar {
		font-size: 22upx;
	}
</style>
