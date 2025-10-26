// 导入API服务
const { wxUserService } = require('../../api/index');

Page({
  data: {
    // 页面数据
  },

  onLoad(options) {
    // 页面加载时的逻辑
  },

  onNavBack() {
    wx.navigateBack();
  },

  onGetPhoneNumber(e) {
    if (e.detail.errMsg === 'getPhoneNumber:ok') {
      // 获取手机号成功
      const { encryptedData, iv } = e.detail;
      // 调用后端接口解密手机号
      this.bindPhoneNumber(encryptedData, iv);
    } else {
      // 用户拒绝授权
      wx.showToast({
        title: '授权失败',
        icon: 'none'
      });
    }
  },

  bindPhoneNumber(encryptedData, iv) {
    // 显示加载中
    wx.showLoading({
      title: '绑定中...',
      mask: true
    });

    // 获取用户信息
    const userInfo = wx.getStorageSync('userInfo');
    if (!userInfo || !userInfo.openId) {
      wx.hideLoading();
      wx.showToast({
        title: '请先登录',
        icon: 'none'
      });
      return;
    }

    // 调用API服务绑定手机号
    wxUserService.getPhoneNumber(userInfo.openId, encryptedData, iv)
      .then(result => {
        wx.hideLoading();
        // 更新本地存储的用户信息
        const phoneData = result.data || result; // 处理两种可能的返回格式
        const storedUserInfo = wx.getStorageSync('userInfo') || {};
        wx.setStorageSync('userInfo', {...storedUserInfo, ...phoneData});
        
        console.log('绑定手机号成功:', phoneData);
        
        // 显示成功提示
        wx.showToast({
          title: '绑定成功',
          icon: 'success',
          duration: 1500,
          success: () => {
            setTimeout(() => {
              wx.navigateBack();
            }, 1500);
          }
        });
      })
      .catch(error => {
        wx.hideLoading();
        console.error('绑定手机号失败:', error);
        wx.showToast({
          title: '绑定失败',
          icon: 'none'
        });
      });
  },

  skipLogin() {
    // 暂不登录，返回上一页
    wx.navigateBack();
  },

  smsLogin() {
    // 跳转到短信验证登录页面
    wx.navigateTo({
      url: '/pages/smsLogin/smsLogin'
    });
  }
}); 