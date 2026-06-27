// pages/manager/promotions/promotions.js
const app = getApp();

Page({
    data: {
        darkMode: false,
        coupons: [],
        newCoupon: {
            name: '',
            minAmount: '',
            discount: ''
        }
    },

    onShow() {
        if (app.globalData.role !== 'manager') {
            wx.navigateBack();
            return;
        }

        this.setData({ darkMode: app.getDarkMode() });
        this.loadCoupons();
    },

    loadCoupons() {
        // Load custom created coupons from storage
        let customCoupons = wx.getStorageSync('custom_coupons');

        if (!customCoupons) {
            // Default mock coupons if not initialized
            customCoupons = [
                { id: 'c1', name: '新用户立减10元', minAmount: 0, discount: 10 },
                { id: 'c2', name: '满50减5', minAmount: 50, discount: 5 }
            ];
            wx.setStorageSync('custom_coupons', customCoupons);
        }

        this.setData({ coupons: customCoupons });
    },

    onInput(e) {
        const field = e.currentTarget.dataset.field;
        this.setData({
            [`newCoupon.${field}`]: e.detail.value
        });
    },

    createCoupon() {
        const { name, minAmount, discount } = this.data.newCoupon;

        if (!name || discount === '') {
            wx.showToast({ title: '名称和立减金额必填', icon: 'none' });
            return;
        }

        const newId = 'c' + Date.now();
        const newC = {
            id: newId,
            name: name,
            minAmount: minAmount ? parseFloat(minAmount) : 0,
            discount: parseFloat(discount)
        };

        const updated = [newC, ...this.data.coupons];
        wx.setStorageSync('custom_coupons', updated);
        this.setData({
            coupons: updated,
            newCoupon: { name: '', minAmount: '', discount: '' } // Reset form
        });

        wx.showToast({ title: '发行成功', icon: 'success' });
    },

    removeCoupon(e) {
        const id = e.currentTarget.dataset.id;
        wx.showModal({
            title: '操作确认',
            content: '确定要下线该优惠券吗？用户将无法再使用。',
            success: (res) => {
                if (res.confirm) {
                    const updated = this.data.coupons.filter(c => c.id !== id);
                    wx.setStorageSync('custom_coupons', updated);
                    this.setData({ coupons: updated });
                    wx.showToast({ title: '已下线', icon: 'success' });
                }
            }
        });
    }
});
