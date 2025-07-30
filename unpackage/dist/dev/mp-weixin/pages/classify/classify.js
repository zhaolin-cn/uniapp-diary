(global["webpackJsonp"] = global["webpackJsonp"] || []).push([["pages/classify/classify"],{

/***/ 191:
/*!**************************************************************************************************!*\
  !*** C:/Users/Administrator/Desktop/uniapp-diary/main.js?{"page":"pages%2Fclassify%2Fclassify"} ***!
  \**************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";
/* WEBPACK VAR INJECTION */(function(wx, createPage) {

var _interopRequireDefault = __webpack_require__(/*! @babel/runtime/helpers/interopRequireDefault */ 4);
__webpack_require__(/*! uni-pages */ 26);
var _vue = _interopRequireDefault(__webpack_require__(/*! vue */ 25));
var _classify = _interopRequireDefault(__webpack_require__(/*! ./pages/classify/classify.vue */ 192));
// @ts-ignore
wx.__webpack_require_UNI_MP_PLUGIN__ = __webpack_require__;
createPage(_classify.default);
/* WEBPACK VAR INJECTION */}.call(this, __webpack_require__(/*! ./node_modules/@dcloudio/uni-mp-weixin/dist/wx.js */ 1)["default"], __webpack_require__(/*! ./node_modules/@dcloudio/uni-mp-weixin/dist/index.js */ 2)["createPage"]))

/***/ }),

/***/ 192:
/*!*******************************************************************************!*\
  !*** C:/Users/Administrator/Desktop/uniapp-diary/pages/classify/classify.vue ***!
  \*******************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _classify_vue_vue_type_template_id_71432b06___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./classify.vue?vue&type=template&id=71432b06& */ 193);
/* harmony import */ var _classify_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./classify.vue?vue&type=script&lang=js& */ 195);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _classify_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _classify_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__[key]; }) }(__WEBPACK_IMPORT_KEY__));
/* harmony import */ var _classify_vue_vue_type_style_index_0_lang_scss___WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./classify.vue?vue&type=style&index=0&lang=scss& */ 197);
/* harmony import */ var _D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/runtime/componentNormalizer.js */ 43);

var renderjs





/* normalize component */

var component = Object(_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_3__["default"])(
  _classify_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__["default"],
  _classify_vue_vue_type_template_id_71432b06___WEBPACK_IMPORTED_MODULE_0__["render"],
  _classify_vue_vue_type_template_id_71432b06___WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"],
  false,
  null,
  null,
  null,
  false,
  _classify_vue_vue_type_template_id_71432b06___WEBPACK_IMPORTED_MODULE_0__["components"],
  renderjs
)

component.options.__file = "pages/classify/classify.vue"
/* harmony default export */ __webpack_exports__["default"] = (component.exports);

/***/ }),

/***/ 193:
/*!**************************************************************************************************************!*\
  !*** C:/Users/Administrator/Desktop/uniapp-diary/pages/classify/classify.vue?vue&type=template&id=71432b06& ***!
  \**************************************************************************************************************/
/*! exports provided: render, staticRenderFns, recyclableRender, components */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_classify_vue_vue_type_template_id_71432b06___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--17-0!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/template.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/page-meta.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!./classify.vue?vue&type=template&id=71432b06& */ 194);
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "render", function() { return _D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_classify_vue_vue_type_template_id_71432b06___WEBPACK_IMPORTED_MODULE_0__["render"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return _D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_classify_vue_vue_type_template_id_71432b06___WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "recyclableRender", function() { return _D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_classify_vue_vue_type_template_id_71432b06___WEBPACK_IMPORTED_MODULE_0__["recyclableRender"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "components", function() { return _D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_classify_vue_vue_type_template_id_71432b06___WEBPACK_IMPORTED_MODULE_0__["components"]; });



/***/ }),

/***/ 194:
/*!**************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--17-0!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/template.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/page-meta.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!C:/Users/Administrator/Desktop/uniapp-diary/pages/classify/classify.vue?vue&type=template&id=71432b06& ***!
  \**************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! exports provided: render, staticRenderFns, recyclableRender, components */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "render", function() { return render; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return staticRenderFns; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "recyclableRender", function() { return recyclableRender; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "components", function() { return components; });
var components
var render = function () {
  var _vm = this
  var _h = _vm.$createElement
  var _c = _vm._self._c || _h
}
var recyclableRender = false
var staticRenderFns = []
render._withStripped = true



/***/ }),

/***/ 195:
/*!********************************************************************************************************!*\
  !*** C:/Users/Administrator/Desktop/uniapp-diary/pages/classify/classify.vue?vue&type=script&lang=js& ***!
  \********************************************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _D_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_classify_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!./node_modules/babel-loader/lib!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--13-1!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/script.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!./classify.vue?vue&type=script&lang=js& */ 196);
