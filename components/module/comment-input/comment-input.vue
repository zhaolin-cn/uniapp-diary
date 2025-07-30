<template>
	<view class="inpt-content flex">
		<input type="text" placeholder-class="col_c" v-model="value" :placeholder="nickname" maxlength="50"
			confirm-type="done" adjust-position :auto-blur="true" :focus="focus" @blur="blur"
			@keyboardheightchange="keyboardheightchange" />
		<text class="btn gray" v-if="value.trim() == '' || !value">发表</text>
		<text class="btn yellow" @click="sedComment" v-else>发表</text>
	</view>
</template>

<script>
	import {
		mapState,
		mapMutations
	} from 'vuex';
	export default {
		name: "comment-input",
		props: {
			nickname: {
				type: String,
				default: "请输入内容"
			},
			content: {
				type: String,
				default: ""
			},
			focus: {
				type: Boolean,
				default: false,
			}
		},


		data() {
			return {
				// content: '',

			};
		},
		computed: {
			...mapState(['showWxLogin', 'PrimaryColor']),
			value: {
				get() {
					return this.content
				},
				set(val) {
					this.$emit('input', val)
				}
			}
		},

		methods: {
			sedComment() {

				this.$emit('sedComment', this.value)
				this.value = ''
			},
			keyboardheightchange(e) {
				console.log(e)
			},
			blur() {
				this.$emit('blur')
			}
		}

	}
</script>

<style lang="scss" scoped>
	.flex {
		display: flex;
	}

	// 评论
	.inpt-content {
		position: fixed;
		left: 0;
		bottom: env(safe-area-inset-bottom);
		height: 100upx;
		width: 100%;
		background-color: #ffffff;
		z-index: 9999;
		font-size: 24upx;
		padding: 0 30upx;

		input {
			flex: 1;
			height: 60upx;
			background-color: #ebebeb;
			padding: 15upx 0 15upx 20upx;
			margin-top: 20upx;
			font-size: 24upx;
		}

		.gray {
			background-color: #7A7E83;
		}

		.yellow {
			background-color: #E968A8;
		}

		.btn {
			width: 100upx;
			margin-left: 20upx;
			display: inline-block;
			height: 60upx;
			margin-top: 20upx;
			text-align: center;
			line-height: 60upx;
			color: #fff;
			border-radius: 4upx;
		}
	}
</style>
