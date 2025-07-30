<template v-cloak>
	<view class="detail-content" :style="{'-webkit-filter': GrayColor}" v-if="postItem.title">
		<!-- 自定义navbar -->
		<f-navbar :title="postItem.title" fontColor="#262626" bgColor="#fff" :scrollTop="scrollTop" navbarType='5'
			:isShowTransparentTitle="false"></f-navbar>
		<!-- <view class="cover" :style="{ backgroundImage: `url(${postItem.cover})` }"></view> -->
		<image :src="postItem.cover" mode="widthFix" style="width: 100%;">
			<view class="main-content">
				<view class="u-flex u-p-l-20 u-p-r-20 u-p-t-20 u-p-b-20">
					<block>
						<view class="u-m-r-20" @click="goPage(postItem.author_info.id)">
							<image class="avatar" mode="aspectFill" :src="postItem.author_info.avatar">
							</image>
						</view>
						<view class="u-flex-1">
							<view class="nickName u-flex">
								<view class="name u-m-r-10"
									:style="{color:postItem.author_info.authentication==1?PrimaryColor:''}">
									{{postItem.author_info.nickname}}
								</view>
								<view class="placardLv" v-if="postItem.author_info.isVip">
									<image :src="postItem.author_info.isVipImage"></image>
								</view>
							</view>
							<view class="text"
								style="display: inline-block;padding: 2rpx 6rpx;margin-top: 8upx;font-size:18upx"
								:style="{border:'1px solid '+ PrimaryColor, color:PrimaryColor}"
								v-if="postItem.author_info.authentication===1">
								官方</view>

						</view>
						<view class="gz-content" v-if="userInfo.openid!==postItem.author_info.openid">
							<text class="black" :style="{background:PrimaryColor}" v-if="attention_status==1"
								@click="postAttention(2)">关注</text>
							<text class="gray" v-if="attention_status==2" @click="postAttention(1)">取消关注</text>
						</view>
					</block>
				</view>
				<view class="post-title  u-p-l-20 u-p-r-20">
					{{postItem.title}}
				</view>
				<view class="d-flex justify-content-between align-items-center date-count  u-p-l-20 u-p-r-20">
					<text>{{$getFormatMsgTime(postItem.createTime)}}</text>
					<view style="display: flex;align-items: center;vertical-align: middle;">
						<view class="u-flex">
							<u-icon name="https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1672152081161.png"
								color="#999999" size="20"></u-icon>
							<text style="margin-left: 6upx;">{{postItem.views_count}}</text>
						</view>
						<view class="u-flex" style="margin: 0 24rpx;">
							<u-icon name="https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1672152162009.png"
								color="#999999" size="18"></u-icon>
							<text style="margin-left: 6upx;">{{postItem.comment_count}}</text>
						</view>
						<view class="u-flex" v-if="postItem.user_post.like_status==1"
							@click="changeStatus(2,postItem,2)">
							<u-icon name="https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1672152142822.png"
								color="#999999" size="18"></u-icon>
							<text style="margin-left: 6upx;" v-if="postItem.like_count">{{postItem.like_count}}</text>
						</view>
						<view class="u-flex" v-else @click="changeStatus(2,postItem,1)">
							<u-icon name="https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1672239551767.png"
								color="#E968A8" size="18"></u-icon>
							<text style="margin-left: 6upx;color: #E968A8;">{{postItem.like_count}}</text>
						</view>

						<view class="u-flex" v-if="postItem.user_post.collect_status==1" style="margin-left:  24rpx;"
							@click="changeStatus(1,postItem,2)">
							<u-icon name="https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1672152596183.png"
								color="#999999" size="18"></u-icon>
							<!-- <text style="margin-left: 6upx;">{{postItem.like_count}}</text> -->
						</view>
						<view class="u-flex" v-else mode="" @click="changeStatus(1,postItem,1)"
							style="margin-left:  24rpx;">
							<u-icon name="https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1672238996966.png"
								color="#E968A8" size="18"></u-icon>
							<!-- 	<text style="margin-left: 6upx;color: #E968A8;">{{postItem.like_count}}</text> -->
						</view>

						<!-- 					<view class="image_icon">
							<image v-if="postItem.user_post.collect_status==1"
								src="https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1672152596183.png" mode=""
								@click="changeStatus(1,postItem,2)">
							</image>
							<image v-else src="https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1672238996966.png"
								mode="" @click="changeStatus(1,postItem,1)">
							</image>
						
						</view> -->
					</view>
				</view>
				<u-line margin="0 0 20rpx 0"></u-line>
				<block v-if="integralOpen&&userInfo.openid!==postItem.author_info.openid">
					<view class="submit" style="background:#262626" @click="showPopup">
						消耗{{postItem.integral}}M币
						观看文章
					</view>
				</block>
				<block v-else>
					<mp-html container-style="width:710rpx;" :markdown="true" ref="article"
						:content="postItem.content" />
				</block>
				<view class="video-av">
					<ad unit-id="adunit-f263845962ef80a8" ad-type="video" ad-theme="white"></ad>
				</view>
			</view>
			<u-gap height="10" bgColor="#f8f8f8"></u-gap>

			<modal custom :show="visible">
				<view class="attendance-modal">
					<view class="modal-header logo">
						<image class="modal-header" :src="setting.logo" mode="widthFix"></image>
					</view>
					<view
						class="modal-content d-flex align-items-center just-content-center flex-column font-size-sm text-color-base">
						<view>{{signTitle}}</view>
						<view></view>
					</view>
					<view class="d-flex align-items-center just-content-center">
						<u-button color="#262626" class="btn" @click="visible=false">我知道了</u-button>
						<u-button class="btn" @click="lookAd" v-if="showAd&&integralDeficiency">观看广告</u-button>
						<u-button class="btn" @click="getIntegralSub(postItem.integral, postItem.id, postItem.title)"
							v-else>消费积分</u-button>
					</view>
				</view>
			</modal>
			<view class="comment-content">
				<view class="title">
					评论列表
				</view>



				<view class="list" v-if="commentList.length">
					<block v-for="(v,i) in commentList" :key="v.id">
						<view class="u-flex-n-center u-p-l-20 u-p-r-20 u-p-t-20 u-p-b-20">


							<view class="u-m-r-20" @click="goPage(v.xcx_id,v.openid)">
								<image class="avatar" style="width: 40px;height: 40px;" mode="aspectFill"
									:src="v.avatar">
								</image>
							</view>
							<view class="u-flex-1">
								<view class="nickName u-flex">
									<view class="name u-m-r-10" :style="{color:v.authentication==1?PrimaryColor:''}">
										{{v.nickname}}
									</view>
									<view class="placardLv" v-if="v.isVip">
										<image :src="v.isVipImage" mode="heightFix"></image>
									</view>
								</view>
								<!-- 		<view class="text" style="margin-top: 4upx;margin-right: 18upx;"
									v-if="v.authentication==1">
									官方</view> -->
								<view class="text"
									style="display: inline-block;padding: 2rpx 6rpx;margin-top: 4upx;margin-right: 18upx;font-size:18upx"
									:style="{border:'1px solid '+ PrimaryColor, color:PrimaryColor}"
									v-if="v.authentication===1">
									官方</view>

								<text style="font-size: 22rpx;color: #999999">{{$getFormatMsgTime(v.createTime)}}</text>

							</view>
							<!-- 			<view class="gz-content" v-if="userInfo.openid!==v.openid">
								<text class="black" v-if="attention_status==1"
									@click="postAttention(2,v.openid)">关注</text>
								<text class="gray" v-if="attention_status==2"
									@click="postAttention(1,v.openid)">取消关注</text>
							</view> -->




						</view>
						<view class="content-comment">

							<view class="" @click="sendUserComment(v.openid,v.id,v.nickname)">
								{{v.content}}
							</view>

							<block v-if="v.children.length">
								<view class="comment-user-list" v-for="(item,index) in v.children" :key="index">
									<view class="u-flex-n-center">
										<view class="u-m-r-20" @click="goPage(item.xcx_id,item.openid)">
											<image class="avatar" style="width: 30px;height: 30px;" mode="aspectFill"
												:src="item.avatar">
											</image>

										</view>

										<view class="" @click="sendUserComment(item.openid,item.id,item.nickname)">
											<text style="color: #666666;"
												@click="sendUserComment(item.openid,item.id,item.nickname)">
												<text
													:style="{color:item.authentication==1?PrimaryColor:''}">{{item.nickname}}</text>
												：
											</text> {{item.content}}

										</view>
										<view style="font-size: 22rpx;color: #999999;margin-left: 8upx;width: auto;">
											{{$getFormatMsgTime(item.createTime)}}
										</view>
									</view>




									<view class="content-comment_q">
										<block v-if="item.children.length">
											<view class="comment-user-list" v-for="(item1,index1) in item.children"
												:key="index1">
												<view class="u-flex-n-center">
													<view class="u-m-r-20" @click="goPage(item1.xcx_id,item1.openid)">
														<image class="avatar" style="width: 30px;height: 30px;"
															mode="aspectFill" :src="item1.avatar">
														</image>
													</view>
													<view><text style="color: #666666;"
															:style="{color:item1.authentication==1?PrimaryColor:''}">{{item1.nickname}}</text>：
														{{item1.content}}
													</view>

													<view
														style="font-size: 22rpx;color: #999999;margin-left: 8upx;width: auto;">
														{{$getFormatMsgTime(item1.createTime)}}
													</view>
												</view>



											</view>
										</block>


									</view>
								</view>


							</block>

						</view>
					</block>
				</view>
				<u-empty text="暂无评论" v-else mode="comment" icon="http://cdn.uviewui.com/uview/empty/comment.png">
				</u-empty>
			</view>
			<view class="float-btn">
				<view class="image_icon">
					<!-- <image src="https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1671805782387.png" mode="">
					</image> -->
					<!-- <text class="inpt">写评论...</text> -->
					<!-- @showCommentInput="showCommentInput" -->
					<comment-input :content="content" :focus="focus" @blur="blur" :nickname="nickname"
						@sedComment="sedComment" @input="writeComment">
					</comment-input>
				</view>
				<!-- 	<view class="rt">
					<view class="image_icon" style="margin-left: 20upx;">
						<image v-if="postItem.user_post.like_status==1"
							src="https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1672152142822.png" mode=""
							@click="changeStatus(2,postItem,2)">
						</image>
						<image v-else src="https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1672239551767.png"
							mode="" @click="changeStatus(2,postItem,1)">
						</image>
					</view>
					<text style="margin:-16upx 24upx 0 0 ;color: #999999;"
						v-if="postItem.user_post.like_status==1">{{postItem.like_count==0? '':postItem.like_count}}</text>
					<text style="margin:-16upx 24upx 0 0 ;color: #E968A8;" v-else>{{postItem.like_count}}</text>
					<view class="image_icon">
						<image v-if="postItem.user_post.collect_status==1"
							src="https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1672152596183.png" mode=""
							@click="changeStatus(1,postItem,2)">
						</image>
						<image v-else src="https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1672238996966.png"
							mode="" @click="changeStatus(1,postItem,1)">
						</image>

					</view>

				</view> -->
			</view> <!-- 评论弹窗 -->


			<u-back-top :scroll-top="scrollTop" top="600"></u-back-top>
	</view>
