// pages/manager/inventory/inventory.js
const app = getApp();
const data = require('../../../utils/data.js');

Page({
    data: {
        darkMode: false,
        products: []
    },

    onShow() {
        if (app.globalData.role !== 'manager') {
            wx.navigateBack();
            return;
        }

        this.setData({ darkMode: app.getDarkMode() });
        this.loadProducts();
    },

    loadProducts() {
        // Fetch products and add a mock 'onSale' property if it doesn't exist
        let allProds = wx.getStorageSync('manager_products') || [];

        if (allProds.length === 0) {
            // First time load, initialize from raw data
            allProds = data.products.map(p => ({
                ...p,
                onSale: true // Default all to on sale
            }));
            wx.setStorageSync('manager_products', allProds);
        }

        this.setData({ products: allProds });
    },

    toggleSale(e) {
        const id = e.currentTarget.dataset.id;
        const isOn = e.detail.value;

        const updated = this.data.products.map(p => {
            if (p.id === id) {
                return { ...p, onSale: isOn };
            }
            return p;
        });

        this.setData({ products: updated });
        wx.setStorageSync('manager_products', updated);

        wx.showToast({
            title: isOn ? '已上架' : '已下架',
            icon: 'success',
            duration: 1000
        });
    },

    goEditProduct(e) {
        const id = e.currentTarget.dataset.id;
        wx.navigateTo({ url: `/pages/manager/product-edit/product-edit?id=${id}` });
    },

    goAddProduct() {
        wx.navigateTo({ url: '/pages/manager/product-edit/product-edit' });
    }
});
