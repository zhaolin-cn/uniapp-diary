<script>
	import store from "@/store";
	import {
		mpUpData,
		// scene
	} from '@/config/common';
	export default {
		onLaunch(e) {
			//取出缓存数据
			store.commit('setCacheData');
		},
		onShow(e) {
			// #ifdef MP
			// scene(e) //获取二维码信息
			mpUpData() //检测小程序更新
			// #endif
		},
		onHide() {
			console.log('App Hide')
		}
	}
</script>

<style lang="scss">
	@import "uview-ui/index.scss";

	// @font-face {
	// 	font-family: 'SY_Tiger';
	// 	src: url('https://static.heytea.com/taro_trial/v1/font/WenYue-XinQingNianTi-NC-W8_1.otf') format('woff2');
	// 	font-weight: normal;
	// 	font-style: normal;
	// 	font-display: swap;
	// }


	// @font-face {
	// 	font-family: 'Aa';
	// 	src: url('https://static.heytea.com/taro_trial/v1/font/NeutraTextDemiAlt.otf') format('woff2');
	// 	font-weight: normal;
	// 	font-style: normal;
	// 	font-display: swap;
	// }

@font-face {
  font-family: "SY_Tiger";
  src: url('https://static.heytea.com/taro_trial/v1/font/WenYue-XinQingNianTi-NC-W8_1.otf');
  font-weight: normal;
  font-style: normal;
  font-display: swap;
}

@font-face {
	font-family: 'Aa';
	src: url('https://static.heytea.com/taro_trial/v1/font/NeutraTextDemiAlt.otf');
}


	/* #ifndef APP-NVUE */

	@import './style/iconfont.scss';
	@import "./style/common.scss";


	page {
		position: relative;
		background-color: #f5f5f5;
		font-size: 24upx;
		// font-family: 'SY_Tiger';
		// 默哀日 颜色
		// -webkit-filter: grayscale(.95);
	}

	.col_c {
		font-family: 'Aa';
	}

	// 隐藏滚动条
	::-webkit-scrollbar {
		width: 0;
		height: 0;
		color: transparent;
	}

	/* #endif */


	.p30 {
		padding: 0 30upx;
		box-sizing: border-box;
	}

	.center {
		text-align: center;
	}

	.cover {
		position: relative;
	}

	.attendance-modal {
		.modal-header {
			width: 100%;
			margin-top: -180rpx;
			position: relative;

			image {
				width: 100%;
			}

		}

		.logo {
			position: absolute;
			left: 50%;
			transform: translateX(-50%);
			bottom: 40upx;
			width: 100upx;
			height: 100upx;
		}

		.modal-content {
			height: 200rpx;
			font-size: 26upx;
			text-align: center;
			padding-top: 80rpx;
		}

		.btn {
			width: 100%;
			border-radius: 50rem;
		}
	}

	.d-flex {
		display: flex;
	}

	.flex-column {
		-ms-flex-direction: column !important;
		flex-direction: column !important;
	}

	.justify-content-start {
		justify-content: flex-start;
	}

	.justify-content-end {
		justify-content: flex-end;
	}

	.justify-content-between {
		justify-content: space-between;
	}

	.just-content-center {
		justify-content: center;
	}

	.justify-content-evenly {
		justify-content: space-evenly !important;
	}

	.just-content-around {
		justify-content: space-around;
	}

	.align-items-start {
		align-items: flex-start;
	}

	.align-items-end {
		align-items: flex-end;
	}

	.align-items-center {
		align-items: center;
	}

	.align-items-between {
		align-items: space-between;
	}

	.align-items-around {
		align-items: space-around;
	}

	.align-items-stretch {
		align-items: stretch;
	}

	.align-items-baseline {
		-ms-flex-align: baseline !important;
		align-items: baseline !important;
	}

	/*****************************************************/
	.u-search__content {
		border-radius: 0 !important;
	}

	.u-swiper-indicator__wrapper--line {
		height: 2px !important;

		&__bar {
			height: 2px !important;
		}
	}

	.u-count-num {
		font-family: 'Aa';
	}


	.masks {
		position: fixed;
		bottom: 0;
		right: 0;
		bottom: 0;
		left: 0;
		height: 70vh;
		z-index: 10076;
		/*移动端*/
		background: rgba(0, 0, 0, 0);
		/*ie*/
		background: #000;
		opacity: 0;
		filter: alpha(opacity=0);

	}
</style>
