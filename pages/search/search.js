Page({
  data: {
    history: [],
    hotList: ['羽绒服', '夹克', '卫衣', '运动鞋', '女装', '男装', '童装', '春季新品']
  },
  onLoad() {
    const history = wx.getStorageSync('searchHistory') || [];
    this.setData({ history });
  },
  onSearch(e) {
    const keyword = e.detail.value.trim();
    if (!keyword) return;
    this.addHistory(keyword);
    wx.showToast({ title: `搜索：${keyword}`, icon: 'none' });
    // 这里可跳转到商品列表页并传递keyword
  },
  onCancel() {
    wx.navigateBack();
  },
  onHistoryTap(e) {
    const keyword = e.currentTarget.dataset.keyword;
    wx.showToast({ title: `搜索：${keyword}`, icon: 'none' });
    // 这里可跳转到商品列表页并传递keyword
  },
  onHotTap(e) {
    const keyword = e.currentTarget.dataset.keyword;
    this.addHistory(keyword);
    wx.showToast({ title: `搜索：${keyword}`, icon: 'none' });
    // 这里可跳转到商品列表页并传递keyword
  },
  addHistory(keyword) {
    let history = wx.getStorageSync('searchHistory') || [];
    history = history.filter(item => item !== keyword);
    history.unshift(keyword);
    if (history.length > 8) history = history.slice(0, 8);
    wx.setStorageSync('searchHistory', history);
    this.setData({ history });
  },
  onClearHistory() {
    wx.removeStorageSync('searchHistory');
    this.setData({ history: [] });
  }
}) 