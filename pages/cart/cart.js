Page({
  data: {
    shop: {
      name: '7号仓库线上商城',
      delivery: {
        freeLimit: 79,
        text: '已满¥79，部分地区免邮费'
      }
    },
    cartItems: [
      {
        id: 1,
        image: '/images/demo/yifu.png',
        name: '夏季学院风女童套装大童洋气POLO衫百褶格子短裙两件套398057',
        specs: '灰色、140',
        price: 99,
        quantity: 1,
        checked: false,
        limit: '仅剩2件'
      },
      {
        id: 2,
        image: '/images/demo/yifu2.png',
        name: '女童夏装套裙新款韩版洋气时髦无袖马甲条纹拼接连衣裙童装两件套40',
        specs: '绿色、110',
        price: 59,
        quantity: 1,
        checked: true,
        limit: '仅剩2件'
      },
      {
        id: 3,
        image: '/images/demo/yifu3.png',
        name: '女童夏款套装夏季新款时髦洋气小童吊带背心花色短裤两件套460220',
        specs: '蓝色、110',
        price: 69,
        quantity: 1,
        checked: true,
        limit: '仅剩2件'
      }
    ],
    allSelected: false,
    totalPrice: 0,
    selectedCount: 0
  },

  onLoad() {
    this.calculateTotal();
  },

  // 选择/取消选择单个商品
  onItemCheck(e) {
    const { id } = e.currentTarget.dataset;
    const { cartItems } = this.data;
    const index = cartItems.findIndex(item => item.id === id);
    cartItems[index].checked = !cartItems[index].checked;
    
    this.setData({ cartItems });
    this.calculateTotal();
    this.checkAllSelected();
  },

  // 全选/取消全选
  onSelectAll() {
    const { cartItems, allSelected } = this.data;
    const newAllSelected = !allSelected;
    cartItems.forEach(item => item.checked = newAllSelected);
    
    this.setData({
      allSelected: newAllSelected,
      cartItems
    });
    this.calculateTotal();
  },

  // 增加商品数量
  onQuantityAdd(e) {
    const { id } = e.currentTarget.dataset;
    const { cartItems } = this.data;
    const index = cartItems.findIndex(item => item.id === id);
    cartItems[index].quantity += 1;
    
    this.setData({ cartItems });
    this.calculateTotal();
  },

  // 减少商品数量
  onQuantityMinus(e) {
    const { id } = e.currentTarget.dataset;
    const { cartItems } = this.data;
    const index = cartItems.findIndex(item => item.id === id);
    if (cartItems[index].quantity > 1) {
      cartItems[index].quantity -= 1;
      this.setData({ cartItems });
      this.calculateTotal();
    }
  },

  // 计算总价和选中数量
  calculateTotal() {
    const { cartItems } = this.data;
    let totalPrice = 0;
    let selectedCount = 0;

    cartItems.forEach(item => {
      if (item.checked) {
        totalPrice += item.price * item.quantity;
        selectedCount += 1;
      }
    });

    this.setData({
      totalPrice: totalPrice.toFixed(2),
      selectedCount
    });
  },

  // 检查是否全选
  checkAllSelected() {
    const allSelected = this.data.cartItems.every(item => item.checked);
    this.setData({ allSelected });
  },

  // 编辑购物车
  onEdit() {
    wx.showToast({
      title: '编辑功能开发中',
      icon: 'none'
    });
  },

  // 查看配送详情
  onDeliveryDetail() {
    wx.showToast({
      title: '配送说明开发中',
      icon: 'none'
    });
  },

  // 去结算
  onCheckout() {
    if (this.data.selectedCount === 0) {
      wx.showToast({
        title: '请选择商品',
        icon: 'none'
      });
      return;
    }
    wx.showToast({
      title: '结算功能开发中',
      icon: 'none'
    });
  }
}); 