// pages/order-detail/order-detail.js
const data = require('../../utils/data');
const app = getApp();

const statusMap = {
    pending: { icon: '⏳', desc: '商家确认后将安排配送' },
    confirmed: { icon: '✅', desc: '标家已接单，正在备货' },
    delivering: { icon: '🚚', desc: '配送员正在送水途中' },
    completed: { icon: '🎉', desc: '订单已完成，感谢惠顾' },
    cancelled: { icon: '❌', desc: '订单已取消' }
};

Page({
    data: {
        order: null,
        statusIcon: '',
        statusDesc: '',
        darkMode: false
    },

    onLoad(options) {
        const id = parseInt(options.id);
        const order = data.getOrderById(id);
        if (order) {
            const info = statusMap[order.status] || statusMap.pending;
            this.setData({
                order,
                statusIcon: info.icon,
                statusDesc: info.desc
            });
        }
    },

    onShow() {
        this.setData({ darkMode: app.getDarkMode() });
    },

    callService() {
        wx.makePhoneCall({ phoneNumber: '07508811111' });
    },

    reorder() {
        const { order } = this.data;
        order.items.forEach(item => {
            data.addToCart(item.id, item.quantity);
        });
        wx.showToast({ title: '已加入购物车', icon: 'success' });
        setTimeout(() => {
            wx.switchTab({ url: '/pages/cart/cart' });
        }, 1000);
    },

    cancelOrder() {
        wx.showModal({
            title: '确认取消',
            content: '确定要取消这个订单吗？',
            success: (res) => {
                if (res.confirm) {
                    data.cancelOrder(this.data.order.id);
                    const order = data.getOrderById(this.data.order.id);
                    const info = statusMap.cancelled;
                    this.setData({ order, statusIcon: info.icon, statusDesc: info.desc });
                    wx.showToast({ title: '已取消', icon: 'success' });
                }
            }
        });
    },

    reviewOrder() {
        wx.showActionSheet({
            itemList: ['非常满意 (5星)', '满意 (4星)', '一般 (3星)', '不满意 (1星)'],
            success: (res) => {
                wx.showToast({ title: '评价成功，感谢反馈', icon: 'success' });
                // Mock update order local reviewed state
                this.setData({
                    'order.reviewed': true
                });

                // Usually we'd update global store as well:
                const allOrders = data.getOrders();
                const matched = allOrders.find(o => o.id === this.data.order.id);
                if (matched) {
                    matched.reviewed = true;
                    // Usually we'd call a saveOrders here, simulating the DB save
                    wx.setStorageSync('orders', allOrders);
                }
            }
        });
    }
});
