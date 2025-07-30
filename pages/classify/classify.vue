<template>
	<view class="container" :style="{'-webkit-filter': GrayColor}">
		<public-module></public-module>
		<f-navbar title="专栏" fontColor="#262626" bgColor="#fff" :leftIconColor="leftIconColor" navbarType="4">
		</f-navbar>
		<!-- 滚动公告栏 end -->
		<view class="main">
			<!-- 左侧菜单 begin -->
			<scroll-view class="menu-bar" scroll-y scroll-with-animation>
				<view class="wrapper">
					<view class="menu-item" @tap="handleMenuSelected(category.id)"
						:class="{active: currentCategoryId == category.id}" v-for="(category, index) in categories"
						:key="index">
						<!-- <image :src="category.category_image_url" class="image" mode="widthFix"></image> -->
						<view class="title">{{ category.title }}</view>
					</view>
				</view>
			</scroll-view>
			<!-- 左侧菜单 end -->
			<!-- 右侧商品列表 begin -->
			<scroll-view class="product-section" scroll-y scroll-with-animation :scroll-top="productsScrollTop"
				@scroll="productsScroll">
				<view class="wrapper">
					<view class="products-list" v-for="(category, index) in categories" :key="index"
						:id="`products-${category.id}`" :style="[{animation: 'show  ' + ((index+1)*0.2+.2) + 's'}]">
						<view class="category-name">{{ category.title }}</view>
						<view class="products">
							<view class="product" v-for="(product, key) in category.children" :key="key"
								@click="goDetailsPage(product)">
								<view class="item-menu-image" :style="{ backgroundImage: `url(${product.image_url})` }">

									<view class="item-menu-image_content">
										<view class="item-menu-image_content_count" v-if="product.postNum">
											共{{product.postNum}}篇文章
										</view>
										<view class="item-menu-image_content_list">

											<view class="item-menu-image_content_list_title"># {{product.title}}</view>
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
					</view>
					<!-- 商品 end -->
				</view>
			</scroll-view>
			<!-- 右侧商品列表 end -->
		</view>
	</view>
</template>

