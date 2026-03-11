// pages/rider/tasks/tasks.js
const app = getApp();
const data = require('../../../utils/data.js');

Page({
    data: {
        darkMode: false,
        tasks: [],
        deliveringCount: 0,
        completedCount: 0
    },

    onShow() {
        if (app.globalData.role !== 'rider') {
            wx.navigateBack();
            return;
        }

        this.setData({ darkMode: app.getDarkMode() });
        this.loadTasks();
    },

    loadTasks() {
        // Rider specifically looks for 'delivering' status
        const allOrders = data.getOrders();

        const delivering = allOrders.filter(o => o.status === 'delivering');
        // Let's assume completed ones today for the counter
        const completed = allOrders.filter(o => o.status === 'completed');

        this.setData({
            tasks: delivering,
            deliveringCount: delivering.length,
            completedCount: completed.length
        });
    },

    openMap(e) {
        const addr = e.currentTarget.dataset.addr;
        wx.showModal({
            title: '打开地图',
            content: `即将导航至：${addr.address}`,
            showCancel: false,
            success: () => {
                // In a real app we would use wx.openLocation with mapped lat/lon
                wx.showToast({ title: '导航开启', icon: 'success' });
            }
        });
    },

    callCustomer(e) {
        const phone = e.currentTarget.dataset.phone;
        if (phone) {
            wx.makePhoneCall({ phoneNumber: phone });
        }
    },

    completeTask(e) {
        const id = e.currentTarget.dataset.id;
        wx.showActionSheet({
            itemList: ['直接确认送达 (客户已签收)', '拍照留存后确认送达'],
            success: (res) => {
                if (res.tapIndex === 1) {
                    wx.chooseMedia({
                        count: 1,
                        mediaType: ['image'],
                        sourceType: ['camera'],
                        success: () => {
                            this.finishOrder(id);
                        }
                    });
                } else {
                    this.finishOrder(id);
                }
            }
        });
    },

    finishOrder(id) {
        wx.showLoading({ title: '提交中' });
        setTimeout(() => {
            wx.hideLoading();
            // Update order status in local storage
            const orders = wx.getStorageSync('orders') || [];
            const idx = orders.findIndex(o => o.id === id);
            if (idx !== -1) {
                orders[idx].status = 'completed';
                orders[idx].statusText = '已完成';
                wx.setStorageSync('orders', orders);
                wx.showToast({ title: '已妥投', icon: 'success' });
                this.loadTasks();
            }
        }, 800);
    }
});
