// pages/manager/product-edit/product-edit.js
const app = getApp();
const data = require('../../../utils/data.js');

Page({
    data: {
        darkMode: false,
        editId: null,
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

    onLoad(options) {
        this.setData({ darkMode: app.getDarkMode() });
        if (options && options.id) {
            this.setData({ editId: options.id });
            this.loadProductForEdit(options.id);
            wx.setNavigationBarTitle({ title: '编辑商品' });
        } else {
            wx.setNavigationBarTitle({ title: '添加商品' });
        }
    },

    loadProductForEdit(id) {
        let allProds = wx.getStorageSync('manager_products') || [];
        if (allProds.length === 0) {
            allProds = data.products.map(p => ({ ...p, onSale: true }));
        }
        // 使用 == 以兼容字符串和数字类型的 id
        const product = allProds.find(p => p.id == id);
        if (product) {
            let catIndex = 0;
            if (product.category) {
                const idx = this.data.categories.findIndex(c => c.id === product.category);
                if (idx >= 0) catIndex = idx;
            }
            this.setData({
                name: product.name || '',
                price: product.price || '',
                originalPrice: product.originalPrice || '',
                volume: product.volume || '',
                imageUrl: product.imageUrl || '',
                catIndex: catIndex
            });
        }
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
        const { editId, name, price, originalPrice, volume, imageUrl, categories, catIndex } = this.data;

        if (!name || !price || !volume || !imageUrl) {
            wx.showToast({ title: '请完善商品必填信息', icon: 'none' });
            return;
        }

        wx.showLoading({ title: '保存中...' });

        setTimeout(() => {
            wx.hideLoading();

            let allProds = wx.getStorageSync('manager_products') || [];
            if (allProds.length === 0) {
                allProds = data.products.map(p => ({ ...p, onSale: true }));
            }

            if (editId) {
                // 编辑现有商品
                const idx = allProds.findIndex(p => p.id == editId);
                if (idx >= 0) {
                    allProds[idx] = {
                        ...allProds[idx],
                        name,
                        price: parseFloat(price),
                        originalPrice: originalPrice ? parseFloat(originalPrice) : null,
                        volume,
                        category: categories[catIndex].id,
                        imageUrl
                    };
                }
                wx.setStorageSync('manager_products', allProds);
                wx.showToast({ title: '修改成功', icon: 'success' });
            } else {
                // 新增商品
                const newProduct = {
                    id: 'p' + Date.now().toString(),
                    name,
                    price: parseFloat(price),
                    originalPrice: originalPrice ? parseFloat(originalPrice) : null,
                    volume,
                    category: categories[catIndex].id,
                    imageUrl,
                    sales: 0,
                    onSale: true,
                    desc: '新品上市，欢迎选购。'
                };
                allProds.unshift(newProduct);
                wx.setStorageSync('manager_products', allProds);
                wx.showToast({ title: '添加成功', icon: 'success' });
            }

            setTimeout(() => {
                wx.navigateBack();
            }, 1000);

        }, 800);
    }
});
