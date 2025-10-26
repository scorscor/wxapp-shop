// 导入API服务
const { wxUserService } = require('../../../api/index');

Page({
  data: {
    nickname: '',
    originalNickname: ''
  },

  onLoad(options) {
    // 获取传递过来的昵称
    const nickname = options.nickname || '';
    this.setData({
      nickname: nickname,
      originalNickname: nickname
    });
  },

  // 输入框内容变化
  onInput(e) {
    this.setData({
      nickname: e.detail.value
    });
  },

  // 清空输入框
  onClear() {
    this.setData({
      nickname: ''
    });
  },

  // 保存昵称
  onSave() {
    const nickname = this.data.nickname.trim();
    
    // 验证昵称
    if (!nickname) {
      wx.showToast({
        title: '昵称不能为空',
        icon: 'none'
      });
      return;
    }
    
    // 如果昵称没有变化，直接返回
    if (nickname === this.data.originalNickname) {
      wx.navigateBack();
      return;
    }
    
    // 显示加载提示
    wx.showLoading({
      title: '保存中...',
      mask: true
    });
    
    // 更新用户信息
    wxUserService.updateUserInfo({ nickName: nickname })
      .then(result => {
        wx.hideLoading();
        
        // 更新本地存储的用户信息
        const userInfo = wx.getStorageSync('userInfo') || {};
        userInfo.nickName = nickname;
        wx.setStorageSync('userInfo', userInfo);
        
        wx.showToast({
          title: '保存成功',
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
        console.error('更新昵称失败:', error);
        
        wx.showToast({
          title: '保存失败',
          icon: 'none'
        });
      });
  },

  // 返回上一页
  onNavBack() {
    wx.navigateBack();
  }
}); 