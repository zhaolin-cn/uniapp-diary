<!-- 
	2021/6/29
	xjm
	2524931333@qq.com 
-->
<template>
	<view>
		<public-module></public-module>
		<!-- 自定义navbar -->
		<f-navbar :title="title" fontColor="#262626" bgColor="#fff"></f-navbar>
		<view class="cu-form-group">
			<view class="title">主题</view>
			<input v-model="text" style="padding-bottom: 6.5upx;">
			<u-button color="#262626" @click="create()">生成</u-button>
		</view>


		<view class="cu-form-group">
			<view class="title">字数</view>
			<input v-model="size" type="number">
			<button @click="copy()" v-if="res" class='cu-btn bg-green shadow'>点击复制</button>
		</view>


		<view class="cu-form-group">
			<textarea auto-height maxlength="-1" v-model="res" placeholder="生成结果仅供娱乐哦!"></textarea>
		</view>
	</view>





</template>

<script>
	var _self
	import {
		createPost
	} from "@/config/api.js"
	import fNavbar from '@/components/module/f-navbar/f-navbar.vue';
	export default {
		onLoad() {
			_self = this
		},
		components: {
			fNavbar
		},
		data() {
			return {
				text: "疯狂星期四",
				size: 1000,
				res: '',
				title: "",
			}
		},
		onLoad(options) {
			this.title = options.title
		},
		methods: {
			create() {
				var that = this
				if (that.text == '') {
					plus.nativeUI.alert("主题不能为空哦!", function() {}, "提示", "好的");
				} else if (that.size == '') {
					plus.nativeUI.alert("字数不能为空哦!", function() {}, "提示", "好的");
				} else {
					let httpData = {
						text: that.text,
						size: that.size

					}
					createPost({
						params: httpData,
						custom: {
							isFactory: false,
							toast: false
						}
					}).then((res) => {
						that.res = res.data
					}).catch((err) => {})
				}
			},
			copy() {
				uni.setClipboardData({
					data: this.res
				});
			}
		}
	}
</script>

<style scoped>
	textarea {
		width: 100%;
		font-family: 'Aa';
	}

	.cu-form-group {
		margin: 20upx;
		padding: 20upx;
		/* border: 2upx solid #262626; */
		background: #fff;
		box-sizing: border-box;
	}

	.title {
		font-size: 28upx;
		font-weight: 600;
	}
</style>
