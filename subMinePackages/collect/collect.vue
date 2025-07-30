<template>
	<view :style="{'-webkit-filter': GrayColor}">
		<!-- 自定义navbar -->
		<f-navbar title="我的收藏" fontColor="#262626" bgColor="#ffffff"></f-navbar>
		<view class="p30">

			<u-empty text="暂无收藏" marginTop="50%" mode="comment" v-if="!attentionList.length"
				icon="http://cdn.uviewui.com/uview/empty/comment.png">
			</u-empty>
			<block v-else>
				<attention :attentionList="attentionList" @goDetailsPage="goDetailsPage">
				</attention>
			</block>

		</view>
	</view>
</template>

<script>
	import {
		mapState
	} from 'vuex';
	import fNavbar from '@/components/module/f-navbar/f-navbar.vue';
	import attention from '@/components/module/attention/attention.vue'
	import {

		postAttentionList

	} from "@/config/api.js"
	export default {
		components: {
			fNavbar,
			attention
		},
		data() {
			return {
				attentionList: [],
			};
		},
		computed: {
			...mapState(['PrimaryColor', 'userInfo', 'setting', 'GrayColor']),

		},
		onShow() {
			this.postAttentionList()
		},
		methods: {
			postAttentionList() {
				let that = this
				let httpData = {
					userId: that.userInfo.id
				}
				postAttentionList(
					httpData
				).then((res) => {
					console.log(res)
					that.attentionList = res.list
				}).catch((err) => {})
			},
			goDetailsPage(v) {
				uni.navigateTo({
					url: "/subClassifyPackages/details/details?id=" + v.id + '&cover=' + v.cover + '&remark=' + v
						.remark + '&title=' + v
						.title
				})
				this.$set(v, 'views_count', v.views_count + 1)
			},
		}
	}
</script>

<style lang="scss">

</style>
