Page({
  data: {
    userInfo: {
      avatarUrl: '/images/default-avatar.png',
      nickName: '未登录'
    },
    userId: '',
    isLogin: false,
    orderTypes: [
      { 
        id: 1, 
        name: '待付款', 
        iconClass: 'balance-pay',
        type: 'pending'
      },
      { 
        id: 2, 
        name: '待发货', 
        iconClass: 'todo-list-o',
        type: 'shipping'
      },
      { 
        id: 3, 
        name: '待收货', 
        iconClass: 'logistics',
        type: 'receiving'
      },
      { 
        id: 4, 
        name: '待评价', 
        iconClass: 'records-o',
        type: 'review'
      }
    ],
    menuItems: [
      { id: 1, name: '我的卡包', iconClass: 'coupon-o' },
      { id: 2, name: '收货地址', iconClass: 'location-o' },
      { id: 3, name: '个人信息', iconClass: 'manager-o' },
      { id: 4, name: '联系客服', iconClass: 'phone-o' },
      { id: 5, name: '设置', iconClass: 'setting-o' }
    ]
  },

  onLoad: function() {
    this.checkLoginStatus();
  },

  onShow() {
    // 每次页面显示时检查登录状态
    this.checkLoginStatus();
  },

  checkLoginStatus() {
    // 检查本地存储中是否有token和用户信息
    const token = wx.getStorageSync('token');
    const userInfo = wx.getStorageSync('userInfo');
    
    if (token && userInfo && userInfo.userId) {
      // 已登录，更新用户信息
      this.setData({
        userInfo: {
          avatarUrl: userInfo.avatarUrl || '/images/default-avatar.png',
          nickName: userInfo.nickName || '微信用户'
        },
        userId: userInfo.userId,
        isLogin: true
      });
    } else {
      // 未登录，显示默认信息
      this.setData({
        userInfo: {
          avatarUrl: '/images/default-avatar.png',
          nickName: '未登录'
        },
        userId: '',
        isLogin: false
      });
      
      // 清除可能存在的无效数据
      wx.removeStorageSync('token');
      wx.removeStorageSync('userInfo');
    }
  },

  viewAllOrders() {
    // 检查登录状态
    if (!this.data.isLogin) {
      this.goToLogin();
      return;
    }
    
    wx.navigateTo({
      url: '/pages/orderList/orderList?type=all'
    });
  },

  goToOrderList(e) {
    // 检查登录状态
    if (!this.data.isLogin) {
      this.goToLogin();
      return;
    }
    
    const type = e.currentTarget.dataset.type;
    wx.navigateTo({
      url: `/pages/orderList/orderList?type=${type}`
    });
  },

  goToBindPhone() {
    // 检查登录状态
    if (!this.data.isLogin) {
      this.goToLogin();
      return;
    }
    
    wx.navigateTo({
      url: '/pages/bindPhone/bindPhone'
    });
  },

  goToLogin() {
    wx.navigateTo({
      url: '/pages/login/login'
    });
  },

  handleMenuItemClick(e) {
    const id = e.currentTarget.dataset.id;
    
    // 检查登录状态
    if (!this.data.isLogin) {
      this.goToLogin();
      return;
    }
    
    // 根据菜单项ID执行相应操作
    switch(id) {
      case 1: // 我的卡包
        wx.showToast({
          title: '我的卡包功能开发中',
          icon: 'none'
        });
        break;
      case 2: // 收货地址
        wx.navigateTo({
          url: '/pages/address/address'
        });
        break;
      case 3: // 个人信息
        // 显示加载提示
        wx.showLoading({
          title: '加载中...',
          mask: true
        });
        
        // 导入API服务
        const { wxUserService } = require('../../api/index');
        
        // 调用接口获取用户信息
        wxUserService.getCurrentUserInfo()
          .then(result => {
            wx.hideLoading();
            
            // 获取用户信息成功，跳转到个人信息页面
            const userData = result.data || result;
            
            // 将最新的用户信息保存到本地存储
            const storedUserInfo = wx.getStorageSync('userInfo') || {};
            wx.setStorageSync('userInfo', {...storedUserInfo, ...userData});
            
            // 跳转到个人信息页面，并传递用户信息
            wx.navigateTo({
              url: '/pages/userInfo/userInfo'
            });
          })
          .catch(error => {
            wx.hideLoading();
            console.error('获取用户信息失败:', error);
            
            // 即使获取用户信息失败，也跳转到个人信息页面
            wx.navigateTo({
              url: '/pages/userInfo/userInfo'
            });
          });
        break;
      case 4: // 联系客服
        wx.showToast({
          title: '客服功能开发中',
          icon: 'none'
        });
        break;
      case 5: // 设置
        wx.navigateTo({
          url: '/pages/settings/settings'
        });
        break;
      default:
        break;
    }
  }
}) 