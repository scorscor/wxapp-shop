/**
 * 订单相关API服务
 */

const http = require('../http');

/**
 * 订单状态常量
 */
const OrderStatus = {
  PENDING_PAYMENT: 0,  // 待支付
  PAID: 1,            // 已支付
  SHIPPED: 2,         // 已发货
  COMPLETED: 3,       // 已完成
  CANCELLED: 4,       // 已取消
  REFUNDED: 5         // 已退款
};

/**
 * 支付方式常量
 */
const PayType = {
  WECHAT: 1,          // 微信支付
  ALIPAY: 2,          // 支付宝
  BANK_CARD: 3        // 银行卡
};

/**
 * 获取订单列表
 * @param {Object} params - 查询参数
 * @returns {Promise} - 返回Promise
 */
const getOrderList = (params) => {
  return http.post('/api/wx/orders/list', params);
};

/**
 * 获取订单详情
 * @param {string|number} orderId - 订单ID
 * @returns {Promise} - 返回Promise
 */
const getOrderDetail = (orderId) => {
  return http.get(`/api/wx/orders/${orderId}`);
};

/**
 * 创建订单
 * @param {Object} orderData - 订单数据
 * @returns {Promise} - 返回Promise
 */
const createOrder = (orderData) => {
  return http.post('/api/order/create', orderData);
};

/**
 * 取消订单
 * @param {string|number} orderId - 订单ID
 * @param {string} reason - 取消原因
 * @returns {Promise} - 返回Promise
 */
const cancelOrder = (orderId, reason) => {
  return http.post(`/api/order/cancel/${orderId}`, { reason });
};

/**
 * 删除订单
 * @param {string|number} orderId - 订单ID
 * @returns {Promise} - 返回Promise
 */
const deleteOrder = (orderId) => {
  return http.delete(`/api/order/delete/${orderId}`);
};

/**
 * 支付订单
 * @param {string|number} orderId - 订单ID
 * @param {number} payType - 支付方式：1-微信支付，2-支付宝，3-银行卡
 * @returns {Promise} - 返回Promise
 */
const payOrder = (orderId, payType = PayType.WECHAT) => {
  return http.post(`/api/order/pay/${orderId}`, { payType });
};

/**
 * 确认收货
 * @param {string|number} orderId - 订单ID
 * @returns {Promise} - 返回Promise
 */
const confirmReceive = (orderId) => {
  return http.post(`/api/order/confirm/${orderId}`);
};

module.exports = {
  OrderStatus,
  PayType,
  getOrderList,
  getOrderDetail,
  createOrder,
  cancelOrder,
  deleteOrder,
  payOrder,
  confirmReceive
}; 