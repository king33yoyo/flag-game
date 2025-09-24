/**
 * 通用工具函数
 */

/**
 * 格式化时间
 * @param timestamp 时间戳
 * @param format 格式化模板，默认 'YYYY-MM-DD HH:mm:ss'
 * @returns 格式化后的时间字符串
 */
export function formatTime(timestamp: number | string, format: string = 'YYYY-MM-DD HH:mm:ss'): string {
  const date = new Date(timestamp)
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  const hours = String(date.getHours()).padStart(2, '0')
  const minutes = String(date.getMinutes()).padStart(2, '0')
  const seconds = String(date.getSeconds()).padStart(2, '0')

  return format
    .replace('YYYY', String(year))
    .replace('MM', month)
    .replace('DD', day)
    .replace('HH', hours)
    .replace('mm', minutes)
    .replace('ss', seconds)
}

/**
 * 防抖函数
 * @param fn 要防抖的函数
 * @param delay 延迟时间，单位毫秒
 * @returns 防抖后的函数
 */
export function debounce<T extends (...args: any[]) => any>(fn: T, delay: number): T {
  let timer: ReturnType<typeof setTimeout>
  return ((...args: any[]) => {
    clearTimeout(timer)
    timer = setTimeout(() => {
      fn(...args)
    }, delay)
  }) as T
}

/**
 * 节流函数
 * @param fn 要节流的函数
 * @param delay 延迟时间，单位毫秒
 * @returns 节流后的函数
 */
export function throttle<T extends (...args: any[]) => any>(fn: T, delay: number): T {
  let lastCall = 0
  return ((...args: any[]) => {
    const now = Date.now()
    if (now - lastCall >= delay) {
      fn(...args)
      lastCall = now
    }
  }) as T
}

/**
 * 深拷贝
 * @param obj 要拷贝的对象
 * @returns 深拷贝后的对象
 */
export function deepClone<T>(obj: T): T {
  if (obj === null || typeof obj !== 'object') {
    return obj
  }

  if (obj instanceof Date) {
    return new Date(obj.getTime()) as T
  }

  if (obj instanceof Array) {
    return obj.map(item => deepClone(item)) as T
  }

  if (typeof obj === 'object') {
    const cloned = {} as T
    for (const key in obj) {
      if (obj.hasOwnProperty(key)) {
        cloned[key] = deepClone(obj[key])
      }
    }
    return cloned
  }

  return obj
}

/**
 * 获取当前平台信息
 * @returns 平台信息
 */
export function getPlatformInfo(): {
  platform: string
  isH5: boolean
  isMp: boolean
  isApp: boolean
} {
  // @ts-ignore
  const systemInfo = uni.getSystemInfoSync()
  const platform = systemInfo.platform || 'unknown'

  return {
    platform,
    isH5: platform === 'h5',
    isMp: platform.includes('mp'),
    isApp: platform === 'android' || platform === 'ios'
  }
}

/**
 * 显示loading
 * @param title 提示文字
 */
export function showLoading(title: string = '加载中...'): void {
  uni.showLoading({
    title,
    mask: true
  })
}

/**
 * 隐藏loading
 */
export function hideLoading(): void {
  uni.hideLoading()
}

/**
 * 显示成功提示
 * @param title 提示文字
 */
export function showSuccess(title: string): void {
  uni.showToast({
    title,
    icon: 'success',
    duration: 2000
  })
}

/**
 * 显示错误提示
 * @param title 提示文字
 */
export function showError(title: string): void {
  uni.showToast({
    title,
    icon: 'error',
    duration: 2000
  })
}

/**
 * 显示普通提示
 * @param title 提示文字
 */
export function showToast(title: string): void {
  uni.showToast({
    title,
    icon: 'none',
    duration: 2000
  })
}