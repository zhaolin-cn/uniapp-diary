<template>
	<view class="search-container" :style="{'-webkit-filter': GrayColor}">
		<public-module></public-module>
		<f-navbar title="搜索" fontColor="#262626" bgColor="#fff" :leftIconColor="leftIconColor"></f-navbar>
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
			<view class="search" style="background: #fff;">
				<u-search :label="tabsList[current].name" placeholder-class="col_c" :showAction="true"
					:inputStyle="inputStyle" focus v-model="keyWord" placeholder="请输入关键词搜素" actionText="取消"
					:animation="true" @custom="custom" @search="search">
				</u-search>
			</view>
		</u-sticky>
		<u-gap height="10" bgColor="#f2f2f2" v-if="!keyWord"></u-gap>
		<view class="b-list" v-if="current==0&&keyWord&&list.length">
			<view class="item" v-for="v,i in list" :key="i" @click="navPost(v.id,v.title,v.integral)">
				<view class="cover">
					<image :src="v.cover" mode="widthFix"></image>
				</view>
				<view class="info">
					<view class="title clamp">
						{{v.title}}
					</view>
					<view style="display: flex;align-items: center;justify-content: space-between;margin-top:8upx">
						<view class="avatar" :style="{color: v.author_info.authentication==1 ? PrimaryColor
						: '' }" style="display: flex;align-items: center;justify-content: space-between;">
							<image style="width: 40upx;height: 40upx;border-radius: 50%;margin-right: 4upx;"
								:src="v.author_info.avatar" mode="widthFix">
							</image>{{v.author_info.nickname | ellipsis}}
						</view>
						<view class="money" v-if="v.integral"
							style="display: flex;align-items: center;justify-content: space-between;color:#FFC707;">
							<image style="width: 30upx;height: 30upx;"
								src="https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1665841959090.png"
								mode="widthFix">
							</image>消耗{{v.integral}}金币
						</view>
					</view>
					<view class="tags" v-if="v.label_title">
						<text v-for="item,index in v.label_title.split(',')" :key="index">{{item}}</text>
					</view>
					<view class="card"
						style="display: flex;align-items: center;justify-content: space-between;vertical-align: middle;font-size: 22rpx;margin-top: 18upx;color:#7A7E83">
						<view class=" u-flex">
							<u-icon name="https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1672152081161.png"
								color="#999999" size="16"></u-icon>
							<text style="margin-left: 6upx;">{{v.views_count}}</text>
						</view>
						<view class="u-flex">
							<u-icon name="https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1672238539120.png"
								color="#999999" size="16"></u-icon>
							<text style="margin-left: 6upx;">{{v.like_count}}</text>
						</view>
						<view class="u-flex" style="margin: 0 24rpx;">
							<u-icon name="https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1672152162009.png"
								color="#999999" size="16"></u-icon>
							<text style="margin-left: 6upx;">{{v.comment_count}}</text>
						</view>
					</view>
				</view>
			</view>
		</view>
		<view class="c-list" v-if="current==1&&keyWord&&list.length">
			<view class="item" v-for="v,i in list" :key="i" @click="navCartoon(v.id,v.title)">
				<view class="cover" :style="{ backgroundImage: 'url(' + v.vertical_image_url + ')' }">
					<view class="info">
						<view class="title clamp">
							{{v.title}}
						</view>
						<view class="tags">
							<text v-for="item,index in v.category.slice(0,3)" :key="index">{{item}}</text>
						</view>
					</view>
				</view>

			</view>
		</view>

		<view class="search-content" v-if="!keyWord">
			<view class="history" v-if="searchHistoryList.length">
				<view class="text-icon">
					<text>搜索历史</text>
					<view class="icon" @click="clear">
						<u-icon name="trash" color="#262626" size="20"></u-icon>
					</view>
				</view>
				<view class="tag-list">
					<text v-for="(v,i) in searchHistoryList" :key="i" @click="goPage(v)">{{v.title}}</text>
				</view>
			</view>

		</view>
	</view>
