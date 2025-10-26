// pages/product/detail/detail.js
Page({
  data: {
    product: {
      id: 1,
      name: '薄荷奶绿',
      price: 7,
      image: '/images/demo/yifu4.png',
      // 温度规格
      tempSpecs: {
        title: '温度',
        options: [
          { id: 1, name: '正常冰' },
          { id: 2, name: '少冰' },
          { id: 3, name: '温热' }
        ],
        selected: 0
      },
      // 糖度规格
      sugarSpecs: {
        title: '糖度',
        options: [
          { id: 1, name: '正常糖' },
          { id: 2, name: '七分糖' },
          { id: 3, name: '五分糖' },
          { id: 4, name: '三分糖' },
          { id: 5, name: '不额外加糖' }
        ],
        selected: 0
      },
      // 加料选项
      toppings: [
        { id: 1, name: '芋圆', price: 2, selected: false },
        { id: 2, name: '珍珠', price: 1, selected: false },
        { id: 3, name: '脆波波', price: 1, selected: false },
        { id: 4, name: '椰果', price: 1, selected: false }
      ],
      // 商品详情
      details: {
        description: '一口薄荷，坠入冰河',
        notice: '注：产品含有薄荷成分，孕妇及特殊体质人群请谨慎食用。',
        ingredients: '主料：薄荷果露、浓缩奶绿',
        volume: '【杯型容量：大杯 660mL】',
        volumeNote: '【杯型容量】即杯容积，非实际含量，为避免过满无法封杯或溢漏，可能存在不完全充满情况，克重为预估出餐参考数据，实际容量请以门店出餐为准。',
        disclaimer: '注：杯型容量数据基于相关国家标准存在合理偏差。'
      }
    },
    // 购买数量
    count: 1
  },

  onLoad(options) {
    // 这里可以根据传入的id获取商品详情
    console.log('商品ID:', options.id);
    this.updateSpecSummary();
  },

  onTempSelect(e) {
    const index = e.currentTarget.dataset.index;
    this.setData({
      'product.tempSpecs.selected': index
    });
    this.updateSpecSummary();
  },

  onSugarSelect(e) {
    const index = e.currentTarget.dataset.index;
    this.setData({
      'product.sugarSpecs.selected': index
    });
    this.updateSpecSummary();
  },

  onToppingSelect(e) {
    const index = e.currentTarget.dataset.index;
    const selected = this.data.product.toppings[index].selected;
    this.setData({
      [`product.toppings[${index}].selected`]: !selected,
      [`product.toppings[${index}].count`]: 1
    });
    this.updateSpecSummary();
  },

  onToppingMinus(e) {
    const index = e.currentTarget.dataset.index;
    const count = this.data.product.toppings[index].count || 1;
    if (count <= 1) {
      this.setData({
        [`product.toppings[${index}].selected`]: false,
        [`product.toppings[${index}].count`]: 0
      });
    } else {
      this.setData({
        [`product.toppings[${index}].count`]: count - 1
      });
    }
    this.updateSpecSummary();
  },

  onToppingPlus(e) {
    const index = e.currentTarget.dataset.index;
    const count = this.data.product.toppings[index].count || 1;
    this.setData({
      [`product.toppings[${index}].count`]: count + 1
    });
    this.updateSpecSummary();
  },

  updateSpecSummary() {
    const { tempSpecs, sugarSpecs, toppings } = this.data.product;
    const temp = tempSpecs.options[tempSpecs.selected].name;
    const sugar = sugarSpecs.options[sugarSpecs.selected].name;
    const selectedToppings = toppings
      .filter(item => item.selected)
      .map(item => `${item.name}${item.count > 1 ? 'x' + item.count : ''}`);
    
    let summary = `${temp}/${sugar}`;
    if (selectedToppings.length > 0) {
      summary += `/${selectedToppings.join('、')}`;
    }

    this.setData({
      specSummary: summary
    });
  },

  onMinus() {
    if (this.data.count > 1) {
      this.setData({
        count: this.data.count - 1
      });
    }
  },

  onPlus() {
    this.setData({
      count: this.data.count + 1
    });
  },

  onAddCart() {
    wx.showToast({
      title: '已加入购物车',
      icon: 'success'
    });
  },

  onBuy() {
    wx.showToast({
      title: '购买功能开发中',
      icon: 'none'
    });
  },

  onFav() {
    wx.showToast({
      title: '已收藏',
      icon: 'success'
    });
  },

  onBack() {
    wx.navigateBack();
  },

  onAddExtra() {
    wx.showToast({ title: '加料功能待实现', icon: 'none' });
  },

  onShareAppMessage() {
    return {
      title: this.data.product.name,
      path: '/pages/product/detail/detail?id=' + this.data.product.id
    }
  }
})