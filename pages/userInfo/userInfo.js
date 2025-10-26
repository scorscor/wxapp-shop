// pages/userInfo/userInfo.js
// 导入API服务
const { wxUserService } = require('../../api/index');

Page({

  /**
   * 页面的初始数据
   */
  data: {
    userInfo: {
      avatarUrl: '/images/default-avatar.png',
      nickName: '微信用户',
      gender: 0,
      country: '',
      province: '',
      city: '',
      phone: ''
    },
    genderText: ['未知', '男', '女'],
    isLoading: true,
    showNicknameActions: false,
    nicknameActions: [
      { name: '使用微信昵称' },
      { name: '自定义输入昵称' }
    ]
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    // 页面加载时获取本地存储的用户信息
    const userInfo = wx.getStorageSync('userInfo') || {};
    
    // 更新页面数据
    this.setData({
      userInfo: {
        avatarUrl: userInfo.avatarUrl || '/images/default-avatar.png',
        nickName: userInfo.nickName || '微信用户',
        gender: userInfo.gender || 0,
        country: userInfo.country || '',
        province: userInfo.province || '',
        city: userInfo.city || '',
        phone: userInfo.phone || ''
      },
      isLoading: false
    });
    
    // 重新获取最新的用户信息
    this.fetchUserInfo();
  },

  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady() {

  },

  /**
   * 生命周期函数--监听页面显示
   */
  onShow() {

  },

  /**
   * 生命周期函数--监听页面隐藏
   */
  onHide() {

  },

  /**
   * 生命周期函数--监听页面卸载
   */
  onUnload() {

  },

  /**
   * 页面相关事件处理函数--监听用户下拉动作
   */
  onPullDownRefresh() {
    // 下拉刷新时重新获取用户信息
    // this.fetchUserInfo();
  },

  /**
   * 页面上拉触底事件的处理函数
   */
  onReachBottom() {

  },

  /**
   * 用户点击右上角分享
   */
  onShareAppMessage() {

  },

  fetchUserInfo() {
    this.setData({ isLoading: true });
    
    // 调用接口获取最新用户信息
    wxUserService.getCurrentUserInfo()
      .then(result => {
        const userData = result.data || result;
        
        // 更新本地存储
        const storedUserInfo = wx.getStorageSync('userInfo') || {};
        wx.setStorageSync('userInfo', {...storedUserInfo, ...userData});
        
        // 更新页面数据
        this.setData({
          userInfo: {
            avatarUrl: userData.avatarUrl || this.data.userInfo.avatarUrl,
            nickName: userData.nickName || this.data.userInfo.nickName,
            gender: userData.gender || this.data.userInfo.gender,
            country: userData.country || this.data.userInfo.country,
            province: userData.province || this.data.userInfo.province,
            city: userData.city || this.data.userInfo.city,
            phone: userData.phone || this.data.userInfo.phone
          },
          isLoading: false
        });
        
        // 停止下拉刷新
        wx.stopPullDownRefresh();
      })
      .catch(error => {
        console.error('获取用户信息失败:', error);
        this.setData({ isLoading: false });
        
        // 停止下拉刷新
        wx.stopPullDownRefresh();
        
        wx.showToast({
          title: '获取用户信息失败',
          icon: 'none'
        });
      });
  },
  
  onNavBack() {
    wx.navigateBack();
  },
  
  // 微信官方头像选择回调
  onChooseAvatar(e) {
    try {
      // 检查是否成功选择了头像
      if (!e.detail || !e.detail.avatarUrl) {
        console.log('用户取消了头像选择或未获取到头像');
        return;
      }
      
      const tempFilePath = e.detail.avatarUrl;
      console.log('选择的微信头像临时路径:', tempFilePath);
      
      // 显示加载提示
      wx.showLoading({
        title: '上传中...',
        mask: true
      });
      
      // 判断是小程序临时文件路径的各种情况
      // 1. 临时路径通常以wxfile://或http://tmp/开头
      // 2. 或者包含字符串"tmp"
      const isTempFile = tempFilePath.indexOf('wxfile://') === 0 || 
                        tempFilePath.indexOf('http://tmp/') === 0 || 
                        tempFilePath.indexOf('/tmp/') === 0 ||
                        tempFilePath.includes('tmp');
      
      // 微信官方CDN图片URL，可以直接通过URL上传
      const isWechatCdnUrl = tempFilePath.indexOf('https://thirdwx.qlogo.cn') === 0 || 
                            tempFilePath.indexOf('https://wx.qlogo.cn') === 0 ||
                            tempFilePath.indexOf('https://mmbiz.qpic.cn') === 0;
      
      console.log('是临时文件路径:', isTempFile);
      console.log('是微信CDN URL:', isWechatCdnUrl);
      
      // 在开发者工具的Windows环境中，由于临时文件可能无法访问，使用默认头像进行测试
      if (wx.getSystemInfoSync().platform === 'windows') {
        console.log('Windows环境，使用默认头像进行测试');
        this.useDefaultAvatarForTesting();
        return;
      }
      
      if (isWechatCdnUrl) {
        // 如果是微信官方CDN URL，使用URL上传方式
        console.log('使用URL上传方式');
        this.uploadAvatarByUrl(tempFilePath);
      } else if (isTempFile) {
        // 如果是临时文件路径，先尝试直接上传文件，如果失败再转为Base64上传
        console.log('使用文件上传方式');
        this.uploadAvatarToServer(tempFilePath);
      } else {
        // 其他情况，尝试直接上传文件
        console.log('使用通用上传方式');
        this.uploadAvatarToServer(tempFilePath);
      }
    } catch (error) {
      console.error('处理头像选择时出错:', error);
      wx.hideLoading();
      
      // 在出错时使用默认头像
      this.useDefaultAvatarForTesting();
    }
  },
  
  // 使用URL方式上传头像
  uploadAvatarByUrl(avatarUrl) {
    console.log('使用URL方式上传头像:', avatarUrl);
    
    // 调用API上传头像URL
    wxUserService.uploadAvatarByUrl(avatarUrl)
      .then(result => {
        const data = result.data || result;
        
        if (data.avatarUrl) {
          // 更新本地存储的用户信息
          const storedUserInfo = wx.getStorageSync('userInfo') || {};
          storedUserInfo.avatarUrl = data.avatarUrl;
          wx.setStorageSync('userInfo', storedUserInfo);
          
          // 更新页面数据
          const userInfo = this.data.userInfo;
          userInfo.avatarUrl = data.avatarUrl;
          this.setData({ userInfo });
          
          wx.hideLoading();
          wx.showToast({
            title: '更新成功',
            icon: 'success'
          });
        } else {
          wx.hideLoading();
          wx.showToast({
            title: '上传失败',
            icon: 'none'
          });
        }
      })
      .catch(error => {
        console.error('头像URL上传失败:', error);
        wx.hideLoading();
        wx.showToast({
          title: '上传失败',
          icon: 'none'
        });
      });
  },
  
  // 在开发环境中使用默认头像进行测试
  useDefaultAvatarForTesting() {
    // 可以使用应用内的默认头像或在线图片
    const defaultAvatar = '/images/default-avatar.png';
    
    // 使用在线测试图片URL（如果要测试URL上传模式）
    const onlineTestAvatar = 'https://mmbiz.qpic.cn/mmbiz/icTdbqWNOwNRna42FI242Lcia07jQodd2FJGIYQfG0LAJGFxM4FbnQP6yfMxBgJ0F3YRqJCJ1aPAK2dQagdusBZg/0';
    
    // 根据需求选择是测试本地头像还是在线头像上传
    const useOnlineAvatar = true; // 设置为true使用在线头像，false使用本地头像
    
    if (useOnlineAvatar) {
      // 测试URL上传方式
      this.uploadAvatarByUrl(onlineTestAvatar);
    } else {
      // 更新页面数据
      const userInfo = this.data.userInfo;
      userInfo.avatarUrl = defaultAvatar;
      this.setData({ userInfo });
      
      // 更新本地存储
      const storedUserInfo = wx.getStorageSync('userInfo') || {};
      storedUserInfo.avatarUrl = defaultAvatar;
      wx.setStorageSync('userInfo', storedUserInfo);
      
      wx.hideLoading();
      wx.showToast({
        title: '开发环境下使用默认头像',
        icon: 'none'
      });
    }
  },
  
  // 上传头像到服务器
  uploadAvatarToServer(tempFilePath) {
    // 在Windows环境下的开发者工具中，可以先只更新本地，方便测试
    if (wx.getSystemInfoSync().platform === 'windows') {
      console.log('Windows环境，仅更新本地头像');
      
      // 更新页面数据
      const userInfo = this.data.userInfo;
      userInfo.avatarUrl = tempFilePath;
      this.setData({ userInfo });
      
      // 更新本地存储
      const storedUserInfo = wx.getStorageSync('userInfo') || {};
      storedUserInfo.avatarUrl = tempFilePath;
      wx.setStorageSync('userInfo', storedUserInfo);
      
      wx.hideLoading();
      wx.showToast({
        title: '更新成功',
        icon: 'success'
      });
      
      return;
    }
    
    console.log('开始上传文件:', tempFilePath);
    
    // 检查文件路径是否包含 "http://tmp/" 或类似格式
    const isTmpHttpPath = tempFilePath.indexOf('http://tmp/') === 0 || tempFilePath.includes('tmp');
    
    if (isTmpHttpPath) {
      // 对于http://tmp/开头的临时路径，直接使用Base64转换方式
      this.convertToBase64AndUpload(tempFilePath);
      return;
    }
    
    // 先尝试获取文件信息，确认文件存在且可访问
    wx.getFileInfo({
      filePath: tempFilePath,
      success: (fileInfo) => {
        console.log('文件信息:', fileInfo);
        
        // 使用后端提供的头像上传接口
        wx.uploadFile({
          url: `${require('../../api/config/env').BASE_URL}/api/wx/user/avatar`,
          filePath: tempFilePath,
          name: 'file',
          header: {
            'Authorization': wx.getStorageSync('token')
          },
          success: (res) => {
            console.log('头像上传成功:', res);
            
            try {
              // 解析返回的数据
              const data = JSON.parse(res.data);
              
              if (data.code === 0) {
                // 获取服务器返回的URL
                const avatarUrl = data.data.avatarUrl;
                
                // 更新本地存储的用户信息
                const storedUserInfo = wx.getStorageSync('userInfo') || {};
                storedUserInfo.avatarUrl = avatarUrl;
                wx.setStorageSync('userInfo', storedUserInfo);
                
                // 更新页面数据
                const userInfo = this.data.userInfo;
                userInfo.avatarUrl = avatarUrl;
                this.setData({ userInfo });
                
                wx.hideLoading();
                wx.showToast({
                  title: '更新成功',
                  icon: 'success'
                });
              } else {
                console.error('上传失败:', data.message);
                wx.hideLoading();
                wx.showToast({
                  title: data.message || '上传失败',
                  icon: 'none'
                });
              }
            } catch (error) {
              console.error('解析上传结果失败:', error);
              wx.hideLoading();
              wx.showToast({
                title: '上传失败',
                icon: 'none'
              });
            }
          },
          fail: (error) => {
            console.error('头像上传失败:', error);
            
            // 上传失败时尝试使用Base64方式
            this.convertToBase64AndUpload(tempFilePath);
          }
        });
      },
      fail: (error) => {
        console.error('获取文件信息失败:', error);
        
        // 如果无法获取文件信息，尝试直接转为base64上传
        this.convertToBase64AndUpload(tempFilePath);
      }
    });
  },
  
  // 将临时文件转为Base64并上传
  convertToBase64AndUpload(tempFilePath) {
    console.log('尝试转换文件为Base64:', tempFilePath);
    
    // 针对http://tmp/格式的临时路径，需要特殊处理
    const isTmpHttpPath = tempFilePath.indexOf('http://tmp/') === 0 || 
                        tempFilePath.indexOf('/tmp/') === 0;
    
    if (isTmpHttpPath) {
      console.log('检测到http://tmp/格式的临时路径，尝试将其本地化');
      
      // 对于这种临时路径，可以尝试先下载到本地再处理
      wx.downloadFile({
        url: tempFilePath,
        success: (res) => {
          console.log('临时文件下载成功:', res);
          if (res.statusCode === 200) {
            // 获取下载后的临时路径
            const localTempFilePath = res.tempFilePath;
            // 使用本地化后的临时路径重新调用上传方法
            this.convertLocalFileToBase64(localTempFilePath);
          } else {
            console.error('下载临时文件失败，状态码:', res.statusCode);
            this.fallbackToDefaultAvatar();
          }
        },
        fail: (error) => {
          console.error('下载临时文件失败:', error);
          this.fallbackToDefaultAvatar();
        }
      });
      return;
    }
    
    // 对于正常的本地临时文件路径，直接读取
    this.convertLocalFileToBase64(tempFilePath);
  },
  
  // 读取本地文件并转为Base64上传
  convertLocalFileToBase64(filePath) {
    wx.getFileSystemManager().readFile({
      filePath: filePath,
      encoding: 'base64',
      success: (res) => {
        console.log('文件转换为Base64成功');
        // 上传Base64格式的头像
        wxUserService.uploadAvatarBase64(res.data)
          .then(result => {
            const data = result.data || result;
            
            if (data.avatarUrl) {
              // 更新本地存储的用户信息
              const storedUserInfo = wx.getStorageSync('userInfo') || {};
              storedUserInfo.avatarUrl = data.avatarUrl;
              wx.setStorageSync('userInfo', storedUserInfo);
              
              // 更新页面数据
              const userInfo = this.data.userInfo;
              userInfo.avatarUrl = data.avatarUrl;
              this.setData({ userInfo });
              
              wx.hideLoading();
              wx.showToast({
                title: '更新成功',
                icon: 'success'
              });
            } else {
              wx.hideLoading();
              wx.showToast({
                title: '上传失败',
                icon: 'none'
              });
            }
          })
          .catch(error => {
            console.error('Base64头像上传失败:', error);
            wx.hideLoading();
            wx.showToast({
              title: '上传失败',
              icon: 'none'
            });
          });
      },
      fail: (error) => {
        console.error('读取文件失败:', error);
        this.fallbackToDefaultAvatar();
      }
    });
  },
  
  // 当所有方法都失败时，使用默认头像
  fallbackToDefaultAvatar() {
    console.log('所有上传方式都失败，使用默认头像');
    wx.hideLoading();
    wx.showToast({
      title: '上传失败，使用默认头像',
      icon: 'none'
    });
    
    // 可以使用应用内的默认头像
    const defaultAvatar = '/images/default-avatar.png';
    
    // 更新页面数据
    const userInfo = this.data.userInfo;
    userInfo.avatarUrl = defaultAvatar;
    this.setData({ userInfo });
    
    // 更新本地存储
    const storedUserInfo = wx.getStorageSync('userInfo') || {};
    storedUserInfo.avatarUrl = defaultAvatar;
    wx.setStorageSync('userInfo', storedUserInfo);
  },
  
  // 更新用户昵称
  updateNickname() {
    this.setData({ showNicknameActions: true });
  },
  
  // 关闭昵称操作菜单
  onCloseNicknameActions() {
    this.setData({ showNicknameActions: false });
  },
  
  // 选择昵称操作
  onSelectNicknameAction(event) {
    // 获取点击的选项名称
    const { name } = event.detail;
    this.setData({ showNicknameActions: false });
    
    console.log('选择的操作:', name);
    
    if (name === '使用微信昵称') {
      // 使用微信昵称
      this.useWechatNickname();
    } else {
      // 自定义输入昵称
      wx.navigateTo({
        url: '/pages/userInfo/nickname/nickname?nickname=' + this.data.userInfo.nickName
      });
    }
  },
  
  // 使用微信昵称
  useWechatNickname() {
    console.log('获取微信昵称');
    
    wx.getUserProfile({
      desc: '获取您的微信昵称',
      success: (res) => {
        const userInfo = res.userInfo;
        console.log('获取到的用户信息:', userInfo);
        
        // 显示加载提示
        wx.showLoading({
          title: '更新中...',
          mask: true
        });
        
        // 更新用户信息
        wxUserService.updateUserInfo({ nickName: userInfo.nickName })
          .then(result => {
            wx.hideLoading();
            
            // 更新本地存储的用户信息
            const storedUserInfo = wx.getStorageSync('userInfo') || {};
            storedUserInfo.nickName = userInfo.nickName;
            wx.setStorageSync('userInfo', storedUserInfo);
            
            // 更新页面数据
            const currentUserInfo = this.data.userInfo;
            currentUserInfo.nickName = userInfo.nickName;
            this.setData({ userInfo: currentUserInfo });
            
            wx.showToast({
              title: '更新成功',
              icon: 'success'
            });
          })
          .catch(error => {
            wx.hideLoading();
            console.error('更新昵称失败:', error);
            
            wx.showToast({
              title: '更新失败',
              icon: 'none'
            });
          });
      },
      fail: (err) => {
        console.log('获取用户信息失败:', err);
        wx.showToast({
          title: '已取消',
          icon: 'none'
        });
      }
    });
  }
})