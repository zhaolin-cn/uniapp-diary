<template>
	<view class="sixty-seconds-content">
		<view class="date" v-if="data.time[0]">
			<text>{{data.time[0]}}</text>
			<text> {{data.time[1]}}</text>
			<text>{{data.time[2]}}</text>

		</view>
		<view class="list">
			<view class="item" v-for="(v,i) in data.data" :key="i"
				:style="[{animation: 'show  ' + ((i+1)*0.2+.2) + 's'}]">
				<text>{{i+1}}.</text> {{v}}
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		props: {
			data: {
				type: Object,
				default: {
					data: {},
					time: [],
					name: ""
				}
			}
		},
		data() {
			return {

			};
		},


	}
</script>

<style lang="scss" scoped>
	.sixty-seconds-content {
		padding: 40upx 20upx;

		.date {
			margin-bottom: 20upx;

			text {
				margin-right: 20upx;
			}
		}

		.list {


			.item {
				padding: 20upx;
				background: #fff;
				margin-bottom: 20upx;
				line-height: 28upx;
				color: #606266;
				border-radius: 10upx;

				text {
					color: #262626;
				}

				&:last-child {
					background: #262626;
					color: #fff;

					text {
						color: #fff;
					}
				}
			}
		}
	}
</style>
