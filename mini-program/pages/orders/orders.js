// pages/orders/orders.js
const data = require('../../utils/data');
const app = getApp();

Page({
    data: {
        orders: [],
        darkMode: false
    },

    onShow() {
        this.setData({ darkMode: app.getDarkMode() });
        this.fetchOrders();
    },

    fetchOrders() {
        const role = app.globalData.role || 'user';
        let queryCondition = {};

        // 如果是普通客户，只看本机下过的单
        if (role === 'user') {
            const myOrders = wx.getStorageSync('myOrders') || [];
            if (myOrders.length === 0) {
                this.setData({ orders: [] });
                return;
            }
            queryCondition = {
                _id: wx.cloud.database().command.in(myOrders)
            };
        } else if (role === 'rider') {
            // 如果是配送员，只看分配给自己的单
            queryCondition = {
                'riderInfo.riderOpenid': app.globalData.openid
            };
        }
        // 店长（role === 'manager'）不需要加条件，能看到所有订单

        wx.showLoading({ title: '加载中...' });
        wx.cloud.database().collection('orders')
            .where(queryCondition)
            .orderBy('createTime', 'desc')
            .limit(100)
            .get()
            .then(res => {
                wx.hideLoading();
                const orders = res.data.map(order => ({
                    ...order,
                    id: order._id // map _id to id for wxml compatibility
                }));
                this.setData({ orders });
            })
            .catch(err => {
                wx.hideLoading();
                console.error('【云开发】获取订单失败', err);
                wx.showToast({ title: '加载失败', icon: 'none' });
            });
    },

    goDetail(e) {
        const id = e.currentTarget.dataset.id;
        wx.navigateTo({ url: '/pages/order-detail/order-detail?id=' + id });
    },

    goShopping() {
        wx.switchTab({ url: '/pages/products/products' });
    },

    toggleDark() {
        const darkMode = !this.data.darkMode;
        app.setDarkMode(darkMode);
        this.setData({ darkMode });
    }
});
