// 详情用法请参考：https://www.uviewui.com/js/http.html
const http = uni.$u.http


export const getUserInfo = (data) => http.get('/xcx/user/Info', data)
export const getUserInfos = (data) => http.get('/xcx/user/Info', data)
// 获取地理位置信息
export const getWeatherInfo = (data) => http.get('/xcx/gaode/weatherInfo', data)

// 获取轮播图
export const getBannerList = (data) => http.get('/xcx/banner_list', data)
// 获取分类
export const getCateList = (data) => http.get('/xcx/cate_list', data)
// 上传图片
export const upload = (data) => http.post('/file/upload/image', data)
// ***************************************************************************
export const getHome = (data) => http.get('/thirdparty/kuaikan/home', data)
export const getComic = (data) => http.get('/thirdparty/kuaikan/comic', data)
export const getTopic = (data) => http.get('/thirdparty/kuaikan/topic', data)
// ***************************************************************************
export const getMoYu = (data) => http.get('/thirdparty/vvhan/mo-yu', data)
export const getSaoHua = (data) => http.get('/thirdparty/vvhan/sao-hua', data)
export const getQingHua = (data) => http.get('/thirdparty/vvhan/qing-hua', data)
export const getXiaoHua = (data) => http.get('/thirdparty/vvhan/xiao-hua', data)
export const getQq = (data) => http.get('/thirdparty/vvhan/qq', data)
export const getTao = (data) => http.get('/thirdparty/vvhan/tao', data)
export const getGirl = (data) => http.get('/thirdparty/vvhan/girl', data)
export const createPost = (data) => http.get('/thirdparty/ppgjx/createPost', data)
// ***************************************************************************

export const getGzhPost = (data) => http.get('/xcx/gzhPost_list', data)
// ***************************************************************************
// 激励广告 获取M币
export const getIntegralAdd = (data) => http.get('/xcx/integral_add', data)
export const getIntegralSub = (data) => http.get('/xcx/integral_sub', data)
// 分类菜单
export const getMenuList = (data) => http.get('/xcx/menu_list', data)
// 标签获取文章
export const getLabelByPostList = (data) => http.post('/xcx/labelByPost_list', data)
// 代码 ===================================================================
// 获取代码分类
export const getCodeCateList = (data) => http.get('/xcx/code_cate_list', data)
// 获取代码
export const getCodeList = (data) => http.get('/xcx/code_list', data)
// 获取详情
export const getCodeInfo = (data) => http.get('/xcx/code_info', data)

// 杂铺 ===================================================================
// 60秒懂世界
export const getSixtySeconds = (data) => http.get('/thirdparty/vvhan/sixty-seconds', data)
// 历史上的今天
export const getHistory = (data) => http.get('/thirdparty/vvhan/history', data)
// 获取天气卡片
export const getIpCard = (data) => http.get('/thirdparty/vvhan/ipCard', data)
export const getPostList = (data) => http.post('/blog/postList', data) // 博客文章列表
// postIdList
export const getPostIdList = (data) => http.post('/blog/postIdList', data) // 博客文章列表
export const getPostItem = (data) => http.get('/blog/post_item', data) // 文章详情 
export const postCommentAdd = (data) => http.post('/xcx/commentAdd', data) // 评论文章
export const getCommentList = (data) => http.get('/xcx/commentList', data) // 评论文章列表
export const getWallpaperList = (data) => http.post('/hiapkList', data) // 壁纸列表
export const getWallpaperCateList = (data) => http.post('/hiapkCate', data) // 壁纸分类列表
export const getWallpaperItem = (data) => http.get('/hiapkItem', data) // 壁纸详情
export const getWallpaperShare = (data) => http.get('/xcx/wallpaper_share', data) // 分享壁纸数量
// 我的 ===================================================================
export const getMineCount = (data) => http.get('/xcx/mine_count', data) // 统计
// 活动 ===================================================================
export const getIntegralLog = (data) => http.get('/xcx/integral_log', data) // 消费记录
export const postNoticeList = (data) => http.post('/xcx/noticeList', data) // 广告
// 设置 ===================================================================
export const getSetting = (data) => http.get('/xcx/setting', data) // 设置
export const postUpdateSetting = (data) => http.post('/xcx/updateSetting', data) // 修改设置
export const postAttention = (data) => http.post('/xcx/attention', data) //关注小专题
export const postBindAttention = (data) => http.post('/xcx/bindAttention', data) //查询是否 关注小专题
export const postAttentionList = (data) => http.post('/xcx/attentionList', data) // 我的关注
export const postOperation = (data) => http.post('/blog/post_operation', data) // 点赞 收藏 文章
export const postAttentionUser = (data) => http.post('/xcx/attention_user', data) // 关注好友
export const getAttentionBindUser = (data) => http.get('/xcx/attention_bind_user', data) // 查询是否关注好友
export const getAttentionUserList = (data) => http.get('/xcx/attention_user_list', data) // 关注的用户列表
export const getAttentionFansList = (data) => http.get('/xcx/attention_fansList', data)
// attentionUserList

export const getKuaiKanSearch = (data) => http.get('/thirdparty/kuaikan/search', data) // 搜索


/***个人中心****/
export const getDataUserCount = (data) => http.get('/xcx/user_count', data) // 粉丝 关注 获赞

// hiapkSubjectList
export const getHiapkSubjectList = (data) => http.post('/hiapkSubjectList', data) // 壁纸专题