</template>

<script>
	let videoAd = null;
	import fNavbar from '@/components/module/f-navbar/f-navbar.vue';
	import mpHtml from '../components/mp-html/dist/uni-app/components/mp-html/mp-html'
	import modal from '@/components/module/modal/modal';
	import commentInput from '@/components/module/comment-input/comment-input.vue'
	import {
		listToTree,
		debounce
	} from '@/utils/index.js'
	import {
		mapState
	} from 'vuex';
	import {
		getPostItem,
		getUserInfo,
		getIntegralAdd,
		getIntegralSub,
		postOperation,
		getAttentionBindUser,
		postAttentionUser,
		postCommentAdd,
		getCommentList
	} from "@/config/api.js"
	export default {
		components: {
			fNavbar,
			mpHtml,
			modal,
			commentInput
		},
		data() {
			return {
				focus: false,
				visible: false,
				signTitle: "",
				integralOpen: false,
				postItem: {},
				attention: 0,
				scrollTop: 0,
				showCover: true,
				commentList: [],
				attention_status: 1,
				comment_id: '',
				nickname: '请输入内容',
				integralDeficiency: false,
				content: "",
				showPopupBottom: false,
				showAd: false,

			}
		},
		computed: {
			...mapState(['PrimaryColor', 'userInfo', 'setting', 'bannerList', 'GrayColor']),
		},
		onLoad(options) {
			if (!this.userInfo.token) {
				uni.navigateTo({
					url: "/subIndexPackages/blog/blog"
				})
				return
			}
			this.adLoad()
			this.getPostItem(options.id)
			this.getCommentList(options.id)

		},
		onShareAppMessage(res) {
			let that = this
			if (res.from === 'button') { // 来自页面内分享按钮
				console.log(res.target)
			}
			return {
				title: that.postItem.title, // 默认为小程序名称
				path: '/subBlogPackages/blog-detail/blog-detail?id=' + that.postItem.id, // 默认为当前页面路径
				imageUrl: that.postItem.cover // 默认为当前页面的截图
			}
		},
		onShareTimeline(res) {
			let that = this
			return {
				title: that.postItem.title,
				imageUrl: that.postItem.cover,
				path: "/subBlogPackages/blog-detail/blog-detail?id=" + that.postItem.id
			}
		},
		onPageScroll(e) {
			this.scrollTop = e.scrollTop;
		},

		methods: {
			writeComment(e) {
				this.focus = true
				this.content = e
				// this.isShow = true
				// this.showPopupBottom = !this.showPopupBottom
			},
			blur() {
				this.focus = !this.focus
				this.nickname = "请输入内容"
			},
			/* 显示弹窗 */
			showPopup() {
				let that = this
				that.signTitle = `文章需要 ${that.postItem.integral} M币浏览，当前剩余 ${that.userInfo.integral} M币`
				if (that.userInfo.integral < that.postItem.integral) {
					that.showAd = true
					that.integralDeficiency = true
					that.visible = true
				} else {
					that.visible = true
				}


			},
			/* 显示评论输入框 */
			// showCommentInput(isShow) {
			// 	this.isShow = isShow
			// },
			/* 发送评论 */
			sedComment() {
				let that = this
				if (that.content.trim() == '' && !that.content) {
					uni.showToast({
						title: "评论不能为空哦~",
						icon: "none"
					})
					return false
				}
				let httpData = {
					content: that.content,
					openid: that.userInfo.openid,
					comment_openid: that.postItem.author_info.openid,
					post_id: that.postItem.id,
				}
				if (that.comment_id) {
					httpData.comment_id = that.comment_id
				}
				postCommentAdd(httpData).then((res) => {
					console.log(res, 'res')
					that.isShow = false
					that.getCommentList(that.postItem.id)
					that.$set(that.postItem, 'comment_count', that.postItem.comment_count + res)
					that.comment_id = ''
					that.nickname = '请输入内容'
				}).catch((err) => {
					console.log(err, 'catch')
				})
			},
			/* 获取评论列表 */
			getCommentList(id) {
				let that = this
				let httpData = {
					post_id: id,
					status: 1
				}
				getCommentList({
					params: httpData,
					custom: {
						load: false,
						isFactory: false
					}
				}).then((res) => {
					console.log(res)
					that.commentList = res.data

				}).catch((err) => {})
			},
			/* 回复好友 */
			sendUserComment(openid, id, nickname) {
				this.focus = true
				this.comment_id = id
				this.nickname = '回复：' + nickname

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
						adUnitId: "adunit-928ab005d206913e"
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
					if (res.data.data.integral > that.postItem.integral) {
						that.integralOpen = false
					} else {
						that.visible = true
					}
					that.setUserInfo(userInfo)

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
						load: false,
						isFactory: false
					}
				}).then((res) => {
					that.getUserInfo()
					that.signTitle = `观看成功获得 ${integral} M币 现剩余${that.userInfo.integral} M币`

					that.visible = true

				}).catch((err) => {})
			},
			getIntegralSub(integral, id, title) {
				let that = this
				if (that.userInfo.integral < that.postItem.integral) {
					that.visible = true
					return
				}
				let httpData = {
					openid: that.userInfo.openid,
					integral: integral,
					target_id: id,
					expense_way: '博客',
					title,
				}
				getIntegralSub({
					params: httpData,
					custom: {
						load: false,
						isFactory: false
					}
				}).then((res) => {
					that.getUserInfo()
					that.visible = false
				}).catch((err) => {})
			},
			getPostItem(id, views_count) {
				let that = this
				let httpData = {
					post_id: id,
					views_count,
					openid: this.userInfo.openid
				}
				getPostItem({
					params: httpData,
					custom: {
						isFactory: false,
						load: true,
					}
				}).then((res) => {
					console.log(res)
					that.postItem = res.data.item
					if (that.postItem.integral) {
						that.integralOpen = true
					}
					this.getAttentionBindUser()
				}).catch((err) => {})
			},
			getAttentionBindUser() {
				let that = this
				let httpData = {
					openid: that.userInfo.openid,
					attention_openid: that.postItem.author_info.openid
				}
				getAttentionBindUser({
					params: httpData,
					custom: {
						load: false,
						isFactory: false
					}
				}).then((res) => {
					console.log(res)
					that.attention_status = res.data.attention_status
				}).catch((err) => {})
			},
			/* 关注 取关*/
			postAttention: debounce(function(attention_status, openid) {
				let that = this
				let httpData = {
					openid: that.userInfo.openid,

					attention_status
				}
				if (!openid) {
					httpData.attention_openid = that.postItem.author_info.openid
				} else {
					httpData.attention_openid = openid
				}
				postAttentionUser(httpData).then((res) => {
					that.attention_status = res.attention_status
				}).catch((err) => {})
			}),
			changeStatus: debounce(function(type, data, status) {
				let that = this
				let httpData = {
					openid: that.userInfo.openid,
					attention_openid: data.author_info.openid,
					post_id: data.id
				}
				if (type == 1) {
					uni.vibrateShort({
						success: function() {
							httpData.collect_status = status
							httpData.like_status = data.user_post.like_status
							that.changeCollect(data, httpData)
						}
					});

				} else {
					uni.vibrateShort({
						success: function() {
							httpData.collect_status = data.user_post.collect_status
							httpData.like_status = status
							that.changeLike(data, httpData)
						}
					});

				}
			}),
			changeCollect: debounce(function(data, httpData) {
				postOperation(httpData).then((res) => {
					this.$set(data.user_post, 'collect_status', res.collect_status)
					this.getPostItem(data.id, 'views_count')
				}).catch((err) => {})
			}),
			changeLike: debounce(function(data, httpData) {
				let that = this
				postOperation(httpData).then((res) => {
					this.$set(data.user_post, 'like_status', res.like_status)
					if (res.like_status == 2) {
						that.$set(that.postItem, 'like_count', that.postItem.like_count += 1)
					} else {
						that.$set(that.postItem, 'like_count', that.postItem.like_count -= 1)
					}
					// this.getPostItem(data.id, 'views_count')
				}).catch((err) => {})
			}),
			goPage(id, openid) {
				uni.navigateTo({
					url: "/subMinePackages/user-info/user-info?id=" + id + '&openid=' + openid
				})
			}
		}
	}
