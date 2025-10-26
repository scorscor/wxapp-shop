/**
 * HTTP请求工具
 */

const { BASE_URL } = require('./config/env');
const { requestInterceptor, responseInterceptor, errorHandler } = require('./interceptor/index');

/**
 * 发送HTTP请求
 * @param {Object} options - 请求配置
 * @returns {Promise} - 返回Promise
 */
const request = (options) => {
  // 合并配置
  const config = {
    url: '',
    method: 'GET',
    data: {},
    header: {
      'Content-Type': 'application/json'
    },
    ...options
  };

  // 处理URL
  if (!config.url.startsWith('http')) {
    config.url = `${BASE_URL}${config.url}`;
  }

  console.log(`[API请求] ${config.method} ${config.url}`, config.data);

  // 应用请求拦截器
  const interceptedConfig = requestInterceptor(config);

  // 返回Promise
  return new Promise((resolve, reject) => {
    wx.request({
      ...interceptedConfig,
      success: (response) => {
        console.log(`[API响应] ${config.url}`, response.data);
        try {
          // 应用响应拦截器
          const result = responseInterceptor(response);
          resolve(result);
        } catch (error) {
          errorHandler(error).catch(reject);
        }
      },
      fail: (error) => {
        console.error(`[API错误] ${config.url}`, error);
        errorHandler(error).catch(reject);
      }
    });
  });
};

// 导出请求方法
module.exports = {
  request,
  get: (url, data, options = {}) => request({ url, method: 'GET', data, ...options }),
  post: (url, data, options = {}) => request({ url, method: 'POST', data, ...options }),
  put: (url, data, options = {}) => request({ url, method: 'PUT', data, ...options }),
  delete: (url, data, options = {}) => request({ url, method: 'DELETE', data, ...options })
}; 