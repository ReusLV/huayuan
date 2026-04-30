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
        const id = options.id;
        wx.showLoading({ title: '加载中...' });
        wx.cloud.database().collection('orders').doc(id).get().then(res => {
            wx.hideLoading();
            const order = res.data;
            order.id = order._id; // map id
            const info = statusMap[order.status] || statusMap.pending;
            this.setData({
                order,
                statusIcon: info.icon,
                statusDesc: info.desc
            });
        }).catch(err => {
            wx.hideLoading();
            console.error('【云开发】获取订单详情失败', err);
            wx.showToast({ title: '订单不存在', icon: 'error' });
            setTimeout(() => { wx.navigateBack(); }, 1500);
        });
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
                    wx.showLoading({ title: '取消中...' });
                    wx.cloud.database().collection('orders').doc(this.data.order.id).update({
                        data: {
                            status: 'cancelled',
                            statusText: '已取消'
                        }
                    }).then(() => {
                        wx.hideLoading();
                        const order = this.data.order;
                        order.status = 'cancelled';
                        order.statusText = '已取消';
                        const info = statusMap.cancelled;
                        this.setData({ order, statusIcon: info.icon, statusDesc: info.desc });
                        wx.showToast({ title: '已取消', icon: 'success' });
                    }).catch(err => {
                        wx.hideLoading();
                        console.error('【云开发】取消订单失败', err);
                        wx.showToast({ title: '取消失败', icon: 'none' });
                    });
                }
            }
        });
    },

    reviewOrder() {
        wx.showActionSheet({
            itemList: ['非常满意 (5星)', '满意 (4星)', '一般 (3星)', '不满意 (1星)'],
            success: (res) => {
                wx.showLoading({ title: '提交中...' });
                wx.cloud.database().collection('orders').doc(this.data.order.id).update({
                    data: { reviewed: true }
                }).then(() => {
                    wx.hideLoading();
                    wx.showToast({ title: '评价成功，感谢反馈', icon: 'success' });
                    this.setData({ 'order.reviewed': true });
                }).catch(() => {
                    wx.hideLoading();
                    wx.showToast({ title: '评价失败', icon: 'none' });
                });
            }
        });
    }
});