<script>
	import {
		mapState,
		mapMutations
	} from 'vuex'
	import fNavbar from '@/components/module/f-navbar/f-navbar.vue';
	import {
		getMenuList
	} from "@/config/api.js"
	export default {
		components: {
			fNavbar
		},
		data() {
			return {
				categories: [
					// {
					// 	id:1,title:"嘻嘻嘻",
					// 	children:[
					// 		{id:"1-1",image_url:"https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1665895734230.png",postNum:1,title:"xx",views_count:1,like_count:2,comment_count:299},
					// 		{id:"1-2",image_url:"https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1665895734230.png",postNum:1,title:"xx",views_count:1,like_count:2,comment_count:299},
					// 		{id:"1-3",image_url:"https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1665895734230.png",postNum:1,title:"xx",views_count:1,like_count:2,comment_count:299},
					// 		{id:"1-4",image_url:"https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1665895734230.png",postNum:1,title:"xx",views_count:1,like_count:2,comment_count:299},
					// 		{id:"1-5",image_url:"https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1665895734230.png",postNum:1,title:"xx",views_count:1,like_count:2,comment_count:299},
					// 		{id:"1-6",image_url:"https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1665895734230.png",postNum:1,title:"xx",views_count:1,like_count:2,comment_count:299},
					// 		{id:"1-7",image_url:"https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1665895734230.png",postNum:1,title:"xx",views_count:1,like_count:2,comment_count:299},
					// 		{id:"1-8",image_url:"https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1665895734230.png",postNum:1,title:"xx",views_count:1,like_count:2,comment_count:299},
					// 		{id:"1-9",image_url:"https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1665895734230.png",postNum:1,title:"xx",views_count:1,like_count:2,comment_count:299},
					// 		{id:"1-10",image_url:"https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1665895734230.png",postNum:1,title:"xx",views_count:1,like_count:2,comment_count:299},
					// 		{id:"1-11",image_url:"https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1665895734230.png",postNum:1,title:"xx",views_count:1,like_count:2,comment_count:299},
					// 	]
					// },
					// {
					// 	id:2,title:"哈哈哈",
					// 	children:[
					// 		{id:"2-1",image_url:"https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1665895734230.png",postNum:1,title:"xx",views_count:1,like_count:2,comment_count:299},
					// 		{id:"2-2",image_url:"https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1665895734230.png",postNum:1,title:"xx",views_count:1,like_count:2,comment_count:299},
					// 		{id:"2-3",image_url:"https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1665895734230.png",postNum:1,title:"xx",views_count:1,like_count:2,comment_count:299},
					// 		{id:"2-4",image_url:"https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1665895734230.png",postNum:1,title:"xx",views_count:1,like_count:2,comment_count:299},
					// 		{id:"2-5",image_url:"https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1665895734230.png",postNum:1,title:"xx",views_count:1,like_count:2,comment_count:299},
					// 		{id:"2-6",image_url:"https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1665895734230.png",postNum:1,title:"xx",views_count:1,like_count:2,comment_count:299},
					// 		{id:"2-7",image_url:"https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1665895734230.png",postNum:1,title:"xx",views_count:1,like_count:2,comment_count:299},
					// 		{id:"2-8",image_url:"https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1665895734230.png",postNum:1,title:"xx",views_count:1,like_count:2,comment_count:299},
					// 		{id:"2-9",image_url:"https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1665895734230.png",postNum:1,title:"xx",views_count:1,like_count:2,comment_count:299},
					// 		{id:"2-10",image_url:"https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1665895734230.png",postNum:1,title:"xx",views_count:1,like_count:2,comment_count:299},
					// 		{id:"2-11",image_url:"https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1665895734230.png",postNum:1,title:"xx",views_count:1,like_count:2,comment_count:299},
					// 	]
					// }
				],
				currentCategoryId: 0,
				productModalVisible: false,
				cartPopupShow: false,
				productsScrollTop: 0,
				showSearch: false
			}
		},
		computed: {
			...mapState(['PrimaryColor', 'userInfo', 'logo', 'GrayColor']),

		},
	 async	onReady() {
		await	this.getMenuList()
		},
		onPullDownRefresh() {
			setTimeout(() => {

				this.getMenuList()
			}, 800);
			uni.stopPullDownRefresh();
		},
		methods: {
			...mapMutations(['setLoginPopupShow']),
			// 跳转前判断登录
			onTokenJump(url) {
				this.judgeLogin(() => {
					uni.navigateTo({
						url: url
					});
				});
			},
			openLogin() {
				this.judgeLogin()
			},
			getMenuList() {
				let that = this
				// getMenuList({
				// 	custom: {
				// 		load: false,
				// 		isFactory: false,
				// 		toast: false
				// 	}
				// }).then((res) => {
					that.categories =[{
						id:1,title:"嘻嘻嘻",
						children:[
							{id:"1-1",image_url:"https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1665895734230.png",postNum:1,title:"xx",views_count:1,like_count:2,comment_count:299,cover:"",remark:"3",title:"xx"},
							{id:"1-2",image_url:"https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1665895734230.png",postNum:1,title:"xx",views_count:1,like_count:2,comment_count:299},
							{id:"1-3",image_url:"https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1665895734230.png",postNum:1,title:"xx",views_count:1,like_count:2,comment_count:299},
							{id:"1-4",image_url:"https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1665895734230.png",postNum:1,title:"xx",views_count:1,like_count:2,comment_count:299},
							{id:"1-5",image_url:"https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1665895734230.png",postNum:1,title:"xx",views_count:1,like_count:2,comment_count:299},
							{id:"1-6",image_url:"https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1665895734230.png",postNum:1,title:"xx",views_count:1,like_count:2,comment_count:299},
							{id:"1-7",image_url:"https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1665895734230.png",postNum:1,title:"xx",views_count:1,like_count:2,comment_count:299},
							{id:"1-8",image_url:"https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1665895734230.png",postNum:1,title:"xx",views_count:1,like_count:2,comment_count:299},
							{id:"1-9",image_url:"https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1665895734230.png",postNum:1,title:"xx",views_count:1,like_count:2,comment_count:299},
							{id:"1-10",image_url:"https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1665895734230.png",postNum:1,title:"xx",views_count:1,like_count:2,comment_count:299},
							{id:"1-11",image_url:"https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1665895734230.png",postNum:1,title:"xx",views_count:1,like_count:2,comment_count:299},
						]
					},
					{
						id:2,title:"哈哈哈",
						children:[
							{id:"2-1",image_url:"https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1665895734230.png",postNum:1,title:"xx",views_count:1,like_count:2,comment_count:299},
							{id:"2-2",image_url:"https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1665895734230.png",postNum:1,title:"xx",views_count:1,like_count:2,comment_count:299},
							{id:"2-3",image_url:"https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1665895734230.png",postNum:1,title:"xx",views_count:1,like_count:2,comment_count:299},
							{id:"2-4",image_url:"https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1665895734230.png",postNum:1,title:"xx",views_count:1,like_count:2,comment_count:299},
							{id:"2-5",image_url:"https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1665895734230.png",postNum:1,title:"xx",views_count:1,like_count:2,comment_count:299},
							{id:"2-6",image_url:"https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1665895734230.png",postNum:1,title:"xx",views_count:1,like_count:2,comment_count:299},
							{id:"2-7",image_url:"https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1665895734230.png",postNum:1,title:"xx",views_count:1,like_count:2,comment_count:299},
							{id:"2-8",image_url:"https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1665895734230.png",postNum:1,title:"xx",views_count:1,like_count:2,comment_count:299},
							{id:"2-9",image_url:"https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1665895734230.png",postNum:1,title:"xx",views_count:1,like_count:2,comment_count:299},
							{id:"2-10",image_url:"https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1665895734230.png",postNum:1,title:"xx",views_count:1,like_count:2,comment_count:299},
							{id:"2-11",image_url:"https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1665895734230.png",postNum:1,title:"xx",views_count:1,like_count:2,comment_count:299},
						]
					}]
					that.currentCategoryId = that.categories.length && that.categories[0].id
					that.$nextTick(() => that.calcSize())
				// }).catch((err) => {})
			},
			handleMenuSelected(id) {
				console.log(id)
				this.productsScrollTop = this.categories.find(item => item.id == id).top
				this.$nextTick(() => this.currentCategoryId = id)
			},
			goDetailsPage(v) {
				// if (!this.userInfo.token) {
				// 	this.openLogin()
				// 	return
				// }
				uni.navigateTo({
					url: "/subClassifyPackages/details/details?id=" + v.id + '&cover=' + v.cover + '&remark=' + v
						.remark + '&title=' + v
						.title
				})
				this.$set(v, 'views_count', v.views_count + 1)
			},
			productsScroll({
				detail
			}) {
				const {
					scrollTop
				} = detail
				let tabs = this.categories.filter(item => item.top <= scrollTop).reverse()
				if (tabs.length > 0) {
					this.currentCategoryId = tabs[0].id
				}
				// console.log(this.currentCategoryId)
			},
			calcSize() {
	let h = 0;
	    // Use $nextTick to ensure DOM is updated
	    this.$nextTick(() => {
	        this.categories.forEach(item => {
	            const selector = `#products-${item.id}`;
	            uni.createSelectorQuery()
	                .select(selector)
	                .fields({
	                    size: true,
	                    rect: true
	                }, data => {
	                    if (data && data.height) {
	                        item.top = h;
	                        h += Math.floor(data.height);
	                        item.bottom = h;
	                        console.log(`Category ${item.id}:`, {top: item.top, bottom: item.bottom});
	                    } else {
	                        console.warn(`No height data for ${selector}`);
	                    }
	                }).exec();
	        });
	    });
			},
		}
	}
</script>

<style lang="scss">
	@import './index.scss';
</style>
