// pages/orders/orders.js
const data = require('../../utils/data');
const app = getApp();

Page({
    data: {
        orders: [],
        darkMode: false
    },

    onShow() {
        this.setData({
            orders: data.getOrders(),
            darkMode: app.getDarkMode()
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
