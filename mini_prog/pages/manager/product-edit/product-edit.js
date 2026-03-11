// pages/manager/product-edit/product-edit.js
const app = getApp();
const data = require('../../../utils/data.js');

Page({
    data: {
        darkMode: false,
        name: '',
        price: '',
        originalPrice: '',
        volume: '',
        imageUrl: '',
        categories: [
            { id: 'tongzhuang', label: '桶装水' },
            { id: 'zhizhuang', label: '支装水' },
            { id: 'yinshuiji', label: '饮水机' }
        ],
        catIndex: 0
    },

    onLoad() {
        this.setData({ darkMode: app.getDarkMode() });
    },

    onInput(e) {
        const field = e.currentTarget.dataset.field;
        this.setData({ [field]: e.detail.value });
    },

    onCategoryChange(e) {
        this.setData({ catIndex: e.detail.value });
    },

    chooseImage() {
        wx.chooseMedia({
            count: 1,
            mediaType: ['image'],
            sourceType: ['album', 'camera'],
            success: (res) => {
                this.setData({ imageUrl: res.tempFiles[0].tempFilePath });
            }
        });
    },

    saveProduct() {
        const { name, price, originalPrice, volume, imageUrl, categories, catIndex } = this.data;

        if (!name || !price || !volume || !imageUrl) {
            wx.showToast({ title: '请完善商品必填信息', icon: 'none' });
            return;
        }

        wx.showLoading({ title: '保存中...' });

        setTimeout(() => {
            wx.hideLoading();

            // Build the new product object
            const newProduct = {
                id: 'p' + Date.now().toString(), // Mock unique ID
                name,
                price: parseFloat(price),
                originalPrice: originalPrice ? parseFloat(originalPrice) : null,
                volume,
                category: categories[catIndex].id,
                imageUrl,
                sales: 0,
                onSale: true, // Automatically list when created
                desc: '新品上市，欢迎选购。'
            };

            // Grab existing products from storage
            let allProds = wx.getStorageSync('manager_products') || [];
            if (allProds.length === 0) {
                // If storage is totally empty, initialize from raw data first 
                allProds = data.products.map(p => ({ ...p, onSale: true }));
            }

            // Unshift to put it at the top of the list
            allProds.unshift(newProduct);
            wx.setStorageSync('manager_products', allProds);

            wx.showToast({ title: '添加成功', icon: 'success' });

            setTimeout(() => {
                wx.navigateBack();
            }, 1000);

        }, 800);
    }
});
