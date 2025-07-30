import Vue from 'vue'
import App from './App'
// 工具
import '@/plugins/utils.js';
//权限配置中心
import base from '@/config/baseUrl'
import {
	getFormatMsgTime,
} from '@/utils/index.js'
import filters
from '@/utils/index.js'
Vue.prototype.$base = base;
Vue.prototype.$getFormatMsgTime = getFormatMsgTime;
// vuex数据管理中心
import store from '@/store'
Vue.prototype.$store = store;
//判断是否登录
import {
	judgeLogin
} from '@/config/login';
Vue.prototype.judgeLogin = judgeLogin;

// 添加全局filter
Object.keys(filters).map(v => {
	Vue.filter(v, filters[v])
})

// uview
import uView from "uview-ui";
Vue.use(uView)
// #ifdef MP
// 引入uView对小程序分享的mixin封装
const mpShare = require('@/node_modules/uview-ui/libs/mixin/mpShare.js')
Vue.mixin(mpShare)
// #endif


// 公共组件
import publicModule from "@/components/common/public-module.vue";
// import tabbar from "@/components/module/tabbar/tabbar.vue"
Vue.component("public-module", publicModule);
// Vue.component("tabbar", tabbar);
Vue.config.productionTip = false
App.mpType = 'app'

const app = new Vue({
	store,
	...App
})
// request
import '@/config/request.js';
app.$mount()
