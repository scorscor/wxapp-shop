// 导入API服务
const { orderService } = require('../../api/index');

Page({
  data: {
    id: null,
    orderDetail: null,
    loading: true,
    statusTextMap: {
      0: '待付款',
      1: '待发货',
      2: '待收货',
      3: '已完成',
      4: '已取消',
      5: '已退款'
    }
  },

  onLoad(options) {
    const id = options.id;
    if (!id) {
      wx.showToast({
        title: '订单ID不能为空',
        icon: 'none'
      });
      setTimeout(() => {
        wx.navigateBack();
      }, 1500);
      return;
    }

    this.setData({ id });
    this.loadOrderDetail();
  },

  loadOrderDetail() {
    const id = this.data.id;
    
    wx.showLoading({ title: '加载中...' });
    
    orderService.getOrderDetail(id)
      .then(result => {
        wx.hideLoading();
        
        console.log('订单详情数据:', result);
        
        const orderDetail = result.data || {};
        
        // 添加状态文本
        orderDetail.statusText = this.data.statusTextMap[orderDetail.status] || '未知状态';
        
        this.setData({
          orderDetail,
          loading: false
        });
      })
      .catch(error => {
        wx.hideLoading();
        this.setData({ loading: false });
        
        wx.showToast({
          title: '加载订单详情失败',
          icon: 'none'
        });
        
        console.error('加载订单详情失败:', error);
      });
  },

  onNavBack() {
    wx.navigateBack();
  },

  copyOrderNo() {
    const orderNo = this.data.orderDetail.orderNo;
    if (!orderNo) return;
    
    wx.setClipboardData({
      data: orderNo,
      success: () => {
        wx.showToast({
          title: '订单号已复制',
          icon: 'success'
        });
      }
    });
  },

  contactService() {
    wx.showToast({
      title: '联系客服功能开发中',
      icon: 'none'
    });
  },

  payOrder() {
    const id = this.data.id;
    wx.showLoading({ title: '正在支付...' });
    
    orderService.payOrder(id)
      .then(() => {
        wx.hideLoading();
        
        wx.showToast({
          title: '支付成功',
          icon: 'success'
        });
        
        // 重新加载订单详情
        this.loadOrderDetail();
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

  cancelOrder() {
    const id = this.data.id;
    
    wx.showModal({
      title: '取消订单',
      content: '确定要取消该订单吗？',
      success: (res) => {
        if (res.confirm) {
          wx.showLoading({ title: '取消中...' });
          
          orderService.cancelOrder(id, '用户主动取消')
            .then(() => {
              wx.hideLoading();
              
              wx.showToast({
                title: '取消成功',
                icon: 'success'
              });
              
              // 重新加载订单详情
              this.loadOrderDetail();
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

  confirmReceive() {
    const id = this.data.id;
    
    wx.showModal({
      title: '确认收货',
      content: '确定已收到商品吗？',
      success: (res) => {
        if (res.confirm) {
          wx.showLoading({ title: '处理中...' });
          
          orderService.confirmReceive(id)
            .then(() => {
              wx.hideLoading();
              
              wx.showToast({
                title: '确认收货成功',
                icon: 'success'
              });
              
              // 重新加载订单详情
              this.loadOrderDetail();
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

  deleteOrder() {
    const id = this.data.id;
    
    wx.showModal({
      title: '删除订单',
      content: '确定要删除该订单吗？删除后将无法恢复',
      success: (res) => {
        if (res.confirm) {
          wx.showLoading({ title: '删除中...' });
          
          orderService.deleteOrder(id)
            .then(() => {
              wx.hideLoading();
              
              wx.showToast({
                title: '删除成功',
                icon: 'success'
              });
              
              // 返回订单列表页
              setTimeout(() => {
                wx.navigateBack();
              }, 1500);
            })
            .catch(error => {
              wx.hideLoading();
              
              wx.showToast({
                title: '删除失败，请重试',
                icon: 'none'
              });
              
              console.error('删除订单失败:', error);
            });
        }
      }
    });
  },

  reorder() {
    wx.showToast({
      title: '已加入购物车',
      icon: 'success'
    });
  },

  reviewOrder() {
    const id = this.data.id;
    wx.navigateTo({
      url: `/pages/review/review?orderId=${id}`
    });
  },

  viewLogistics() {
    const orderDetail = this.data.orderDetail;
    if (!orderDetail || !orderDetail.deliveryNo) {
      wx.showToast({
        title: '暂无物流信息',
        icon: 'none'
      });
      return;
    }
    
    wx.navigateTo({
      url: `/pages/logistics/logistics?orderNo=${orderDetail.orderNo}&deliveryNo=${orderDetail.deliveryNo}&deliveryCompany=${orderDetail.deliveryCompany || ''}`
    });
  }
}); 