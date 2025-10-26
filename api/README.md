# 微信小程序商城 API 接口文档

## 目录结构

```
api/
  ├── config/           # 配置文件
  │   └── env.js        # 环境配置
  ├── interceptor/      # 拦截器
  │   └── index.js      # 请求和响应拦截器
  ├── service/          # API服务
  │   ├── wxUserService.js    # 微信用户相关API
  │   ├── orderService.js     # 订单相关API
  │   ├── productService.js   # 商品相关API
  │   └── cartService.js      # 购物车相关API
  ├── http.js           # HTTP请求工具
  ├── index.js          # API模块入口
  └── README.md         # API文档
```

## 环境配置

项目支持多环境配置，在 `api/config/env.js` 中进行设置：

- DEV：开发环境 (http://127.0.0.1:8080)
- TEST：测试环境 (http://test-api.example.com)
- PROD：生产环境 (https://api.example.com)

要切换环境，只需修改 `CURRENT_ENV` 的值即可。

## 使用方法

### 导入API服务

```javascript
const { wxUserService, orderService, productService, cartService } = require('../../api/index');
```

### 调用API方法

```javascript
// 示例：调用微信登录API
wxUserService.login(code)
  .then(result => {
    // 处理成功响应
    console.log(result.data);
  })
  .catch(error => {
    // 处理错误
    console.error(error);
  });
```

## API服务列表

### 1. 微信用户服务 (wxUserService)

| 方法名 | 描述 | 参数 |
|-------|------|------|
| login | 微信登录 | code: 微信登录code |
| getUserInfo | 获取用户信息 | openId: 用户openId, encryptedData: 加密数据, iv: 加密向量 |
| getPhoneNumber | 获取手机号 | openId: 用户openId, encryptedData: 加密数据, iv: 加密向量 |
| getUserList | 获取用户列表 | 无 |
| checkLoginStatus | 检查用户登录状态 | 无 |
| updateUserInfo | 更新用户信息 | userInfo: 用户信息对象 |

### 2. 订单服务 (orderService)

| 方法名 | 描述 | 参数 |
|-------|------|------|
| getOrderList | 获取订单列表 | params: 查询参数 |
| getOrderDetail | 获取订单详情 | orderId: 订单ID |
| createOrder | 创建订单 | orderData: 订单数据 |
| cancelOrder | 取消订单 | orderId: 订单ID |
| deleteOrder | 删除订单 | orderId: 订单ID |
| payOrder | 支付订单 | orderId: 订单ID |
| confirmReceive | 确认收货 | orderId: 订单ID |

### 3. 商品服务 (productService)

| 方法名 | 描述 | 参数 |
|-------|------|------|
| getProductList | 获取商品列表 | params: 查询参数 |
| getProductDetail | 获取商品详情 | productId: 商品ID |
| getCategories | 获取商品分类 | 无 |
| getProductsByCategory | 根据分类获取商品 | categoryId: 分类ID, params: 其他查询参数 |
| searchProducts | 搜索商品 | keyword: 搜索关键词, params: 其他查询参数 |
| getHotProducts | 获取热门商品 | limit: 获取数量 |
| getRecommendProducts | 获取推荐商品 | limit: 获取数量 |

### 4. 购物车服务 (cartService)

| 方法名 | 描述 | 参数 |
|-------|------|------|
| getCartList | 获取购物车列表 | 无 |
| addToCart | 添加商品到购物车 | productId: 商品ID, quantity: 数量, attributes: 商品属性 |
| updateCartItem | 更新购物车商品数量 | cartItemId: 购物车项ID, quantity: 数量 |
| removeCartItem | 删除购物车商品 | cartItemId: 购物车项ID |
| clearCart | 清空购物车 | 无 |
| selectCartItem | 选择/取消选择购物车商品 | cartItemId: 购物车项ID, selected: 是否选择 |
| selectAllCartItems | 全选/取消全选购物车商品 | selected: 是否全选 |

## 响应格式

后端接口返回的数据格式有两种：

### 格式一
```javascript
{
  code: 0,           // 状态码，0表示成功
  message: "成功",    // 状态信息
  data: {            // 响应数据
    // 具体数据字段
  }
}
```

### 格式二
```javascript
{
  code: 200,         // 状态码，200表示成功
  message: "操作成功", // 状态信息
  data: {            // 响应数据
    // 具体数据字段
  },
  dataExt: {}        // 扩展数据
}
```

## 认证和授权

所有需要用户登录的接口，都会在请求头中携带以下信息：

```
x-user-id: 用户ID
session-key: 会话密钥
```

## 错误处理

API请求错误会被统一处理，包括：

1. HTTP状态码错误
2. 业务逻辑错误（非0或200的code）
3. 网络请求失败

错误会通过Promise的reject返回，可以在catch中捕获。 