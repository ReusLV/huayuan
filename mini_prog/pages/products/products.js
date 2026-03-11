// pages/products/products.js
const data = require('../../utils/data');
const app = getApp();

Page({
    data: {
        activeTab: 'all',
        filteredProducts: [],
        darkMode: false
    },

    onLoad() {
        this.refreshProducts();
    },

    onShow() {
        this.setData({ darkMode: app.getDarkMode() });
        this.refreshProducts();
        this.updateBadge();
    },

    refreshProducts() {
        const cart = data.getCart();
        const tab = this.data.activeTab;

        let managerProducts = wx.getStorageSync('manager_products');
        let availableProducts = data.products;

        if (managerProducts && managerProducts.length > 0) {
            availableProducts = managerProducts.filter(p => p.onSale);
        }

        const all = availableProducts.map(p => {
            const cartItem = cart.find(c => c.id === p.id);
            return { ...p, cartQty: cartItem ? cartItem.quantity : 0 };
        });
        const filtered = tab === 'all' ? all : all.filter(p => p.category === tab);
        this.setData({ filteredProducts: filtered });
    },

    updateBadge() {
        const count = data.getCartCount();
        if (count > 0) {
            wx.setTabBarBadge({ index: 2, text: String(count) });
        } else {
            wx.removeTabBarBadge({ index: 2 });
        }
    },

    switchTab(e) {
        const tab = e.currentTarget.dataset.tab;
        this.setData({ activeTab: tab });
        this.refreshProducts();
    },

    goDetail(e) {
        const id = e.currentTarget.dataset.id;
        wx.navigateTo({ url: `/pages/product-detail/product-detail?id=${id}` });
    },

    addToCart(e) {
        const id = e.currentTarget.dataset.id;
        data.addToCart(id);
        wx.showToast({ title: '已加入购物车', icon: 'success', duration: 800 });
        this.refreshProducts();
        this.updateBadge();
    },

    increase(e) {
        const id = e.currentTarget.dataset.id;
        data.addToCart(id, 1);
        this.refreshProducts();
        this.updateBadge();
    },

    decrease(e) {
        const id = e.currentTarget.dataset.id;
        const cart = data.getCart();
        const item = cart.find(c => c.id === id);
        if (item && item.quantity > 1) {
            data.updateQuantity(id, item.quantity - 1);
        } else {
            data.removeFromCart(id);
        }
        this.refreshProducts();
        this.updateBadge();
    },

    toggleDark() {
        app.toggleDarkMode();
        this.setData({ darkMode: app.getDarkMode() });
    },

    stopBubble() { }
});
