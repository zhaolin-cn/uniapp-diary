/**
 * 获取 url 中的参数
 * @param {*} key 
 * @returns 
 */
export const getParams = (url, name) => {
	var pattern = new RegExp("[?&]" + name + "\=([^&]+)", "g");
	var matcher = pattern.exec(url);
	var items = null;
	if (null != matcher) {
		try {
			items = decodeURIComponent(decodeURIComponent(matcher[1]));
		} catch (e) {
			try {
				items = decodeURIComponent(matcher[1]);
			} catch (e) {
				items = matcher[1];
			}
		}
	}
	return items;
}

export const fn1 = (tempArr) => {
	for (let i = 0; i < tempArr.length; i++) {
		for (let j = i + 1; j < tempArr.length; j++) {
			if (tempArr[i].id == tempArr[j].id) {
				tempArr.splice(j, 1);
				j--;
			};
		};
	};
	return tempArr;
};

export const getFormatMsgTime = (stringTime) => {
	let minute = 1000 * 60;
	let hour = minute * 60;
	let day = hour * 24;
	let week = day * 7;
	let month = day * 30;
	let year = month * 12;
	// 当前的时间戳
	let time1 = new Date().getTime();
	if (stringTime == null) {
		return;
	}
	// 如果是nui-app在手机端的话，时间格式是yyyy/MM/ss  所有需要替换一下
	stringTime = stringTime.replace(/-/g, '/');
	// 指定时间的时间戳
	let time2 = Date.parse(new Date(stringTime));
	let time = time1 - time2;
	let result = null;
	if (time < 0) {
		// 时间不能早于当前时间
		alert("-1");
	} else if (time / year >= 1) {
		result = parseInt(time / year) + "年前";
	} else if (time / month >= 1) {
		result = parseInt(time / month) + "月前";
	} else if (time / week >= 1) {
		result = parseInt(time / week) + "周前";
	} else if (time / day >= 1) {
		result = parseInt(time / day) + "天前";
	} else if (time / hour >= 1) {
		result = parseInt(time / hour) + "小时前";
	} else if (time / minute >= 1) {
		result = parseInt(time / minute) + "分钟前";
	} else {
		result = "刚刚发布！";
	}
	return result;
}

export const listToTree = (data) => {
	let array = []
	data.forEach(item => { // 遍历对象数组
		item.children = data.filter(info => info.parentId === item.parentId) // 找到每个对象的子节点
		if (item.parentId === 0) {
			array.push(item) // 将一层节点放入新数组中
		}
	})
	return array //循环结束，返回结果
}
/**
 * @desc 防抖函数
 * @param {需要防抖的函数} func
 * @param {延迟时间} wait
 * @param {是否立即执行} immediate
 */
export const debounce = (func, wait = 400, immediate) => {
	let timeout

	return function(...args) {
		let context = this
		if (timeout) clearTimeout(timeout)

		if (immediate) {
			let callNow = !timeout
			timeout = setTimeout(function() {
				timeout = null
			}, wait)
			if (callNow) func.apply(context, args)
		} else {
			timeout = setTimeout(function() {
				func.apply(context, args)
			}, wait)
		}
	}
}

function ellipsis(value) {
	if (!value) return ''
	if (value.length > 6) {
		return value.slice(0, 6) + '...'
	}
	return value
}
export default {
	ellipsis
}
