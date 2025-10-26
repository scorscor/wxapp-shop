/**
 * API模块入口
 */

// 导入所有API服务
const wxUserService = require('./service/wxUserService');
const orderService = require('./service/orderService');
const productService = require('./service/productService');
const cartService = require('./service/cartService');

// 导入VO对象
const orderServiceVo = require('./service/orderServiceVo');

// 导出
module.exports = {
  wxUserService,
  orderService,
  productService,
  cartService,
  orderServiceVo
  // TODO: 导出其他API服务...
}; 