/* harmony import */ var _D_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_classify_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_D_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_classify_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _D_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_classify_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _D_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_classify_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));
 /* harmony default export */ __webpack_exports__["default"] = (_D_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_classify_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0___default.a); 

/***/ }),

/***/ 196:
/*!***************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--13-1!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/script.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!C:/Users/Administrator/Desktop/uniapp-diary/pages/classify/classify.vue?vue&type=script&lang=js& ***!
  \***************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";
/* WEBPACK VAR INJECTION */(function(uni) {

var _interopRequireDefault = __webpack_require__(/*! @babel/runtime/helpers/interopRequireDefault */ 4);
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _regenerator = _interopRequireDefault(__webpack_require__(/*! @babel/runtime/regenerator */ 69));
var _asyncToGenerator2 = _interopRequireDefault(__webpack_require__(/*! @babel/runtime/helpers/asyncToGenerator */ 71));
var _defineProperty2 = _interopRequireDefault(__webpack_require__(/*! @babel/runtime/helpers/defineProperty */ 11));
var _vuex = __webpack_require__(/*! vuex */ 31);
var _api = __webpack_require__(/*! @/config/api.js */ 180);
function ownKeys(object, enumerableOnly) { var keys = Object.keys(object); if (Object.getOwnPropertySymbols) { var symbols = Object.getOwnPropertySymbols(object); enumerableOnly && (symbols = symbols.filter(function (sym) { return Object.getOwnPropertyDescriptor(object, sym).enumerable; })), keys.push.apply(keys, symbols); } return keys; }
function _objectSpread(target) { for (var i = 1; i < arguments.length; i++) { var source = null != arguments[i] ? arguments[i] : {}; i % 2 ? ownKeys(Object(source), !0).forEach(function (key) { (0, _defineProperty2.default)(target, key, source[key]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(target, Object.getOwnPropertyDescriptors(source)) : ownKeys(Object(source)).forEach(function (key) { Object.defineProperty(target, key, Object.getOwnPropertyDescriptor(source, key)); }); } return target; }
var fNavbar = function fNavbar() {
  Promise.all(/*! require.ensure | components/module/f-navbar/f-navbar */[__webpack_require__.e("common/vendor"), __webpack_require__.e("components/module/f-navbar/f-navbar")]).then((function () {
    return resolve(__webpack_require__(/*! @/components/module/f-navbar/f-navbar.vue */ 646));
  }).bind(null, __webpack_require__)).catch(__webpack_require__.oe);
};
var _default = {
  components: {
    fNavbar: fNavbar
  },
  data: function data() {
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
    };
  },
  computed: _objectSpread({}, (0, _vuex.mapState)(['PrimaryColor', 'userInfo', 'logo', 'GrayColor'])),
  onReady: function onReady() {
    var _this = this;
    return (0, _asyncToGenerator2.default)( /*#__PURE__*/_regenerator.default.mark(function _callee() {
      return _regenerator.default.wrap(function _callee$(_context) {
        while (1) {
          switch (_context.prev = _context.next) {
            case 0:
              _context.next = 2;
              return _this.getMenuList();
            case 2:
            case "end":
              return _context.stop();
          }
        }
      }, _callee);
    }))();
  },
  onPullDownRefresh: function onPullDownRefresh() {
    var _this2 = this;
    setTimeout(function () {
      _this2.getMenuList();
    }, 800);
    uni.stopPullDownRefresh();
  },
  methods: _objectSpread(_objectSpread({}, (0, _vuex.mapMutations)(['setLoginPopupShow'])), {}, {
    // 跳转前判断登录
    onTokenJump: function onTokenJump(url) {
      this.judgeLogin(function () {
        uni.navigateTo({
          url: url
        });
      });
    },
    openLogin: function openLogin() {
      this.judgeLogin();
    },
    getMenuList: function getMenuList() {
      var that = this;
      // getMenuList({
      // 	custom: {
      // 		load: false,
      // 		isFactory: false,
      // 		toast: false
      // 	}
      // }).then((res) => {
      that.categories = [{
        id: 1,
        title: "嘻嘻嘻",
        children: [(0, _defineProperty2.default)({
          id: "1-1",
          image_url: "https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1665895734230.png",
          postNum: 1,
          title: "xx",
          views_count: 1,
          like_count: 2,
          comment_count: 299,
          cover: "",
          remark: "3"
        }, "title", "xx"), {
          id: "1-2",
          image_url: "https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1665895734230.png",
          postNum: 1,
          title: "xx",
          views_count: 1,
          like_count: 2,
          comment_count: 299
        }, {
          id: "1-3",
          image_url: "https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1665895734230.png",
          postNum: 1,
          title: "xx",
          views_count: 1,
          like_count: 2,
          comment_count: 299
        }, {
          id: "1-4",
          image_url: "https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1665895734230.png",
          postNum: 1,
          title: "xx",
          views_count: 1,
          like_count: 2,
          comment_count: 299
        }, {
          id: "1-5",
          image_url: "https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1665895734230.png",
          postNum: 1,
          title: "xx",
          views_count: 1,
          like_count: 2,
          comment_count: 299
        }, {
          id: "1-6",
          image_url: "https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1665895734230.png",
          postNum: 1,
          title: "xx",
          views_count: 1,
          like_count: 2,
          comment_count: 299
        }, {
          id: "1-7",
          image_url: "https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1665895734230.png",
          postNum: 1,
          title: "xx",
          views_count: 1,
          like_count: 2,
          comment_count: 299
        }, {
          id: "1-8",
          image_url: "https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1665895734230.png",
          postNum: 1,
          title: "xx",
          views_count: 1,
          like_count: 2,
          comment_count: 299
        }, {
          id: "1-9",
          image_url: "https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1665895734230.png",
          postNum: 1,
          title: "xx",
          views_count: 1,
          like_count: 2,
          comment_count: 299
        }, {
          id: "1-10",
          image_url: "https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1665895734230.png",
          postNum: 1,
          title: "xx",
          views_count: 1,
          like_count: 2,
          comment_count: 299
        }, {
          id: "1-11",
          image_url: "https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1665895734230.png",
          postNum: 1,
          title: "xx",
          views_count: 1,
          like_count: 2,
          comment_count: 299
        }]
      }, {
        id: 2,
        title: "哈哈哈",
        children: [{
          id: "2-1",
          image_url: "https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1665895734230.png",
          postNum: 1,
          title: "xx",
          views_count: 1,
          like_count: 2,
          comment_count: 299
        }, {
          id: "2-2",
          image_url: "https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1665895734230.png",
          postNum: 1,
          title: "xx",
          views_count: 1,
          like_count: 2,
          comment_count: 299
        }, {
          id: "2-3",
          image_url: "https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1665895734230.png",
          postNum: 1,
          title: "xx",
          views_count: 1,
          like_count: 2,
          comment_count: 299
        }, {
          id: "2-4",
          image_url: "https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1665895734230.png",
          postNum: 1,
          title: "xx",
          views_count: 1,
          like_count: 2,
          comment_count: 299
        }, {
          id: "2-5",
          image_url: "https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1665895734230.png",
          postNum: 1,
          title: "xx",
          views_count: 1,
          like_count: 2,
          comment_count: 299
        }, {
          id: "2-6",
          image_url: "https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1665895734230.png",
          postNum: 1,
          title: "xx",
          views_count: 1,
          like_count: 2,
          comment_count: 299
        }, {
          id: "2-7",
          image_url: "https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1665895734230.png",
          postNum: 1,
          title: "xx",
          views_count: 1,
          like_count: 2,
          comment_count: 299
        }, {
          id: "2-8",
          image_url: "https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1665895734230.png",
          postNum: 1,
          title: "xx",
          views_count: 1,
          like_count: 2,
          comment_count: 299
        }, {
          id: "2-9",
          image_url: "https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1665895734230.png",
          postNum: 1,
          title: "xx",
          views_count: 1,
          like_count: 2,
          comment_count: 299
        }, {
          id: "2-10",
          image_url: "https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1665895734230.png",
          postNum: 1,
          title: "xx",
          views_count: 1,
          like_count: 2,
          comment_count: 299
        }, {
          id: "2-11",
          image_url: "https://sy0415-1300507222.cos.ap-beijing.myqcloud.com/1665895734230.png",
          postNum: 1,
          title: "xx",
          views_count: 1,
          like_count: 2,
          comment_count: 299
        }]
      }];
      that.currentCategoryId = that.categories.length && that.categories[0].id;
      that.$nextTick(function () {
        return that.calcSize();
      });
      // }).catch((err) => {})
    },
    handleMenuSelected: function handleMenuSelected(id) {
      var _this3 = this;
      console.log(id);
      this.productsScrollTop = this.categories.find(function (item) {
        return item.id == id;
      }).top;
      this.$nextTick(function () {
        return _this3.currentCategoryId = id;
      });
    },
    goDetailsPage: function goDetailsPage(v) {
      // if (!this.userInfo.token) {
      // 	this.openLogin()
      // 	return
      // }
      uni.navigateTo({
        url: "/subClassifyPackages/details/details?id=" + v.id + '&cover=' + v.cover + '&remark=' + v.remark + '&title=' + v.title
      });
      this.$set(v, 'views_count', v.views_count + 1);
    },
    productsScroll: function productsScroll(_ref2) {
      var detail = _ref2.detail;
      var scrollTop = detail.scrollTop;
      var tabs = this.categories.filter(function (item) {
        return item.top <= scrollTop;
      }).reverse();
      if (tabs.length > 0) {
        this.currentCategoryId = tabs[0].id;
      }
      // console.log(this.currentCategoryId)
    },
    calcSize: function calcSize() {
      var _this4 = this;
      var h = 0;
      // Use $nextTick to ensure DOM is updated
      this.$nextTick(function () {
        _this4.categories.forEach(function (item) {
          var selector = "#products-".concat(item.id);
          uni.createSelectorQuery().select(selector).fields({
            size: true,
            rect: true
          }, function (data) {
            if (data && data.height) {
              item.top = h;
              h += Math.floor(data.height);
              item.bottom = h;
              console.log("Category ".concat(item.id, ":"), {
                top: item.top,
                bottom: item.bottom
              });
            } else {
              console.warn("No height data for ".concat(selector));
            }
          }).exec();
        });
      });
    }
  })
};
exports.default = _default;
/* WEBPACK VAR INJECTION */}.call(this, __webpack_require__(/*! ./node_modules/@dcloudio/uni-mp-weixin/dist/index.js */ 2)["default"]))

/***/ }),