</script>

<style lang="scss" scoped>
	// .detail-content {
	// 	height: 100vh;
	// }

	.main-content {
		padding: 20upx;
		box-sizing: border-box;
		background-color: #fff;
	}

	.video-av {
		padding: 40upx 0;
	}

	.avatar {
		width: 50px;
		height: 50px;
		border-radius: 50%;
		background-color: #fff;
	}

	.name {
		font-size: 28upx;
		padding-top: 8upx;
	}


	// .text {
	// 	display: inline-block;
	// 	// background: #E968A8;

	// 	padding: 2rpx 8rpx;
	// 	border: 2upx solid #E968A8;
	// 	color: #E968A8;
	// 	margin-top: 16upx;
	// 	font-size: 20rpx;
	// }

	.placardLv {
		image {
			width: 120rpx;
			height: 36rpx;
		}

		margin-top: -14rpx;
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
			border-radius: 6upx;

		}

		.black {
			width: 120upx;
			height: 40upx;
			text-align: center;
			line-height: 40upx;
			display: inline-block;
			color: #fff;
			border-radius: 6upx;

		}
	}

	.post-title {
		font-size: 36rpx;
		padding: 30rpx 0;
	}

	.date-count {
		color: #999999;
		padding-bottom: 30rpx;
	}

	.submit {
		margin-top: 10vw;
		width: 100%;
		height: 80rpx;
		text-align: center;
		line-height: 80rpx;
		color: #fff;
		font-size: 28rpx;
	}

	.float-btn {
		position: fixed;
		bottom: 0;
		display: flex;
		width: 100%;
		background-color: #fff;
		justify-content: space-between;
		padding-bottom: env(safe-area-inset-bottom);
		padding-right: 20upx;
		padding-left: 20upx;
		border-top: 1upx solid #eaeaea;
		z-index: 999;

		.rt {
			display: flex;
			align-items: center;
		}

		.image_icon {
			// width: 70upx;
			// height: 70upx;

			.inpt {
				width: 60vw;
				display: inline-block;
				background: #f2f2f2;
				height: 60upx;
				line-height: 60upx;
				margin-top: 10upx;
				padding: 0 20upx;
				font-size: 24upx;
				color: #999999;

			}

			image {
				width: 45upx;
				height: 45upx;
				margin: 15upx auto;

			}
		}

	}

	.comment-content {
		background-color: #fff;
		padding: 20upx 20upx 200upx 20upx;

		.title {
			font-size: 30upx;
		}
	}

	.content-comment {
		padding-left: 60px;
		font-size: 28rpx;
		line-height: 34rpx;

		.comment-user-list {
			margin-top: 14upx;
			background: #f8f8f8;
			padding: 10rpx;
		}

		&_q {
			padding-left: 20px;
		}
	}
</style>
