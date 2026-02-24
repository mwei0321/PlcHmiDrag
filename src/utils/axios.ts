import axios, { type AxiosInstance, type AxiosRequestConfig } from 'axios'
import { ElMessage } from 'element-plus'
import { get, merge } from 'lodash-es'

const baseUrl = 'http://localhost:8000/api/'

/** 创建请求实例 */
function createService() {
  // 创建一个 axios 实例命名为 service
  const service = axios.create()
  // 请求拦截
  service.interceptors.request.use(
    (config) => config,
    // 发送失败
    (error) => Promise.reject(error),
  )
  // 响应拦截（可根据具体业务作出相应的调整）
  service.interceptors.response.use(
    (response) => {
      const apiData = response.data
      return Promise.resolve(apiData)
    },
    (error) => {
      // status 是 HTTP 状态码
      const status = get(error, 'response.status')
      let message = ''
      switch (status) {
        case 400:
          message = error.response?.data?.message || error.response?.data?.error || '请求错误(400)'
          break
        default:
          // 如果有原始错误消息则使用，否则显示连接错误信息
          if (error.message && error.message !== 'Network Error') {
            message = error.message
          } else if (status) {
            message = `连接错误(${status})`
          }
        // 如果没有可显示的消息，则保持为空，不显示提示
      }
      // 显示错误信息
      ElMessage.error(message)
      // if (message) {
      //   ElMessage.error(message)
      // }

      return Promise.reject(error)
    },
  )
  return service
}

/** 创建请求方法 */
function createRequest(service: AxiosInstance) {
  return function <T>(config: AxiosRequestConfig): Promise<T> {
    const defaultConfig = {
      headers: {
        'Content-Type': 'application/json',
      },
      timeout: 3000,
      baseURL: baseUrl,
      data: {},
    }
    // 将默认配置 defaultConfig 和传入的自定义配置 config 进行合并成为 mergeConfig
    const mergeConfig = merge(defaultConfig, config)
    // console.log("mergeConfig", mergeConfig)
    return service(mergeConfig)
  }
}

/** 用于网络请求的实例 */
const service = createService()
/** 用于网络请求的方法 */
export const api = createRequest(service)
