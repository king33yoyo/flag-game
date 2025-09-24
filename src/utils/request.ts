/**
 * 网络请求工具
 */

interface RequestOptions extends UniApp.RequestOptions {
  loading?: boolean
  loadingText?: string
  showError?: boolean
}

interface ResponseData<T = any> {
  code: number
  message: string
  data: T
}

/**
 * 基础请求函数
 * @param options 请求配置
 * @returns Promise
 */
export function request<T = any>(options: RequestOptions): Promise<T> {
  return new Promise((resolve, reject) => {
    const { loading = true, loadingText = '加载中...', showError = true, ...rest } = options

    // 显示loading
    if (loading) {
      uni.showLoading({
        title: loadingText,
        mask: true
      })
    }

    uni.request({
      ...rest,
      success: (res) => {
        const { statusCode, data } = res

        if (statusCode >= 200 && statusCode < 300) {
          const response = data as ResponseData<T>

          if (response.code === 0 || response.code === 200) {
            resolve(response.data)
          } else {
            if (showError) {
              uni.showToast({
                title: response.message || '请求失败',
                icon: 'none'
              })
            }
            reject(new Error(response.message || '请求失败'))
          }
        } else {
          if (showError) {
            uni.showToast({
              title: `请求失败：${statusCode}`,
              icon: 'none'
            })
          }
          reject(new Error(`请求失败：${statusCode}`))
        }
      },
      fail: (error) => {
        if (showError) {
          uni.showToast({
            title: '网络连接失败',
            icon: 'none'
          })
        }
        reject(error)
      },
      complete: () => {
        if (loading) {
          uni.hideLoading()
        }
      }
    })
  })
}

/**
 * GET请求
 * @param url 请求地址
 * @param params 请求参数
 * @param options 其他配置
 * @returns Promise
 */
export function get<T = any>(
  url: string,
  params?: Record<string, any>,
  options?: Partial<RequestOptions>
): Promise<T> {
  const queryString = params ? `?${Object.keys(params)
    .map(key => `${encodeURIComponent(key)}=${encodeURIComponent(params[key])}`)
    .join('&')}` : ''

  return request<T>({
    url: url + queryString,
    method: 'GET',
    ...options
  })
}

/**
 * POST请求
 * @param url 请求地址
 * @param data 请求数据
 * @param options 其他配置
 * @returns Promise
 */
export function post<T = any>(
  url: string,
  data?: any,
  options?: Partial<RequestOptions>
): Promise<T> {
  return request<T>({
    url,
    method: 'POST',
    data,
    ...options
  })
}

/**
 * PUT请求
 * @param url 请求地址
 * @param data 请求数据
 * @param options 其他配置
 * @returns Promise
 */
export function put<T = any>(
  url: string,
  data?: any,
  options?: Partial<RequestOptions>
): Promise<T> {
  return request<T>({
    url,
    method: 'PUT',
    data,
    ...options
  })
}

/**
 * DELETE请求
 * @param url 请求地址
 * @param options 其他配置
 * @returns Promise
 */
export function del<T = any>(
  url: string,
  options?: Partial<RequestOptions>
): Promise<T> {
  return request<T>({
    url,
    method: 'DELETE',
    ...options
  })
}

/**
 * 上传文件
 * @param options 上传配置
 * @returns Promise
 */
export function uploadFile(options: UniApp.UploadFileOption & { loading?: boolean }): Promise<any> {
  return new Promise((resolve, reject) => {
    const { loading = true, ...rest } = options

    if (loading) {
      uni.showLoading({
        title: '上传中...',
        mask: true
      })
    }

    uni.uploadFile({
      ...rest,
      success: (res) => {
        try {
          const data = JSON.parse(res.data)
          resolve(data)
        } catch (error) {
          reject(error)
        }
      },
      fail: (error) => {
        reject(error)
      },
      complete: () => {
        if (loading) {
          uni.hideLoading()
        }
      }
    })
  })
}