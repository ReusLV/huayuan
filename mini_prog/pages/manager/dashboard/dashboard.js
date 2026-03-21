// pages/manager/dashboard/dashboard.js
const app = getApp();
const data = require('../../../utils/data.js');
const audio = require('../../../utils/audio.js');

Page({
    data: {
        darkMode: false,
        currentDate: '',
        todayOrders: 0,
        todayRevenue: 0,
        pendingCount: 0,
        recentOrders: [],
        showNewOrderAlert: false,
        newOrderId: ''
    },

    onShow() {
        if (app.globalData.role !== 'manager') {
            wx.showModal({
                title: '无权限',
                content: '您不是门店管理员，无法访问此页面',
                showCancel: false,
                success: () => wx.navigateBack()
            });
            return;
        }

        const now = new Date();
        const dateStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;

        // Get orders and calculate stats
        const orders = data.getOrders();
        // Since we are mocking, we just assume all orders are from "today" for the demo
        const pendingOrders = orders.filter(o => o.status === 'pending');

        let revenue = 0;
        orders.forEach(o => {
            if (o.status !== 'cancelled') {
                revenue += o.totalPrice;
            }
        });

        this.setData({
            darkMode: app.getDarkMode(),
            currentDate: dateStr,
            todayOrders: orders.length,
            todayRevenue: revenue.toFixed(2),
            pendingCount: pendingOrders.length,
            recentOrders: orders.slice(0, 3) // Top 3 most recent
        });

        // Check for new pending order
        if (pendingOrders.length > 0) {
            const newestPending = pendingOrders[0];
            const lastSeenId = wx.getStorageSync('lastSeenManagerOrderId');
            if (newestPending.id !== lastSeenId) {
                audio.playNotification('new_order');
                this.setData({
                    showNewOrderAlert: true,
                    newOrderId: newestPending.id
                });
                wx.setStorageSync('lastSeenManagerOrderId', newestPending.id);
            }
        }
    },

    closeAlert() {
        this.setData({ showNewOrderAlert: false });
    },

    goOrders() {
        wx.navigateTo({ url: '/pages/manager/orders/orders' });
    },

    goInventory() {
        wx.navigateTo({ url: '/pages/manager/inventory/inventory' });
    },

    goData() {
        wx.navigateTo({ url: '/pages/manager/data/data' });
    },

    goPromotions() {
        wx.navigateTo({ url: '/pages/manager/promotions/promotions' });
    },

    processOrder(e) {
        const id = e.currentTarget.dataset.id;
        wx.showActionSheet({
            itemList: ['接单并分派配送员', '取消订单'],
            success: (res) => {
                if (res.tapIndex === 0) {
                    wx.showToast({ title: '订单已接，等待配送', icon: 'success' });
                    // Usually we would update status to confirmed or delivering here
                }
            }
        });
    }
});
