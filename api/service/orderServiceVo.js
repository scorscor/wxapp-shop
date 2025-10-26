/**
 * 订单列表请求对象定义
 */

/**
 * 订单列表请求对象
 * @typedef {Object} OrderListRequest
 * @property {number} pageNum - 页码，从1开始
 * @property {number} pageSize - 每页条数
 * @property {number} [status] - 订单状态，可选
 * @property {string} [keyword] - 搜索关键词，可选
 */

/**
 * 订单详情视图对象
 * @typedef {Object} OrderDetailVO
 * @property {number} id - 订单ID
 * @property {string} orderNo - 订单编号
 * @property {number} totalAmount - 订单总金额
 * @property {number} payAmount - 实付金额
 * @property {number} discountAmount - 优惠金额
 * @property {number} freightAmount - 运费
 * @property {number} payType - 支付方式：1-微信支付，2-支付宝，3-银行卡
 * @property {string} payTime - 支付时间
 * @property {number} source - 订单来源：1-微信小程序，2-H5，3-APP
 * @property {number} status - 订单状态：0-待支付，1-已支付，2-已发货，3-已完成，4-已取消，5-已退款
 * @property {string} consignee - 收货人姓名
 * @property {string} mobile - 收货人手机号
 * @property {string} address - 收货地址
 * @property {string} message - 订单留言
 * @property {string} payNo - 支付流水号
 * @property {string} deliveryCompany - 物流公司
 * @property {string} deliveryNo - 物流单号
 * @property {string} deliveryTime - 发货时间
 * @property {string} confirmTime - 确认收货时间
 * @property {string} cancelTime - 取消时间
 * @property {string} cancelReason - 取消原因
 * @property {string} createTime - 创建时间
 * @property {Array<OrderItemVO>} orderItems - 订单项列表
 */

/**
 * 订单项视图对象
 * @typedef {Object} OrderItemVO
 * @property {number} id - 订单项ID
 * @property {number} orderId - 订单ID
 * @property {number} productId - 商品ID
 * @property {string} productName - 商品名称
 * @property {string} productImage - 商品图片
 * @property {number} productPrice - 商品价格
 * @property {number} quantity - 商品数量
 * @property {number} totalPrice - 商品总价
 * @property {string} productSpec - 商品规格
 */

/**
 * 创建订单列表请求对象
 * @param {number} pageNum - 页码，从1开始
 * @param {number} pageSize - 每页条数
 * @param {number} [status] - 订单状态，可选
 * @param {string} [keyword] - 搜索关键词，可选
 * @returns {OrderListRequest} - 订单列表请求对象
 */
function createOrderListRequest(pageNum = 1, pageSize = 10, status = null, keyword = null) {
  const request = {
    pageNum,
    pageSize
  };
  
  if (status !== null && status !== undefined) {
    request.status = status;
  }
  
  if (keyword) {
    request.keyword = keyword;
  }
  
  return request;
}

module.exports = {
  createOrderListRequest
}; 