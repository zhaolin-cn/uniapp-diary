<template>
	<view>
		<!-- previous-margin指的是当前图片的左边框距离屏幕最左边的距离 -->
		<swiper :style="{height:height}" :previous-margin="margin" :next-margin="margin" @change="handlechange"
			:current="current" :circular="true" :interval="3000" :duration="1000" :autoplay="autoplay">
			<template v-if="popup">
				<swiper-item v-for="(item,index) in list" :key="index" @click="showPopup(index)">
					<view :class="['swiper-item',index==current ? 'active' : '']" :style="{width:width}">
						<image class="image" :src="item.image_url" style="width: 100%;height: 100%;"></image>
						<!-- <view class="tag-sub_score">
						<text v-if="item.isScore">M币{{item.subScore}}</text>
					</view> -->
					</view>

				</swiper-item>
			</template>
			<template v-else>
				<swiper-item v-for="(item,index) in list" :key="index" @click="click(index)">
					<view :class="['swiper-item',index==current ? 'active' : '']" :style="{width:width}">
						<image class="image" :src="item.image_url" style="width: 100%;height: 100%;"></image>
						<!-- <view class="tag-sub_score">
				<text v-if="item.isScore">M币{{item.subScore}}</text>
			</view> -->
					</view>

				</swiper-item>
			</template>
		</swiper>
	</view>
</template>

<script>
	export default {
		props: {
			list: {
				type: Array,
				default: (() => [])
			},
			autoplay: {
				type: Boolean,
				default: false
			},
			width: {
				type: String,
				default: "300rpx"
			},
			height: {
				type: String,
				default: "150rpx"
			},
			margin: {
				type: String,
				default: "200rpx"
			},
			popup: {
				type: Boolean,
				default: false
			}
		},
		data() {
			return {
				current: 0
			}
		},
		methods: {
			handlechange(e) {
				this.current = e.detail.current

			},
			showPopup(index) {
				this.$emit("showPopup", index)
			},
			click(index) {
				this.$emit("click", index)
			}
		}
	}
</script>

<style lang="scss" scoped>
	.swiper-item {
		position: relative;
		overflow: hidden;
		// width: 300rpx;
		height: 100%;
		transition: all 0.3s ease;
		text-align: center;
		transition: all 0.3s ease-in-out;
		border-radius: 10upx;
		transform: translateY(0); // 关键代码

		.image {
			position: absolute;
			left: 0;
			top: 0;
		}

		.tag-sub_score {
			position: absolute;
			left: 10upx;
			top: 10upx;
			width: 90upx;
			height: 40upx;
			line-height: 40upx;
			text-align: center;

			text {
				width: 100%;
				height: 100%;
				display: inline-block;
				background: #262626;
				color: #ffffff;
				font-size: 22upx;
			}

			z-index: 99;
		}
	}
</style>
