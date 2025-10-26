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

  onCancel() {
    wx.navigateBack();
  },

  onAgree() {
    // 显示加载提示
    wx.showLoading({
      title: '登录中...',
      mask: true
    });

    // 调用微信登录接口
    wx.login({
      success: (res) => {
        if (res.code) {
          // 调用后端登录接口
          this.loginRequest(res.code);
        } else {
          wx.hideLoading();
          wx.showToast({
            title: '登录失败：' + res.errMsg,
            icon: 'none'
          });
        }
      },
      fail: (err) => {
        wx.hideLoading();
        wx.showToast({
          title: '登录失败：' + err.errMsg,
          icon: 'none'
        });
      }
    });
  },

  loginRequest(code) {
    // 调用后端登录接口
    wxUserService.login(code)
      .then(result => {
        wx.hideLoading();
        // 登录成功，保存用户信息到本地存储
        const userData = result.data || result; // 处理两种可能的返回格式
        
        // 保存token到本地存储
        if (userData.token) {
          wx.setStorageSync('token', userData.token);
        }
        
        wx.setStorageSync('userInfo', userData);
        
        console.log('登录成功，用户信息：', userData);
        
        // 如果用户没有完善信息，则获取用户信息
        if (!userData.hasUserInfo) {
          this.getUserInfo(userData.openId, userData.sessionKey);
        } else {
          // 返回上一页
          wx.showToast({
            title: '登录成功',
            icon: 'success',
            duration: 1500,
            success: () => {
              setTimeout(() => {
                wx.navigateBack();
              }, 1500);
            }
          });
        }
      })
      .catch(error => {
        wx.hideLoading();
        console.error('登录失败:', error);
      });
  },

  getUserInfo(openId, sessionKey) {
    // 获取用户信息
    wx.getUserProfile({
      desc: '用于完善会员资料',
      success: (res) => {
        // 将用户信息发送到后端
        this.updateUserInfo(openId, sessionKey, res.encryptedData, res.iv);
      },
      fail: (err) => {
        console.log('获取用户信息失败:', err);
        // 即使获取用户信息失败，也算登录成功
        wx.showToast({
          title: '登录成功',
          icon: 'success',
          duration: 1500,
          success: () => {
            setTimeout(() => {
              wx.navigateBack();
            }, 1500);
          }
        });
      }
    });
  },

  updateUserInfo(openId, sessionKey, encryptedData, iv) {
    // 将用户信息发送到后端
    wxUserService.getUserInfo(openId, encryptedData, iv)
      .then(result => {
        // 更新本地存储的用户信息
        const userData = result.data || result; // 处理两种可能的返回格式
        const storedUserInfo = wx.getStorageSync('userInfo') || {};
        wx.setStorageSync('userInfo', {...storedUserInfo, ...userData});
        
        // 返回上一页
        wx.showToast({
          title: '登录成功',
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
        console.error('更新用户信息失败:', error);
        // 即使更新用户信息失败，也算登录成功
        wx.showToast({
          title: '登录成功',
          icon: 'success',
          duration: 1500,
          success: () => {
            setTimeout(() => {
              wx.navigateBack();
            }, 1500);
          }
        });
      });
  }
}); 