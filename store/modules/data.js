export const state = {
	gzhPostList: [],
	bannerList: [
		{image_url:"https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1665895734230.png"}
	],
	cateList: [
		{title:"博客",image_url:"https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1665895734230.png",url:"/subBlogPackages/subject/subject",switch:false},
		{title:"壁纸",image_url:"https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1665895734230.png"},
		{title:"趣味",image_url:"https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1665895734230.png"},
		{title:"AI",image_url:"https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1665895734230.png"},
		{title:"待开发",image_url:"https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1665895734230.png"},
	],
	fastBannerList:[
		{title:"xxx",image_url:"https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1665895734230.png"},
		{title:"xxx",image_url:"https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1665895734230.png"},
		{title:"xxx",image_url:"https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1665895734230.png"},
		{title:"xxx",image_url:"https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1665895734230.png"},
		{title:"xxx",image_url:"https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1665895734230.png"},
	],
	userCountList: []
};


export const mutations = {
	setGzhPostList(state, data) {
		state.gzhPostList = data
	},
	setBannerList(state, data) {
		state.bannerList = data
	},
	setCateList(state, data) {
		state.cateList = data
	},
	setUserCountList(state, data) {
		state.userCountList = data
	},
	setFastBannerList(state, data) {
		state.fastBannerList = data
	},
};
