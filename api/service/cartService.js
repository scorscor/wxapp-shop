/**
 * 购物车相关API服务
 */

const http = require('../http');

/**
 * 获取购物车列表
 * @returns {Promise} - 返回Promise
 */
const getCartList = () => {
  return http.get('/api/cart/list');
};

/**
 * 添加商品到购物车
 * @param {string} productId - 商品ID
 * @param {number} quantity - 数量
 * @param {Object} attributes - 商品属性
 * @returns {Promise} - 返回Promise
 */
const addToCart = (productId, quantity = 1, attributes = {}) => {
  return http.post('/api/cart/add', { productId, quantity, attributes });
};

/**
 * 更新购物车商品数量
 * @param {string} cartItemId - 购物车项ID
 * @param {number} quantity - 数量
 * @returns {Promise} - 返回Promise
 */
const updateCartItem = (cartItemId, quantity) => {
  return http.put(`/api/cart/update/${cartItemId}`, { quantity });
};

/**
 * 删除购物车商品
 * @param {string} cartItemId - 购物车项ID
 * @returns {Promise} - 返回Promise
 */
const removeCartItem = (cartItemId) => {
  return http.delete(`/api/cart/remove/${cartItemId}`);
};

/**
 * 清空购物车
 * @returns {Promise} - 返回Promise
 */
const clearCart = () => {
  return http.delete('/api/cart/clear');
};

/**
 * 选择/取消选择购物车商品
 * @param {string} cartItemId - 购物车项ID
 * @param {boolean} selected - 是否选择
 * @returns {Promise} - 返回Promise
 */
const selectCartItem = (cartItemId, selected) => {
  return http.put(`/api/cart/select/${cartItemId}`, { selected });
};

/**
 * 全选/取消全选购物车商品
 * @param {boolean} selected - 是否全选
 * @returns {Promise} - 返回Promise
 */
const selectAllCartItems = (selected) => {
  return http.put('/api/cart/selectAll', { selected });
};

module.exports = {
  getCartList,
  addToCart,
  updateCartItem,
  removeCartItem,
  clearCart,
  selectCartItem,
  selectAllCartItems
}; 