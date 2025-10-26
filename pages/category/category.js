Page({
  data: {
    currentCategory: 0,
    isLastCategory: false,
    isScrolling: false,
    showReleaseTips: false,
    touchStartY: 0,
    categories: [      {
      id: 1,
      name: '功能型',
      products: [
        {
          id: 101,
          name: '【爱妃苹果】新西兰envy爱妃苹果，果内紧致，带香味，颜值与口感并存',
          desc: '果肉细腻，清甜多汁',
          price: 99,
          image: '/images/demo/yifu.png'
        },
        {
          id: 101,
          name: '【爱妃苹果】新西兰envy爱妃苹果，果内紧致，带香味，颜值与口感并存',
          desc: '果肉细腻，清甜多汁',
          price: 99,
          image: '/images/demo/yifu.png'
        },
        {
          id: 101,
          name: '【爱妃苹果】新西兰envy爱妃苹果，果内紧致，带香味，颜值与口感并存',
          desc: '果肉细腻，清甜多汁',
          price: 99,
          image: '/images/demo/yifu.png'
        },
        {
          id: 102,
          name: '【新西兰红玫瑰苹果】颜值与口感并存，果肉紧致多汁',
          desc: '果肉细腻，清甜可口',
          price: 89,
          image: '/images/demo/yifu2.png'
        },
        {
          id: 103,
          name: '【智利青苹果】果肉爽脆，酸甜可口，清新解暑',
          desc: '酸甜可口，清脆爽口',
          price: 69,
          image: '/images/demo/yifu3.png'
        },
        {
          id: 104,
          name: '【陕西红富士】皮薄肉厚，香甜可口，产地直供',
          desc: '皮薄肉厚，香甜可口',
          price: 59,
          image: '/images/demo/yifu4.png'
        },
        {
          id: 105,
          name: '【山东黄金苹果】果形端正，色泽金黄，香甜可口',
          desc: '色泽金黄，香甜可口',
          price: 79,
          image: '/images/demo/yifu.png'
        }
      ]
    },
    {
      id: 2,
      name: '榴莲',
      products: [
        {
          id: 201,
          name: '【金枕头榴莲】泰国进口，果肉饱满，口感细腻',
          desc: '果肉饱满，香甜浓郁',
          price: 198,
          image: '/images/demo/yifu2.png'
        },
        {
          id: 202,
          name: '【猫山王榴莲】马来西亚进口，果肉金黄，香甜浓郁',
          desc: '果肉金黄，香味浓郁',
          price: 258,
          image: '/images/demo/yifu3.png'
        },
        {
          id: 203,
          name: '【榴莲干】泰国特产，香脆可口，休闲零食',
          desc: '香脆可口，休闲零食',
          price: 68,
          image: '/images/demo/yifu4.png'
        },
        {
          id: 204,
          name: '【榴莲饼】传统糕点，香甜可口，精美包装',
          desc: '传统糕点，香甜可口',
          price: 45,
          image: '/images/demo/yifu.png'
        },
        {
          id: 205,
          name: '【榴莲冰淇淋】夏日清凉，香甜浓郁，独特口感',
          desc: '夏日清凉，香甜浓郁',
          price: 38,
          image: '/images/demo/yifu2.png'
        }
      ]
    },
    {
      id: 3,
      name: '奇异果',
      products: [
        {
          id: 301,
          name: '【新西兰绿奇异果】果肉鲜嫩，营养丰富',
          desc: '果肉鲜嫩，维C丰富',
          price: 89,
          image: '/images/demo/yifu3.png'
        },
        {
          id: 302,
          name: '【新西兰金奇异果】果肉金黄，甜度适中',
          desc: '果肉金黄，甜度适中',
          price: 99,
          image: '/images/demo/yifu4.png'
        },
        {
          id: 303,
          name: '【红心奇异果】果肉红艳，香甜可口',
          desc: '果肉红艳，香甜可口',
          price: 109,
          image: '/images/demo/yifu.png'
        },
        {
          id: 304,
          name: '【迷你奇异果】小巧可爱，适合儿童',
          desc: '小巧可爱，营养丰富',
          price: 69,
          image: '/images/demo/yifu2.png'
        },
        {
          id: 305,
          name: '【有机奇异果】无农药，绿色种植',
          desc: '有机种植，天然健康',
          price: 119,
          image: '/images/demo/yifu3.png'
        }
      ]
    },
    {
      id: 4,
      name: '苹梨桃杏',
      products: [
        {
          id: 401,
          name: '【新疆库尔勒香梨】果形优美，汁水丰富',
          desc: '果形优美，汁水丰富',
          price: 79,
          image: '/images/demo/yifu4.png'
        },
        {
          id: 402,
          name: '【砀山酥梨】皮薄肉嫩，清甜多汁',
          desc: '皮薄肉嫩，清甜多汁',
          price: 59,
          image: '/images/demo/yifu.png'
        },
        {
          id: 403,
          name: '【水蜜桃】果肉细腻，香甜可口',
          desc: '果肉细腻，香甜可口',
          price: 89,
          image: '/images/demo/yifu2.png'
        },
        {
          id: 404,
          name: '【黄金油桃】果肉细嫩，香甜可口',
          desc: '果肉细嫩，香甜可口',
          price: 69,
          image: '/images/demo/yifu3.png'
        },
        {
          id: 405,
          name: '【金杏】果肉细腻，酸甜适中',
          desc: '果肉细腻，酸甜适中',
          price: 49,
          image: '/images/demo/yifu4.png'
        }
      ]
    },
    {
      id: 5,
      name: '柑橘橙柚',
      products: [
        {
          id: 501,
          name: '【赣南脐橙】果肉细嫩，汁水充足',
          desc: '果肉细嫩，汁水充足',
          price: 69,
          image: '/images/demo/yifu.png'
        },
        {
          id: 502,
          name: '【四川柑橘】皮薄多汁，清甜爽口',
          desc: '皮薄多汁，清甜爽口',
          price: 49,
          image: '/images/demo/yifu2.png'
        },
        {
          id: 503,
          name: '【福建蜜柚】果肉细腻，清甜可口',
          desc: '果肉细腻，清甜可口',
          price: 89,
          image: '/images/demo/yifu3.png'
        },
        {
          id: 504,
          name: '【泰国青柚】果肉鲜嫩，清爽可口',
          desc: '果肉鲜嫩，清爽可口',
          price: 99,
          image: '/images/demo/yifu4.png'
        },
        {
          id: 505,
          name: '【血橙】果肉红艳，营养丰富',
          desc: '果肉红艳，营养丰富',
          price: 79,
          image: '/images/demo/yifu.png'
        }
      ]
    },
    {
      id: 6,
      name: '提子葡萄',
      products: [
        {
          id: 601,
          name: '【阳光玫瑰】日本品种，果粒饱满',
          desc: '果粒饱满，香甜可口',
          price: 198,
          image: '/images/demo/yifu2.png'
        },
        {
          id: 602,
          name: '【巨峰葡萄】果粒大，皮薄肉厚',
          desc: '果粒大，皮薄肉厚',
          price: 89,
          image: '/images/demo/yifu3.png'
        },
        {
          id: 603,
          name: '【红提】果肉爽脆，清甜可口',
          desc: '果肉爽脆，清甜可口',
          price: 69,
          image: '/images/demo/yifu4.png'
        },
        {
          id: 604,
          name: '【青提】果肉细嫩，清甜爽口',
          desc: '果肉细嫩，清甜爽口',
          price: 79,
          image: '/images/demo/yifu.png'
        },
        {
          id: 605,
          name: '【无籽提子】无籽更方便，香甜可口',
          desc: '无籽更方便，香甜可口',
          price: 99,
          image: '/images/demo/yifu2.png'
        }
      ]
    },
    {
      id: 7,
      name: '西瓜蜜瓜',
      products: [
        {
          id: 701,
          name: '【8424西瓜】果肉鲜红，清甜爽口',
          desc: '果肉鲜红，清甜爽口',
          price: 39,
          image: '/images/demo/yifu3.png'
        },
        {
          id: 702,
          name: '【麒麟西瓜】果肉细腻，清甜可口',
          desc: '果肉细腻，清甜可口',
          price: 49,
          image: '/images/demo/yifu4.png'
        },
        {
          id: 703,
          name: '【哈密瓜】果肉金黄，香甜可口',
          desc: '果肉金黄，香甜可口',
          price: 59,
          image: '/images/demo/yifu.png'
        },
        {
          id: 704,
          name: '【网纹瓜】果肉细嫩，清甜爽口',
          desc: '果肉细嫩，清甜爽口',
          price: 45,
          image: '/images/demo/yifu2.png'
        },
        {
          id: 705,
          name: '【羊角蜜】果肉鲜嫩，香甜可口',
          desc: '果肉鲜嫩，香甜可口',
          price: 55,
          image: '/images/demo/yifu3.png'
        }
      ]
    }],
    currentProducts: []
  },

  preventScroll() {
    return false;
  },

  onLoad() {
    // 初始化显示第一个分类的商品
    this.setData({
      currentProducts: this.data.categories[0].products,
      isLastCategory: false
    });
  },

  onTouchStart(e) {
    this.setData({
      touchStartY: e.touches[0].clientY
    });
  },

  onTouchMove(e) {
    const touchMoveY = e.touches[0].clientY;
    const touchDistance = this.data.touchStartY - touchMoveY;

    // 如果向上滑动超过50px，显示提示
    if (touchDistance > 50 && !this.data.isLastCategory) {
      this.setData({
        showReleaseTips: true
      });
    } else {
      this.setData({
        showReleaseTips: false
      });
    }
  },

  onTouchEnd(e) {
    const touchEndY = e.changedTouches[0].clientY;
    const touchDistance = this.data.touchStartY - touchEndY;

    // 如果向上滑动超过50px并且显示了提示，则切换到下一分类
    if (touchDistance > 50 && this.data.showReleaseTips) {
      const nextIndex = this.data.currentCategory + 1;
      if (nextIndex < this.data.categories.length) {
        this.switchCategory(nextIndex);
      }
    }

    // 重置状态
    this.setData({
      showReleaseTips: false,
      touchStartY: 0
    });
  },

  onScrollToLower() {
    if (this.data.isScrolling || this.data.isLastCategory) return;

    const nextIndex = this.data.currentCategory + 1;
    if (nextIndex < this.data.categories.length) {
      wx.showToast({
        title: '切换到下一分类',
        icon: 'none',
        duration: 1000
      });
      this.switchCategory(nextIndex);
    }
  },

  onCategoryTap(e) {
    const index = e.currentTarget.dataset.index;
    this.switchCategory(index, true);
  },

  switchCategory(index, resetScroll = false) {
    if (index >= 0 && index < this.data.categories.length && !this.data.isScrolling) {
      this.setData({
        isScrolling: true,
        currentCategory: index,
        currentProducts: this.data.categories[index].products,
        isLastCategory: index === this.data.categories.length - 1,
        showReleaseTips: false
      });

      // 切换分类时，滚动商品列表到顶部
      if (resetScroll) {
        wx.pageScrollTo({
          scrollTop: 0,
          duration: 300
        });
      }

      // 左侧分类列表自动滚动
      this.scrollCategoryIntoView(index);

      // 防抖：500ms内不允许再次切换分类
      setTimeout(() => {
        this.setData({
          isScrolling: false
        });
      }, 500);
    }
  },

  scrollCategoryIntoView(index) {
    const query = wx.createSelectorQuery();
    query.select('.category-nav').boundingClientRect();
    query.select(`.nav-item:nth-child(${index + 1})`).boundingClientRect();
    
    query.exec((res) => {
      if (res[0] && res[1]) {
        const navHeight = res[0].height;
        const itemTop = res[1].top - res[0].top;
        const itemHeight = res[1].height;
        
        // 计算需要滚动的位置，使选中项居中
        const scrollTop = itemTop - (navHeight - itemHeight) / 2;
        
        wx.createSelectorQuery()
          .select('.category-nav')
          .node()
          .exec((res) => {
            const nav = res[0];
            if (nav && nav.scrollTo) {
              nav.scrollTo({
                top: scrollTop,
                behavior: 'smooth'
              });
            }
          });
      }
    });
  },

  onProductTap(e) {
    const id = e.currentTarget.dataset.id;
    wx.navigateTo({
      url: `/pages/product/detail/detail?id=${id}`
    });
  },

  onAddCart(e) {
    const id = e.currentTarget.dataset.id;
    // 添加到购物车的逻辑
    wx.showToast({
      title: '已加入购物车',
      icon: 'success'
    });
  },

  onShow() {
    // 检查是否有来自首页的分类选择
    const app = getApp();
    if (app.globalData && app.globalData.selectedCategory) {
      // 根据首页传来的分类ID找到对应的索引
      const selectedId = app.globalData.selectedCategory.id;
      let targetIndex = -1;
      
      // 查找匹配的分类索引
      for (let i = 0; i < this.data.categories.length; i++) {
        if (this.data.categories[i].id === selectedId) {
          targetIndex = i;
          break;
        }
      }
      
      // 如果找到匹配的分类，则切换到该分类
      if (targetIndex !== -1) {
        this.switchCategory(targetIndex, true);
      }
      
      // 清除全局变量，避免下次进入页面时重复处理
      app.globalData.selectedCategory = null;
    }
  }
}); 