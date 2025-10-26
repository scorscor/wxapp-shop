// index.js
const defaultAvatarUrl = 'https://mmbiz.qpic.cn/mmbiz/icTdbqWNOwNRna42FI242Lcia07jQodd2FJGIYQfG0LAJGFxM4FbnQP6yfMxBgJ0F3YRqJCJ1aPAK2dQagdusBZg/0'

Page({
  data: {
    motto: 'Hello World',
    userInfo: {
      avatarUrl: defaultAvatarUrl,
      nickName: '',
    },
    hasUserInfo: false,
    canIUseGetUserProfile: wx.canIUse('getUserProfile'),
    canIUseNicknameComp: wx.canIUse('input.type.nickname'),
    banners: [
      { id: 1, imageUrl: '/images/banner/banner1.png' },
      { id: 2, imageUrl: '/images/banner/banner2.png' },
      { id: 3, imageUrl: '/images/banner/banner3.png' }
    ],
    navItems: [
      { id: 1, name: '新品首发', icon: '/images/nav/new.png' },
      { id: 2, name: '热卖商品', icon: '/images/nav/hot.png' },
      { id: 3, name: '优惠活动', icon: '/images/nav/sale.png' },
      { id: 4, name: '全部分类', icon: '/images/nav/category.png' }
    ],
    products: [
      {
        id: 1,
        image: '/images/demo/yifu.png',
        name: '【日日鲜】保罗工坊鲜奶白吐司面包6片240g/份',
        tags: ['仅量上市且当天', 'DIY美味'],
        price: 6.8,
        unit: '份',
        promotion: '近30天买过2次',
        specialTag: {
          text: '吐司人气榜第1名',
          type: 'rank'
        }
      },
      {
        id: 2,
        image: '/images/demo/yifu2.png',
        name: '伊利若咖啡雪糕（5支装）350g/盒',
        tags: ['阿拉比卡咖啡粉', '经典升级'],
        price: 9.9,
        unit: '盒',
        promotion: '近30天买过2次',
        specialTag: {
          text: '冷冻',
          type: 'cold'
        }
      },
      {
        id: 3,
        image: '/images/demo/yifu3.png',
        name: '蒙牛纯甄风味酸奶芝士口味200g*2',
        tags: ['冷藏配送', '人气爆款'],
        price: 15.8,
        unit: '组',
        promotion: '近7天销量1.2万+',
        specialTag: {
          text: '冷藏',
          type: 'cold'
        }
      },
      {
        id: 4,
        image: '/images/demo/yifu4.png',
        name: '三只松鼠每日坚果大礼包30包',
        tags: ['量贩装', '营养早餐'],
        price: 99,
        unit: '盒',
        promotion: '近30天买过1.5万次',
        specialTag: {
          text: '榜单No.1',
          type: 'rank'
        }
      },
      {
        id: 5,
        image: '/images/demo/yifu.png',
        name: '百事可乐原味碳酸饮料330ml*6罐',
        tags: ['畅爽夏日', '冰镇更佳'],
        price: 12.9,
        unit: '组',
        promotion: '近7天销量8000+',
        specialTag: {
          text: '饮料榜第2名',
          type: 'rank'
        }
      },
      {
        id: 6,
        image: '/images/demo/yifu2.png',
        name: '卡士原味鲜酪乳100g*8盒',
        tags: ['营养早餐', '冷藏配送'],
        price: 29.9,
        unit: '组',
        promotion: '近30天买过8000次',
        specialTag: {
          text: '冷藏',
          type: 'cold'
        }
      },
      {
        id: 7,
        image: '/images/demo/yifu3.png',
        name: '好丽友派巧克力味蛋糕12枚',
        tags: ['下午茶', '休闲零食'],
        price: 19.9,
        unit: '盒',
        promotion: '近7天销量1万+',
        specialTag: {
          text: '零食榜第3名',
          type: 'rank'
        }
      },
      {
        id: 8,
        image: '/images/demo/yifu4.png',
        name: '统一老坛酸菜牛肉面桶装120g*6桶',
        tags: ['方便速食', '经典美味'],
        price: 24.9,
        unit: '组',
        promotion: '近30天买过1.2万次',
        specialTag: {
          text: '方便面榜第1名',
          type: 'rank'
        }
      },
      {
        id: 9,
        image: '/images/demo/yifu.png',
        name: '雀巢咖啡1+2原味100条装',
        tags: ['提神醒脑', '办公室必备'],
        price: 69.9,
        unit: '盒',
        promotion: '近7天销量5000+',
        specialTag: {
          text: '咖啡榜第2名',
          type: 'rank'
        }
      },
      {
        id: 10,
        image: '/images/demo/yifu2.png',
        name: '和路雪梦龙香草口味冰淇淋3支装',
        tags: ['夏日冰品', '网红爆款'],
        price: 19.9,
        unit: '盒',
        promotion: '近30天买过9000次',
        specialTag: {
          text: '冷冻',
          type: 'cold'
        }
      }
    ],
    location: '联谊商园·联福苑',
    searchValue: '',
    todayDeals: [
      {
        id: 1,
        image: '/images/demo/yifu.png',
        currentPrice: 9.9,
        originalPrice: 12.8
      },
      {
        id: 2,
        image: '/images/demo/yifu2.png',
        currentPrice: 6.9,
        originalPrice: 9.8
      },
      {
        id: 3,
        image: '/images/demo/yifu3.png',
        currentPrice: 10.9,
        originalPrice: 12.5
      },
      {
        id: 4,
        image: '/images/demo/yifu4.png',
        currentPrice: 6.99,
        originalPrice: 7.99
      }
    ],
    categories: [
      { id: 1, name: '水果鲜花', image: '/images/demo/yifu.png' },
      { id: 2, name: '蔬菜豆制品', image: '/images/demo/yifu2.png' },
      { id: 3, name: '肉禽蛋', image: '/images/demo/yifu3.png' },
      { id: 4, name: '水产海鲜', image: '/images/demo/yifu4.png' },
      { id: 5, name: '乳品烘焙', image: '/images/demo/yifu.png' },
      { id: 6, name: '快手菜', image: '/images/demo/yifu2.png' },
      { id: 7, name: '冻品面点', image: '/images/demo/yifu3.png' },
      { id: 8, name: '粮油调味', image: '/images/demo/yifu4.png' },
      { id: 9, name: '酒水饮料', image: '/images/demo/yifu.png' },
      { id: 10, name: '休闲零食', image: '/images/demo/yifu2.png' }
    ]
  },
  bindViewTap() {
    wx.navigateTo({
      url: '../logs/logs'
    })
  },
  onChooseAvatar(e) {
    const { avatarUrl } = e.detail
    const { nickName } = this.data.userInfo
    this.setData({
      "userInfo.avatarUrl": avatarUrl,
      hasUserInfo: nickName && avatarUrl && avatarUrl !== defaultAvatarUrl,
    })
  },
  onInputChange(e) {
    const nickName = e.detail.value
    const { avatarUrl } = this.data.userInfo
    this.setData({
      "userInfo.nickName": nickName,
      hasUserInfo: nickName && avatarUrl && avatarUrl !== defaultAvatarUrl,
    })
  },
  getUserProfile(e) {
    // 推荐使用wx.getUserProfile获取用户信息，开发者每次通过该接口获取用户个人信息均需用户确认，开发者妥善保管用户快速填写的头像昵称，避免重复弹窗
    wx.getUserProfile({
      desc: '展示用户信息', // 声明获取用户个人信息后的用途，后续会展示在弹窗中，请谨慎填写
      success: (res) => {
        console.log(res)
        this.setData({
          userInfo: res.userInfo,
          hasUserInfo: true
        })
      }
    })
  },
  onLoad: function() {
    // 页面加载时的逻辑
  },
  onSearchTap: function() {
    wx.navigateTo({
      url: '/pages/search/search'
    });
  },
  onProductTap(e) {
    const { id } = e.currentTarget.dataset;
    wx.navigateTo({
      url: `/pages/product/detail/detail?id=${id}`
    });
  },
  onSearch(e) {
    const value = e.detail.value;
    // 实现搜索逻辑
  },
  onLocationTap() {
    // 实现定位选择逻辑
  },
  onCategoryTap(e) {
    const { id, name } = e.currentTarget.dataset;
    // 跳转到分类页并传递分类ID和名称
    wx.switchTab({
      url: '/pages/category/category',
      success: () => {
        // 使用全局变量存储所选分类，因为switchTab不能直接传参
        getApp().globalData = getApp().globalData || {};
        getApp().globalData.selectedCategory = {
          id: id,
          name: name
        };
      }
    });
  },
  onDealTap(e) {
    const id = e.currentTarget.dataset.id;
    // 跳转到商品详情页
  },
  onTabChange(e) {
    const index = e.currentTarget.dataset.index;
    // 实现底部导航切换逻辑
  },
  onShow() {
  },
})
