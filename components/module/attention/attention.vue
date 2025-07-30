<template>
	<view>
		<view class="products" v-if="userInfo.id&&attentionList.length">
			<view class="product" v-for="(product, key) in attentionList" :key="key" @click="goDetailsPage(product)">
				<ad unit-id="adunit-b8a58b03e4db754b" v-if="key%6==0" style="margin-bottom: 20upx;"></ad>
				<view class="item-menu-image" :style="{ backgroundImage: `url(${product.image_url})` }">

					<view class="item-menu-image_content">
						<view class="item-menu-image_content_count" v-if="product.postNum">
							共{{product.postNum}}篇文章
						</view>
						<view class="item-menu-image_content_list">

							<view class="item-menu-image_content_list_title"># {{product.title}}</view>

							<view class="remark" v-if="product.remark">
								{{product.remark}}
							</view>
							<view class="item-menu-image_content_list_view_like">
								<view class="view">
									浏览 {{product.views_count}}
								</view>
								<view class="like">
									喜欢 {{product.like_count}}
								</view>
								<view class="comment">
									评论 {{product.comment_count}}
								</view>
							</view>
						</view>

					</view>

				</view>

			</view>

		</view>
		<view class="go-login" v-else-if="!userInfo.id" @click="openLogin">
			去登录
		</view>

		<u-empty v-else text="暂无关注" marginTop="50%" mode="list" icon="http://cdn.uviewui.com/uview/empty/list.png">
		</u-empty>
	</view>
</template>

<script>
	import {
		mapState
	} from 'vuex';
	export default {
		props: {
			attentionList: {
				type: Array,
				default: () => {
					[]
				}
			}
		},
		computed: {
			...mapState(['PrimaryColor', 'userInfo', 'logo', 'bannerList', 'cateList', 'GrayColor']),
		},
		data() {
			return {

			}
		},
		methods: {
			openLogin() {
				this.$emit("openLogin")
			},
			goDetailsPage(product) {
				this.$emit("goDetailsPage", product)
			}
		}
	}
</script>

<style lang="scss" scoped>
	.products {
		// display: flex;
		// flex-direction: column;
	}

	.product {
		// display: flex;
		// align-items: center;
		margin-top: 20rpx;

		&:last-child {
			margin-bottom: 60rpx;
		}

		.item-menu-image {
			position: relative;
			width: 100%;
			height: 120px;
			background-repeat: no-repeat;
			background-size: cover;

			&_content {
				width: 100%;
				height: 120px;
				background: rgba(0, 0, 0, 0.5);
				border-radius: 10upx;

				&_count {
					position: absolute;
					top: 0;
					right: 0;
					border-radius: 0 10upx 0 10upx;
					color: #fff;
					background: rgba(0, 0, 0, 0.4);
					padding: 8upx 16upx;
				}

				&_list {
					position: absolute;
					top: 40upx;
					left: 30upx;
					right: 30upx;

					&_title {
						color: #fff;
						font-size: 30upx;
						line-height: 50upx;
					}

					&_view_like {
						display: flex;
						justify-content: space-between;
						align-items: center;
						color: #e2e2e2;
						font-size: 24upx;
						padding-top: 30upx;
					}

					.remark {
						color: #e2e2e2;
						line-height: 30upx;
						overflow: hidden;

						text-overflow: ellipsis;

						display: -webkit-box;

						-webkit-line-clamp: 2;

						-webkit-box-orient: vertical;
					}
				}
			}
		}
	}

	.go-login {
		// position: fixed;
		// left: 50%;
		// top: 50%;
		// transform: translate(-50%,-50%);
		// padding-top: 50vh;
		margin: 45vh auto;
		background: #262626;
		height: 60upx;
		width: 140upx;
		line-height: 60upx;
		text-align: center;
		font-size: 28upx;
		color: #fff;
	}
</style>
