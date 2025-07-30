<template>
	<view :style="{'-webkit-filter': GrayColor}">
		<!-- 自定义navbar -->
		<f-navbar title="消费记录" fontColor="#262626" bgColor="#ffffff"></f-navbar>
		<view v-if="list.length">
			<u-swipe-action>
				<u-swipe-action-item :options="options" :name="v.target_id" v-for="(v,i) in list" :key="i" @click="del">
					<view class="swipe-action u-border-top u-border-bottom p-10" @click="goPage">
						<view class="swipe-action__content">
							<text class="swipe-action__content__text"><text
									class="expense-way">【{{v.expense_way}}】</text>{{v.title}}</text>
							<text class="swipe-action__content__text add"
								v-if="v.integral_type==1">{{'+'+v.integral}}</text>
							<text class="swipe-action__content__text sub" v-else>{{'-'+ v.integral}}</text>
						</view>
						<view class="swipe-action__content">

							<text class="swipe-action__content__text time">{{v.createTime}}</text>
							<!-- <text class="swipe-action__content__text">{{v.title}}</text> -->
						</view>
					</view>
				</u-swipe-action-item>
			</u-swipe-action>
		</view>
		<view class="p30" v-else>

			<u-empty text="暂无记录" marginTop="50%" mode="history" icon="http://cdn.uviewui.com/uview/empty/history.png">
			</u-empty>
		</view>
	</view>
</template>

<script>
	import {
		getIntegralLog
	} from '@/config/api.js';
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
				list: [],
				options: [{
					text: '删除'
				}]
			}
		},
		computed: {
			...mapState(['userInfo', 'GrayColor']),
		},
		onShow() {
			this.getIntegralLogDataList()
		},
		methods: {
			getIntegralLogDataList() {
				let that = this
				let httpData = {
					user_id: that.userInfo.id
				}
				getIntegralLog({
					params: httpData,
					custom: {
						isFactory: false
					}
				}).then((res) => {
					// console.log(res)
					that.list = res.data.list
				}).catch((err) => {})
			},
			del(i) {
				console.log(i)
			},
			goPage() {
				console.log(1)
			}
		}

	}
</script>

<style lang="scss" scoped>
	.swipe-action {
		padding: 20upx 20upx 10upx 20upx;

		&__content {
			display: flex;
			justify-content: space-between;
			font-size: 26upx;
			line-height: 40upx;

			.expense-way {
				color: #E968A8;
			}

			.sub {
				color: #262626;
				font-size: 30upx;
			}

			.add {
				color: #E968A8;
				font-size: 30upx;
			}

			.time {
				font-size: 24upx;
			}
		}
	}
</style>
