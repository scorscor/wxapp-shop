// 导入API服务
const { orderService, orderServiceVo } = require('../../api/index');

Page({
  data: {
    searchValue: '',
    currentTab: 'all',
    orderList: [],
    loading: false,
    pageNum: 1,
    pageSize: 10,
    hasMore: true,
    status: null,
    statusMap: {
      'all': null,
      'pending': orderService.OrderStatus.PENDING_PAYMENT,
      'shipping': orderService.OrderStatus.PAID,
      'receiving': orderService.OrderStatus.SHIPPED,
      'review': orderService.OrderStatus.COMPLETED
    },
    statusTextMap: {
      [orderService.OrderStatus.PENDING_PAYMENT]: '待付款',
      [orderService.OrderStatus.PAID]: '待发货',
      [orderService.OrderStatus.SHIPPED]: '待收货',
      [orderService.OrderStatus.COMPLETED]: '已完成',
      [orderService.OrderStatus.CANCELLED]: '已取消',
      [orderService.OrderStatus.REFUNDED]: '已退款'
    }
  },

  onLoad(options) {
    const type = options.type || 'all';
    this.setData({
      currentTab: type,
      status: this.data.statusMap[type]
    });
    this.loadOrders(true);
  },

  onPullDownRefresh() {
    this.setData({
      pageNum: 1,
      hasMore: true
    });
    this.loadOrders(true);
  },

  onReachBottom() {
    if (this.data.hasMore && !this.data.loading) {
      this.loadOrders(false);
    }
  },

  switchTab(e) {
    const type = e.currentTarget.dataset.type;
    this.setData({
      currentTab: type,
      status: this.data.statusMap[type],
      pageNum: 1,
      hasMore: true,
      orderList: []
    });
    this.loadOrders(true);
  },

  loadOrders(refresh) {
    if (this.data.loading) return;
    
    this.setData({ loading: true });

    if (refresh) {
      this.setData({
        orderList: [],
        pageNum: 1
      });
    }

    // 使用工厂方法创建请求对象
    const params = orderServiceVo.createOrderListRequest(
      this.data.pageNum,
      this.data.pageSize,
      this.data.status,
      this.data.searchValue || null
    );

    wx.showLoading({ title: '加载中...' });

    orderService.getOrderList(params)
      .then(result => {
        wx.hideLoading();
        wx.stopPullDownRefresh();
        
        console.log('订单列表数据:', result);
        
        // 解析返回数据
        const { list, total, pageNum, pageSize } = result.data || {};
        
        // 如果没有获取到数据
        if (!list || !Array.isArray(list)) {
          this.setData({
            loading: false,
            hasMore: false
          });
          return;
        }
        
        // 格式化订单状态文字
        const formattedList = list.map(order => {
          return {
            ...order,
            statusText: this.data.statusTextMap[order.status] || '未知状态'
          };
        });

        this.setData({
          loading: false,
          orderList: refresh ? formattedList : [...this.data.orderList, ...formattedList],
          pageNum: pageNum + 1,
          hasMore: pageNum * pageSize < total
        });
      })
      .catch(error => {
        wx.hideLoading();
        wx.stopPullDownRefresh();
        this.setData({ loading: false });
        
        wx.showToast({
          title: '加载订单失败，请重试',
          icon: 'none'
        });
        
        console.error('加载订单失败:', error);
      });
  },

  onSearchInput(e) {
    const value = e.detail.value;
    this.setData({
      searchValue: value
    });
  },

  onSearchConfirm() {
    this.setData({
      pageNum: 1,
      hasMore: true
    });
    this.loadOrders(true);
  },

  deleteOrder(e) {
    const orderId = e.currentTarget.dataset.id;
    wx.showModal({
      title: '提示',
      content: '确定要删除这个订单吗？',
      success: (res) => {
        if (res.confirm) {
          this.handleDeleteOrder(orderId);
        }
      }
    });
  },

  handleDeleteOrder(orderId) {
    wx.showLoading({ title: '删除中...' });
    
    orderService.deleteOrder(orderId)
      .then(() => {
        wx.hideLoading();
        
        wx.showToast({
          title: '删除成功',
          icon: 'success'
        });
        
        // 刷新订单列表
        this.loadOrders(true);
      })
      .catch(error => {
        wx.hideLoading();
        
        wx.showToast({
          title: '删除失败，请重试',
          icon: 'none'
        });
        
        console.error('删除订单失败:', error);
      });
  },

  reorder(e) {
    const orderId = e.currentTarget.dataset.id;
    wx.showToast({
      title: '已加入购物车',
      icon: 'success'
    });
  },

  payOrder(e) {
    const orderId = e.currentTarget.dataset.id;
    wx.showLoading({ title: '正在支付...' });
    
    orderService.payOrder(orderId)
      .then(() => {
        wx.hideLoading();
        
        wx.showToast({
          title: '支付成功',
          icon: 'success'
        });
        
        // 刷新订单列表
        this.loadOrders(true);
      })
      .catch(error => {
        wx.hideLoading();
        
        wx.showToast({
          title: '支付失败，请重试',
          icon: 'none'
        });
        
        console.error('支付订单失败:', error);
      });
  },

  cancelOrder(e) {
    const orderId = e.currentTarget.dataset.id;
    
    wx.showModal({
      title: '取消订单',
      content: '确定要取消该订单吗？',
      success: (res) => {
        if (res.confirm) {
          wx.showLoading({ title: '取消中...' });
          
          orderService.cancelOrder(orderId, '用户主动取消')
            .then(() => {
              wx.hideLoading();
              
              wx.showToast({
                title: '取消成功',
                icon: 'success'
              });
              
              // 刷新订单列表
              this.loadOrders(true);
            })
            .catch(error => {
              wx.hideLoading();
              
              wx.showToast({
                title: '取消失败，请重试',
                icon: 'none'
              });
              
              console.error('取消订单失败:', error);
            });
        }
      }
    });
  },

  confirmReceive(e) {
    const orderId = e.currentTarget.dataset.id;
    
    wx.showModal({
      title: '确认收货',
      content: '确定已收到商品吗？',
      success: (res) => {
        if (res.confirm) {
          wx.showLoading({ title: '处理中...' });
          
          orderService.confirmReceive(orderId)
            .then(() => {
              wx.hideLoading();
              
              wx.showToast({
                title: '确认收货成功',
                icon: 'success'
              });
              
              // 刷新订单列表
              this.loadOrders(true);
            })
            .catch(error => {
              wx.hideLoading();
              
              wx.showToast({
                title: '确认失败，请重试',
                icon: 'none'
              });
              
              console.error('确认收货失败:', error);
            });
        }
      }
    });
  },

  reviewOrder(e) {
    const orderId = e.currentTarget.dataset.id;
    wx.navigateTo({
      url: `/pages/review/review?orderId=${orderId}`
    });
  },

  onNavBack() {
    wx.navigateBack();
  },

  goToDetail(e) {
    const orderId = e.currentTarget.dataset.id;
    wx.navigateTo({
      url: `/pages/orderDetail/orderDetail?id=${orderId}`
    });
  },

  stopPropagation() {
    // 阻止事件冒泡
  }
}); 