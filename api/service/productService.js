/**
 * 商品相关API服务
 */

const http = require('../http');

/**
 * 获取商品列表
 * @param {Object} params - 查询参数
 * @returns {Promise} - 返回Promise
 */
const getProductList = (params) => {
  return http.get('/api/product/list', params);
};

/**
 * 获取商品详情
 * @param {string} productId - 商品ID
 * @returns {Promise} - 返回Promise
 */
const getProductDetail = (productId) => {
  return http.get(`/api/product/detail/${productId}`);
};

/**
 * 获取商品分类
 * @returns {Promise} - 返回Promise
 */
const getCategories = () => {
  return http.get('/api/product/categories');
};

/**
 * 根据分类获取商品
 * @param {string} categoryId - 分类ID
 * @param {Object} params - 其他查询参数
 * @returns {Promise} - 返回Promise
 */
const getProductsByCategory = (categoryId, params = {}) => {
  return http.get(`/api/product/category/${categoryId}`, params);
};

/**
 * 搜索商品
 * @param {string} keyword - 搜索关键词
 * @param {Object} params - 其他查询参数
 * @returns {Promise} - 返回Promise
 */
const searchProducts = (keyword, params = {}) => {
  return http.get('/api/product/search', { keyword, ...params });
};

/**
 * 获取热门商品
 * @param {number} limit - 获取数量
 * @returns {Promise} - 返回Promise
 */
const getHotProducts = (limit = 10) => {
  return http.get('/api/product/hot', { limit });
};

/**
 * 获取推荐商品
 * @param {number} limit - 获取数量
 * @returns {Promise} - 返回Promise
 */
const getRecommendProducts = (limit = 10) => {
  return http.get('/api/product/recommend', { limit });
};

module.exports = {
  getProductList,
  getProductDetail,
  getCategories,
  getProductsByCategory,
  searchProducts,
  getHotProducts,
  getRecommendProducts
}; 