</template>

<script>
	import {
		fn1
	} from '@/utils/index.js'
	import {
		mapState,
		mapMutations
	} from 'vuex';
	import {
		// getKuaiKanSearch,
		getPostList
	} from "@/config/api.js"
	import fNavbar from '@/components/module/f-navbar/f-navbar.vue';
	import modal from '@/components/module/modal/modal';
	import base from '@/config/baseUrl';
	export default {
		components: {
			fNavbar
		},
		data() {
			return {
				keyWord: "",
				inputStyle: {
					color: "#262626"
				},
				systemInfo: base.systemInfo,
				searchHistoryList: [],
				current: 0,
				list: [],
				showAd: false,
				visible: false,
				signTitle: "待开发",
				tabsList: [{
					name: '博客'
				}, {
					name: '壁纸',
					disabled: true
				}, {
					name: '代码',
					disabled: true
				}]
			};
		},
		watch: {
			keyWord(newVal, oldVal) {
				if (newVal.trim() == '' && !newVal) {
					this.list = []
				}
			}
		},
		computed: {

			...mapState(['PrimaryColor', 'userInfo', 'GrayColor', 'setting']),
		},
		onShow() {
			this.searchHistoryList = JSON.parse(uni.getStorageSync('searchList') || '[]')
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
			custom() {
				uni.navigateBack()
			},
			clear() {
				uni.showToast({
					title: '已清空',
					icon: 'none'
				});
				uni.removeStorage({
					key: 'searchList'
				});
				this.searchHistoryList = [];
			},
			handleTab(e) {
				this.current = e.index
				this.list = []
				this.keyWord = ""
			},
			goPage(v) {
				let url = ''
				switch (v.current) {
					case 0:
						if (!this.userInfo.token) {
							this.openLogin()

						}
						// else if (this.userInfo.integral < v.integral) {
						// 	this.signTitle = `文章需要 ${v.integral} M币浏览，当前剩余 ${this.userInfo.integral} M币`
						// 	this.showAd = true
						// 	this.visible = true
						// }
						else {
							url = "/subBlogPackages/blog-detail/blog-detail?id=" + v.id + '&title=' + v.title
						}



						break;
					case 1:
						url = "/subIndexPackages/cartoon/details?id=" + v.id
						break;
					case 2:
						url = ''
						break;
					case 3:
						url = ''
						break;
				}
				uni.navigateTo({
					url
				})
			},
			search(keyword) {


				switch (this.current) {
					case 0:
						this.getPostList()
						break;
					case 1:
						console.log('漫画')
						// this.getKuaiKanSearch()
						break;
					case 2:

						break;
					case 3:

						break;
				}
			},
			save(keyword) {

				if (this.searchHistoryList.includes(keyword)) {
					let i = this.searchHistoryList.indexOf(keyword);
					this.searchHistoryList.splice(i, 1);
					//把现在搜索的放在数组的前面
					this.searchHistoryList.unshift(keyword)
				} else {
					this.searchHistoryList.unshift(keyword)
					console.log(this.searchHistoryList)
					let data = fn1(this.searchHistoryList)
					uni.setStorageSync('searchList', JSON.stringify(data))
				}
			},
			// getKuaiKanSearch() {
			// 	let that = this
			// 	let httpData = {
			// 		title: that.keyWord
			// 	}
			// 	getKuaiKanSearch({
			// 		params: httpData,
			// 		custom: {
			// 			isFactory: false,
			// 			toast: false
			// 		}
			// 	}).then((res) => {
			// 		that.list = res.data.hit
			// 	}).catch((err) => {})
			// },
			getPostList() {
				let that = this
				let httpData = {
					title: that.keyWord,
					status: 1,
					currentPage: 1,
					pageSize: 100,
				}
				getPostList(httpData).then((res) => {
					that.list = res.list
				}).catch((err) => {})
			},
			// navCartoon(id, title) {
			// 	if (!this.userInfo.token) {
			// 		this.openLogin()
			// 		return
			// 	}
			// 	let data = {
			// 		current: this.current,
			// 		id,
			// 		title
			// 	}
			// 	this.save(data)
			// 	uni.navigateTo({
			// 		url: "/subIndexPackages/cartoon/details?id=" + id
			// 	})
			// },
			navPost(id, title, integral) {
				if (!this.userInfo.token) {
					this.openLogin()
					return
				} else {
					let data = {
						current: this.current,
						id,
						title,
						integral
					}
					this.save(data)
					uni.navigateTo({
						url: "/subBlogPackages/blog-detail/blog-detail?id=" + id + '&title=' + title
					})
				}

			},



		}
	}
