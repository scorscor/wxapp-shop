/**
 * 微信用户相关API服务
 */

const http = require('../http');

/**
 * 微信登录
 * @param {string} code - 微信登录code
 * @returns {Promise} - 返回Promise
 */
const login = (code) => {
  return http.post('/api/wx/login', { code });
};

/**
 * 获取用户信息
 * @param {string} openId - 用户openId
 * @param {string} encryptedData - 加密数据
 * @param {string} iv - 加密向量
 * @returns {Promise} - 返回Promise
 */
const getUserInfo = (openId, encryptedData, iv) => {
  return http.post('/api/wx/user/info', { openId, encryptedData, iv });
};

/**
 * 获取手机号
 * @param {string} openId - 用户openId
 * @param {string} encryptedData - 加密数据
 * @param {string} iv - 加密向量
 * @returns {Promise} - 返回Promise
 */
const getPhoneNumber = (openId, encryptedData, iv) => {
  return http.post('/api/wx/user/phone', { openId, encryptedData, iv });
};

/**
 * 获取用户列表
 * @returns {Promise} - 返回Promise
 */
const getUserList = () => {
  return http.get('/api/wx/user/list');
};

/**
 * 检查用户登录状态
 * @returns {Promise} - 返回Promise
 */
const checkLoginStatus = () => {
  return http.get('/api/wx/user/check');
};

/**
 * 更新用户信息
 * @param {Object} userInfo - 用户信息
 * @returns {Promise} - 返回Promise
 */
const updateUserInfo = (userInfo) => {
  return http.put('/api/wx/user/update', userInfo);
};

/**
 * 获取当前登录用户信息
 * @returns {Promise} - 返回Promise
 */
const getCurrentUserInfo = () => {
  return http.get('/api/wx/user/info');
};

/**
 * 通过URL上传头像
 * @param {string} avatarUrl - 头像URL
 * @returns {Promise} - 返回Promise
 */
const uploadAvatarByUrl = (avatarUrl) => {
  return http.post('/api/wx/user/avatar/url', { avatarUrl });
};

/**
 * 上传Base64格式的头像
 * @param {string} avatarData - Base64格式的头像数据
 * @returns {Promise} - 返回Promise
 */
const uploadAvatarBase64 = (avatarData) => {
  return http.post('/api/wx/user/avatar/base64', { avatarData });
};

module.exports = {
  login,
  getUserInfo,
  getPhoneNumber,
  getUserList,
  checkLoginStatus,
  updateUserInfo,
  getCurrentUserInfo,
  uploadAvatarByUrl,
  uploadAvatarBase64
}; 