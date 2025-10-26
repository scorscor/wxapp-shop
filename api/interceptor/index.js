/**
 * 请求拦截器
 */

const requestInterceptor = (config) => {
  // 在请求发送前可以对配置进行修改
  config.header = config.header || {};
  
  // 添加token到请求头
  const token = wx.getStorageSync('token');
  if (token) {
    config.header['Authorization'] = token;
  }
  
  // 添加用户信息
  const userInfo = wx.getStorageSync('userInfo');
  if (userInfo) {
    // 添加用户ID
    if (userInfo.userId) {
      config.header['x-user-id'] = userInfo.userId;
    }
    
    // 添加sessionKey
    if (userInfo.sessionKey) {
      config.header['session-key'] = userInfo.sessionKey;
    }
  }
  return config;
};

/**
 * 响应拦截器
 */
const responseInterceptor = (response) => {
  // 可以对响应数据进行统一处理
  // 例如，处理错误码
  if (response.statusCode !== 200) {
    // 处理HTTP错误
    const error = new Error(`Request failed with status code ${response.statusCode}`);
    error.response = response;
    return Promise.reject(error);
  }

  const data = response.data;
  // 处理后端接口统一返回的数据格式
  if (data.code !== 0 && data.code !== 200) {
    // 处理业务错误
    const error = new Error(data.message || '请求失败');
    error.data = data;
    return Promise.reject(error);
  }

  return data;
};

/**
 * 错误处理
 */
const errorHandler = (error) => {
  // 统一处理错误
  console.error('API请求错误:', error);
  
  // 如果是401未授权，可以跳转到登录页
  if (error.response && error.response.statusCode === 401) {
    // 清除本地存储的token和用户信息
    wx.removeStorageSync('token');
    wx.removeStorageSync('userInfo');
    
    wx.navigateTo({
      url: '/pages/login/login'
    });
  }
  
  // 显示错误提示
  wx.showToast({
    title: error.message || '请求失败，请稍后再试',
    icon: 'none'
  });
  
  return Promise.reject(error);
};

module.exports = {
  requestInterceptor,
  responseInterceptor,
  errorHandler
}; 