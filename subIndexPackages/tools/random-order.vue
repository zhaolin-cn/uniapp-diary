<template>
	<view class="random-order">
		<!-- 自定义navbar -->
		<f-navbar title="随机点餐" fontColor="#262626" bgColor="#ffffff"></f-navbar>
		<view class="order-list">
			<view class="order-list_item" :style="{color: i==current ? bgColor:'#fff'}" v-for="(v,i) in list">
				{{v}}
			</view>
		</view>
		<view class="bottom-fiexd">
			<view class="order-title" :style="{color: bgColor}">
				
				<text v-if="current!==-1">{{list[current]}}</text>
				<text v-else style="color:#262626">{{list[0]}}</text>
			</view>
			<view class="start-end">
				<view class="start">
					<u-button color="#262626" text="开始" @click="start"></u-button>
				</view>
				<view class="end">
					<u-button plain text="暂停" @click="end"></u-button>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	import fNavbar from '@/components/module/f-navbar/f-navbar.vue';
	export default {
		components: {
			fNavbar
		},
		data() {
			return {
				current: -1,
				list: ['西红柿炒蛋', '青椒土豆丝',
					'酸辣白菜', '香菇菜心',
					'家常豆腐', '韭黄炒蛋',
					'酸辣土豆丝', '鱼香茄子',
					'青椒干丝', '香葱跑蛋',
					'刀豆土豆', '麻婆豆腐',
					'酱扒茄子', '蚂蚁上树',
					'干煸刀豆', '蛋黄豆腐',
					'清炒芦笋', '上汤芦笋',
					'干烧鲫鱼', '木顺肉',
					'辣子鸡', '笋炒猪肝',
					'京酱肉丝',
					'梅菜扣肉饭', '茄汁排条饭',
					'川味回锅肉饭', '台式香肠饭',
					'葱烤大排饭', '糖醋排骨饭',
					'水晶虾仁饭', '椒盐排条饭',
					'糟溜鱼片饭', '西红柿炒蛋饭',
					'葱烤鲫鱼饭', '酱鸭腿饭',
					'油爆虾', '川香牛肉饭',
					'咖喱鸡块饭', '吉利牛排饭',
					'麻辣鱼块饭', '扬州狮子头饭',
					'香波咕老肉饭', '香酥鸡排饭',
					'干煎带鱼饭', '罗宋汤',
					'番茄蛋汤',
					'西湖牛肉羹',
					'冬瓜小排汤',
					'酸菜豆腐黄鱼汤',
					'冬瓜扁尖汤',
					'榨菜蛋汤',
					'芥菜豆腐羹',
					'红烧带鱼', '海带炖肉',
					'土豆牛肉', '红烧翅根',
					'虎眼丸子', '红烧平快餐菜谱鱼',
					'红烧瓦块鱼', '冬瓜煨腔骨',
					'红烧鸡块', '东坡肉炖海带',
					'川府牛腩', '梅嚣菜扣肉',
					'糖醋里脊', '红油飘香骨',
					'菠萝古老肉', '红烧排骨',
					'炸翅根', '大枣牛肉',
					'菠萝排骨', '鲜菇鸡块',
					'土豆烧肉'
				],
				switchss: true,
				bgColor: '#262626',
				timer: null
			}
		},
		onShareAppMessage: function(res) {
			let that = this;
			return {
				title:"原来世上最长期的关怀，是记得按时吃饭！",
				path: '/subIndexPackages/tools/random-order',
				imageUrl: "https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1666342967085.jpg",
				success: function(res) {
					uni.showToast({
						title: '分享成功！',
						icon: 'success'
					})
				},
				fail: function() {
					uni.showToast({
						title: '分享失败！',
						icon: 'error',
					})
				}
			}
		},
		// computed: {
		// 	dateState() {
		// 		let date = new Date();
		// 		if (date.getHours() >= 6 && date.getHours() < 12) {
		// 			return "吃早餐，随机点菜"
		// 		} else if (date.getHours() >= 12 && date.getHours() < 18) {
		// 			return "吃午餐，随机点菜"
		// 		} else {
		// 			return "吃晚餐，随机点菜"
		// 		}
		// 	},
		// },

		methods: {
			start() {
				if (this.switchss) {

					this.timer = setInterval(() => {
						this.getBgColor()
					}, 100)
					this.switchss = false
				}

			},
			end() {
				clearInterval(this.timer)
				this.switchss = true
			},
			getBgColor() {
				// let that = this

				let len = this.list.length

				this.current = Math.floor(Math.random() * len)

				this.bgColor = this.getRandomColors("rgba", .9)

			},


			getRandomColors(val, transparency = 1) {
				let result = [];
				let digits
				let rgbas
				switch (val) {
					case 3:
						digits = val
						break;
					case 6:
						digits = val
						break;
					case 'rgba':
						rgbas = 1
						break;
					default:
						alert('第一个参数为3/4，第二个参数为透明度')
						return
				}
				if (rgbas === 1) {
					for (let i = 0; i < 3; i++) {
						result.push(Math.floor(Math.random() * 255)); //获取0-255之间的随机数
					}
					let colorss = `rgba(${result.toString()},${transparency})`
					return colorss
				} else {
					for (let i = 0; i < digits; i++) {
						result.push(Math.floor(Math.random() * 16).toString(16)
							.toUpperCase()); //获取0-15并通过toString转16进制通过toUpperCase()字母转大写
					}
					let colorss = '#' + result.join('')
					return colorss
				}
			}
		}
	}
</script>

<style lang="scss" scoped>
	.random-order {


		.order-list {
			display: grid;
			grid-template-columns: repeat(5, 1fr);
			grid-gap: 10px;
			margin: 20upx;

			&_item {
				padding: 14upx 10upx;
				color: #fff;
				white-space: nowrap;
				background: #262626;
				text-overflow: ellipsis;

				overflow: hidden;
			}
		}

		.bottom-fiexd {
			position: fixed;
			display: flex;
			justify-content: space-between;
			right: 20upx;
			left: 20upx;
			bottom: 0px;
			height: 150upx;

			background-color: #FFFFFF;
			padding-bottom: env(safe-area-inset-bottom);

			.order-title {
				font-size: 60upx;
			}

			.start-end {
				display: flex;

				.start {
					margin-right: 20upx;
				}

				.end {}
			}

		}
	}
</style>