/***/ 197:
/*!*****************************************************************************************************************!*\
  !*** C:/Users/Administrator/Desktop/uniapp-diary/pages/classify/classify.vue?vue&type=style&index=0&lang=scss& ***!
  \*****************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _D_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_8_oneOf_1_0_D_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_8_oneOf_1_1_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_oneOf_1_2_D_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_8_oneOf_1_3_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_sass_loader_dist_cjs_js_ref_8_oneOf_1_4_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_oneOf_1_5_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_classify_vue_vue_type_style_index_0_lang_scss___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!./node_modules/mini-css-extract-plugin/dist/loader.js??ref--8-oneOf-1-0!./node_modules/css-loader/dist/cjs.js??ref--8-oneOf-1-1!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--8-oneOf-1-2!./node_modules/postcss-loader/src??ref--8-oneOf-1-3!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/sass-loader/dist/cjs.js??ref--8-oneOf-1-4!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--8-oneOf-1-5!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!./classify.vue?vue&type=style&index=0&lang=scss& */ 198);
/* harmony import */ var _D_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_8_oneOf_1_0_D_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_8_oneOf_1_1_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_oneOf_1_2_D_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_8_oneOf_1_3_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_sass_loader_dist_cjs_js_ref_8_oneOf_1_4_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_oneOf_1_5_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_classify_vue_vue_type_style_index_0_lang_scss___WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_D_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_8_oneOf_1_0_D_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_8_oneOf_1_1_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_oneOf_1_2_D_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_8_oneOf_1_3_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_sass_loader_dist_cjs_js_ref_8_oneOf_1_4_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_oneOf_1_5_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_classify_vue_vue_type_style_index_0_lang_scss___WEBPACK_IMPORTED_MODULE_0__);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _D_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_8_oneOf_1_0_D_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_8_oneOf_1_1_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_oneOf_1_2_D_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_8_oneOf_1_3_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_sass_loader_dist_cjs_js_ref_8_oneOf_1_4_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_oneOf_1_5_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_classify_vue_vue_type_style_index_0_lang_scss___WEBPACK_IMPORTED_MODULE_0__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _D_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_8_oneOf_1_0_D_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_8_oneOf_1_1_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_oneOf_1_2_D_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_8_oneOf_1_3_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_sass_loader_dist_cjs_js_ref_8_oneOf_1_4_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_oneOf_1_5_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_classify_vue_vue_type_style_index_0_lang_scss___WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));
 /* harmony default export */ __webpack_exports__["default"] = (_D_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_8_oneOf_1_0_D_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_8_oneOf_1_1_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_oneOf_1_2_D_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_8_oneOf_1_3_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_sass_loader_dist_cjs_js_ref_8_oneOf_1_4_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_oneOf_1_5_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_classify_vue_vue_type_style_index_0_lang_scss___WEBPACK_IMPORTED_MODULE_0___default.a); 

/***/ }),

/***/ 198:
/*!*********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/mini-css-extract-plugin/dist/loader.js??ref--8-oneOf-1-0!./node_modules/css-loader/dist/cjs.js??ref--8-oneOf-1-1!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--8-oneOf-1-2!./node_modules/postcss-loader/src??ref--8-oneOf-1-3!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/sass-loader/dist/cjs.js??ref--8-oneOf-1-4!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--8-oneOf-1-5!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!C:/Users/Administrator/Desktop/uniapp-diary/pages/classify/classify.vue?vue&type=style&index=0&lang=scss& ***!
  \*********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

// extracted by mini-css-extract-plugin
    if(false) { var cssReload; }
  

/***/ })

},[[191,"common/runtime","common/vendor"]]]);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/classify/classify.js.map