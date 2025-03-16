/**
 * 检查元素是否包含指定的类名
 * @param {HTMLElement} ele 元素
 * @param {string} cls 类名
 * @returns {boolean} 是否包含该类名
 */
export function hasClass(ele: HTMLElement, cls: string) {
  return !!ele.className.match(new RegExp('(\\s|^)' + cls + '(\\s|$)'))
}

/**
 * 给元素添加类名
 * @param {HTMLElement} ele 元素
 * @param {string} cls 类名
 */
export function addClass(ele: HTMLElement, cls: string) {
  if (!hasClass(ele, cls)) ele.className += ' ' + cls
}

/**
 * 从元素中移除指定的类名
 * @param {HTMLElement} ele 元素
 * @param {string} cls 类名
 */
export function removeClass(ele: HTMLElement, cls: string) {
  if (hasClass(ele, cls)) {
    const reg = new RegExp('(\\s|^)' + cls + '(\\s|$)')
    ele.className = ele.className.replace(reg, ' ')
  }
}

/**
 * 判断是否为外部链接
 * @param {string} path 路径
 * @returns {Boolean} 是否为外部链接
 */
export function isExternal(path: string) {
  const isExternal = /^(https?:|http?:|mailto:|tel:)/.test(path)
  return isExternal
}

/**
 * 格式化增长率，保留两位小数，去掉末尾的0，并取绝对值
 * @param growthRate 增长率
 * @returns 格式化后的增长率字符串
 */
export function formatGrowthRate(growthRate: number) {
  if (growthRate === 0) {
    return '-'
  }
  const formattedRate = Math.abs(growthRate * 100)
    .toFixed(2)
    .replace(/\.?0+$/, '')
  return formattedRate + '%'
}
