// pages/cart/cart.js
const data = require('../../utils/data');
const app = getApp();

Page({
    data: {
        cartItems: [],
        totalPrice: 0,
        darkMode: false
    },

    onShow() {
        this.setData({ darkMode: app.getDarkMode() });
        this.refreshCart();
    },

    refreshCart() {
        const cartItems = data.getCartDetail();
        const totalPrice = data.getCartTotal();
        this.setData({ cartItems, totalPrice: totalPrice.toFixed(2) });

        const count = data.getCartCount();
        if (count > 0) {
            wx.setTabBarBadge({ index: 2, text: String(count) });
        } else {
            wx.removeTabBarBadge({ index: 2 });
        }
    },

    increase(e) {
        const id = e.currentTarget.dataset.id;
        const item = this.data.cartItems.find(i => i.id === id);
        if (item) {
            data.updateQuantity(id, item.quantity + 1);
            this.refreshCart();
        }
    },

    decrease(e) {
        const id = e.currentTarget.dataset.id;
        const item = this.data.cartItems.find(i => i.id === id);
        if (item) {
            if (item.quantity <= 1) {
                this.removeItem(e);
            } else {
                data.updateQuantity(id, item.quantity - 1);
                this.refreshCart();
            }
        }
    },

    removeItem(e) {
        const id = e.currentTarget.dataset.id;
        wx.showModal({
            title: '提示',
            content: '确定要移除该商品吗？',
            success: (res) => {
                if (res.confirm) {
                    data.removeFromCart(id);
                    this.refreshCart();
                    wx.showToast({ title: '已移除', icon: 'success' });
                }
            }
        });
    },

    submitOrder() {
        if (this.data.cartItems.length === 0) {
            wx.showToast({ title: '购物车为空', icon: 'none' });
            return;
        }
        wx.navigateTo({ url: '/pages/order-confirm/order-confirm' });
    },

    goShopping() {
        wx.switchTab({ url: '/pages/products/products' });
    },

    goDetail(e) {
        const id = e.currentTarget.dataset.id;
        wx.navigateTo({ url: `/pages/product-detail/product-detail?id=${id}` });
    },

    toggleDark() {
        app.toggleDarkMode();
        this.setData({ darkMode: app.getDarkMode() });
    }
});
