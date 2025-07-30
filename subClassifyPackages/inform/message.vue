<template>
	<view class="message-container" :style="{'-webkit-filter': GrayColor}">
		<public-module></public-module>
		<f-navbar title="消息" fontColor="#262626" bgColor="#fff" :leftIconColor="leftIconColor" navbarType="4">
		</f-navbar>

		<view class="message-action">
			<scroll-view class="content" scroll-y="true" @scrolltolower="lower">

				<u-swipe-action>
					<u-swipe-action-item :options="v.options" v-for="(v,i) in messageList" :name="i" :key="v.id"
						@click="HandleOption">
						<view class="swipe-action-item" @click="HandleInformPage(v)">
							<view class="flex-action">
								<view class="avatar">
									<image :src="v.avatar" mode=""></image>
								</view>
								<view class="swipe-info">
									<view class="name">
										{{v.name}}
									</view>
									<view class="message">
										{{v.message}}
									</view>
								</view>
							</view>
							<view class="num-date">
								<view class="date">
									{{formatTime(v.createTime)}}
								</view>
								<view class="num">
									<u-badge type="error " max="99" :value="v.num"></u-badge>
								</view>
							</view>
						</view>
					</u-swipe-action-item>
				</u-swipe-action>

			</scroll-view>

		</view>
		<!-- 	<u-empty text="暂无消息" marginTop="50%" mode="message" icon="http://cdn.uviewui.com/uview/empty/message.png">
			</u-empty> -->

	</view>
</template>

<script>
	import {
		getFormatMsgTime
	} from '@/utils'
	import {
		mapState
	} from 'vuex';
	import fNavbar from '@/components/module/f-navbar/f-navbar.vue';
	export default {
		components: {
			fNavbar
		},
		data() {
			return {
				formatTime: getFormatMsgTime,
				messageList: []
			};
		},
		computed: {
			...mapState(['PrimaryColor', 'userInfo', 'logo', 'GrayColor']),

		},
		onShow() {
			this.GetDataList()
		},
		methods: {
			GetDataList() {
				setTimeout(() => {
					this.messageList = [{
							id: 1,
							avatar: "https://vkceyugu.cdn.bspapp.com/VKCEYUGU-26b0e382-11f9-41c9-b312-53cc542848e4/c14ef0a9-1931-475d-bc6b-4736c6304de2.png",
							name: "系统通知",
							message: "由于疫情管控，出入园区需要测量体温，打开健康宝扫码",
							num: 2,
							createTime: "2022-08-12 22:41:22",
							options: [{
								text: '删除'
							}],
							inFormType: 1,
						},
						{
							id: 2,
							avatar: "https://vkceyugu.cdn.bspapp.com/VKCEYUGU-26b0e382-11f9-41c9-b312-53cc542848e4/b32ad0da-b48e-4966-b561-66b54aa6d4a0.jpeg",
							name: "十年九夏",
							message: "在干嘛？",
							num: 897,
							createTime: "2022-08-11 11:41:22",
							options: [{
								text: '删除'
							}],
							inFormType: 2,
						},
						{
							id: 3,
							avatar: "https://vkceyugu.cdn.bspapp.com/VKCEYUGU-26b0e382-11f9-41c9-b312-53cc542848e4/0a4c2e77-2e31-4098-b943-be503d181506.png",
							name: "SUND",
							message: "中午吃啥？",
							num: 0,
							createTime: "2022-08-11 22:41:22",
							options: [{
								text: '删除'
							}],
							inFormType: 2,
						}
					]

				}, 800)
			},
			HandleInformPage(v) {
				if (v.inFormType == 2) {
					uni.navigateTo({
						url: "/subClassifyPackages/inform/chat?id=" + v.id + '&title=' + v.name + '&avatar=' + v
							.avatar
					})
				} else {
					uni.navigateTo({
						url: "/subClassifyPackages/inform/inform"
					})
				}
			},
		}
	}
</script>

<style lang="scss" lang="scss">
	.message-action {
		margin-top: 1upx;
		padding: 20upx 0 0 0;
		background: #FFF;

		.swipe-action-item {
			width: 100%;
			height: 100upx;
			padding: 10upx;
			position: relative;

			.flex-action {
				display: flex;
				align-items: center;
				padding: 0 30upx;

				.avatar {
					height: 80upx;
					width: 80upx;
					margin-right: 20upx;
					flex-shrink: 0;
					border-radius: 8upx;
					overflow: hidden;

					image {
						width: 100%;
						height: 100%;
					}
				}

				.swipe-info {
					// flex: 1;
					width: 60%;

					.name {
						font-size: 26upx;
						// font-weight: 600;
						margin-bottom: 8upx;
						color: $theme-text-color;
					}

					.message {
						width: 100%;
						display: inline-block;
						white-space: nowrap;
						// width: 100%; 
						overflow: hidden;
						text-overflow: ellipsis;
						color: $gray-color;
						font-size: 22upx;
					}
				}
			}

			.num-date {
				color: $gray-color;

				.date {
					position: absolute;
					right: 70upx;
					top: 10upx;
					font-size: 20upx;
				}

				.num {
					position: absolute;
					right: 70upx;
					top: 50upx;
				}
			}
		}
	}
</style>
