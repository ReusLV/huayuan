// pages/manager/orders/orders.js
const app = getApp();
const data = require('../../../utils/data.js');

Page({
    data: {
        darkMode: false,
        currentTab: 'all', // all | pending | delivering
        allOrders: [],
        filteredOrders: []
    },

    onShow() {
        if (app.globalData.role !== 'manager') {
            wx.showModal({
                title: '无权限',
                content: '您不是门店管理员',
                showCancel: false,
                success: () => wx.navigateBack()
            });
            return;
        }

        this.setData({ darkMode: app.getDarkMode() });
        this.loadOrders();
    },

    loadOrders() {
        // Need newest orders first
        const orders = data.getOrders().slice().reverse();
        // For admin, we don't filter out cancelled entirely but let's hide them from default view for simplicity unless they want to see all

        this.setData({ allOrders: orders }, this.filterOrders);
    },

    filterOrders() {
        const { currentTab, allOrders } = this.data;
        let filtered = [];

        if (currentTab === 'all') {
            filtered = allOrders;
        } else if (currentTab === 'pending') {
            filtered = allOrders.filter(o => o.status === 'pending');
        } else if (currentTab === 'delivering') {
            filtered = allOrders.filter(o => o.status === 'delivering');
        }

        this.setData({ filteredOrders: filtered });
    },

    switchTab(e) {
        const tab = e.currentTarget.dataset.tab;
        this.setData({ currentTab: tab }, this.filterOrders);
    },

    callCustomer(e) {
        const phone = e.currentTarget.dataset.phone;
        if (phone) {
            wx.makePhoneCall({ phoneNumber: phone });
        } else {
            wx.showToast({ title: '无联系电话', icon: 'none' });
        }
    },

    dispatchOrder(e) {
        const id = e.currentTarget.dataset.id;
        wx.showActionSheet({
            itemList: ['直接派单给常用骑手', '广播到抢单大厅'],
            success: (res) => {
                const method = res.tapIndex === 0 ? '指定配送' : '大厅抢单';
                wx.showModal({
                    title: '配单确认',
                    content: `是否确认使用 [${method}] 处理订单 ${id}？`,
                    success: (modalRes) => {
                        if (modalRes.confirm) {
                            this.changeOrderStatus(id, 'delivering');
                            wx.showToast({ title: '已派单', icon: 'success' });
                        }
                    }
                });
            }
        });
    },

    viewRiderInfo() {
        wx.showModal({
            title: '骑手信息',
            content: '骑手：王师傅\n电话：13900001111\n状态：正在赶往目的地',
            confirmText: '呼叫骑手',
            cancelText: '关闭',
            success: (res) => {
                if (res.confirm) {
                    wx.makePhoneCall({ phoneNumber: '13900001111' });
                }
            }
        });
    },

    changeOrderStatus(orderId, newStatus) {
        // Find and update the order in memory, then save
        const orders = wx.getStorageSync('orders') || [];
        const orderIndex = orders.findIndex(o => o.id === orderId);

        if (orderIndex !== -1) {
            orders[orderIndex].status = newStatus;

            // Map text
            const statusMap = {
                'pending': '等待处理',
                'delivering': '配送中',
                'completed': '已完成',
                'cancelled': '已取消'
            };
            orders[orderIndex].statusText = statusMap[newStatus];

            wx.setStorageSync('orders', orders);
            this.loadOrders(); // Reload the list
        }
    }
});
