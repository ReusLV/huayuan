// pages/product-detail/product-detail.js
const data = require('../../utils/data');
const app = getApp();

Page({
    data: {
        product: null,
        darkMode: false
    },

    onLoad(options) {
        const id = parseInt(options.id);
        const product = data.getProductById(id);
        if (product) {
            this.setData({ product });
            wx.setNavigationBarTitle({ title: product.name });
        }
    },

    onShow() {
        this.setData({ darkMode: app.getDarkMode() });
    },

    addToCart() {
        data.addToCart(this.data.product.id);
        wx.showToast({ title: '已加入购物车', icon: 'success' });
    },

    buyNow() {
        data.addToCart(this.data.product.id);
        wx.navigateTo({ url: '/pages/order-confirm/order-confirm' });
    }
});