</script>

<style lang="scss" scoped>
	.search-container {
		background: #fff;
		height: 100vh;
	}

	.search {
		padding: 20upx 30upx 40upx 30upx;
	}

	.search-content {
		padding: 50upx 30upx 40upx 30upx;

		.history {
			text {
				font-size: 30upx;
			}

			.text-icon {
				width: 100%;
				display: flex;
				justify-content: space-between;
			}

			.tag-list {
				padding-top: 18upx;

				text {
					display: inline-block;
					font-size: 26upx;
					background: #f2f2f2;
					padding: 8upx 10upx;
					margin-right: 10upx;
					color: #666666;
					margin-bottom: 10upx;
				}
			}
		}
	}

	.c-list {
		padding: 0 30upx;
		// padding: 20upx;
		width: 100%;
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		grid-gap: 20upx;
		box-sizing: border-box;

		.item {
			position: relative;
			height: auto;
			// padding: 4upx;
			border-radius: 10upx;
			padding: 20upx;
			margin-bottom: 14upx;
			box-sizing: border-box;
			box-shadow: 0 2upx 10upx rgba(212, 212, 212, 0.8);
			overflow: hidden;

			.cover {
				position: absolute;
				left: 0;
				top: 0;
				width: 100%;
				height: 38vw;
				background-repeat: no-repeat;
				background-size: 100% 100%;

				.info {
					position: absolute;
					bottom: 0;
					width: 100%;
					left: 0;
					background-color: hsla(0, 0%, 100%, 0.9);
					padding: 0 10upx 10upx;

					.title {
						font-size: 22upx;
						margin: 8upx 0;
					}

					.tags {
						font-size: 22upx;

						text {
							padding: 0 4upx;
							background: #262626;
							color: #fff;

							&:nth-child(2) {
								margin: 0 4upx;
							}
						}
					}
				}
			}
		}
	}

	.b-list {
		padding: 0 30upx;
		// padding: 20upx;
		width: 100%;
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		grid-gap: 20upx;
		box-sizing: border-box;

		.item {
			position: relative;
			// height: 38vw;
			// padding: 4upx;
			// padding: 20upx;
			border-radius: 10upx;
			margin-bottom: 14upx;
			box-sizing: border-box;
			box-shadow: 0 2upx 10upx rgba(212, 212, 212, 0.8);
			overflow: hidden;

			.cover {
				// position: absolute;
				// left: 0;
				// top: 0;
				width: 100%;
				height: auto;
				background-repeat: no-repeat;
				background-size: 100% 100%;

				image {
					width: 100%;
					height: 100%;
				}

			}

			.info {
				// position: absolute;
				// bottom: 0;
				// width: 100%;
				// left: 0;
				padding: 20upx;
				background-color: hsla(0, 0%, 100%, 0.9);
				padding: 0 10upx 10upx;

				.title {
					font-size: 26upx;
					margin: 8upx 0;
				}

				.tags {
					font-size: 22upx;
					border-radius: 4upx;

					text {
						padding: 0 4upx;

						background: #262626;
						color: #fff;

						&:nth-child(2) {
							margin: 0 4upx;
						}
					}
				}
			}
		}
	}
</style>
