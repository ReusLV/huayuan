// pages/manager/dashboard/dashboard.js
const app = getApp();
const data = require('../../../utils/data.js'); // Assuming you might still need this occasionally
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
        // 先用缓存值快速判断
        const cachedRole = app.globalData.role || wx.getStorageSync('userRole') || 'user';
        if (cachedRole !== 'manager') {
            wx.showModal({
                title: '无权限',
                content: '您不是门店管理员，无法访问此页面',
                showCancel: false,
                success: () => wx.navigateBack()
            });
            return;
        }

        this.setData({ darkMode: app.getDarkMode() });
        this.loadDashboardData();

        // 等待云端认证确认（防止缓存被篡改）
        app.onAuthReady((result) => {
            if (result.role !== 'manager') {
                wx.showModal({
                    title: '权限已变更',
                    content: '您的管理员权限已被取消',
                    showCancel: false,
                    success: () => wx.navigateBack()
                });
            }
        });
    },

    loadDashboardData() {
        wx.showLoading({ title: '刷新数据...' });
        const now = new Date();
        const dateStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;

        wx.cloud.database().collection('orders')
            .orderBy('createTime', 'desc')
            .limit(100) 
            .get()
            .then(res => {
                wx.hideLoading();
                const orders = res.data.map(o => ({ ...o, id: o._id }));
                
                let todayCount = 0;
                let todayRevenue = 0;
                let pendingCount = 0;
                const pendingOrders = [];

                orders.forEach(o => {
                    const ct = o.createTime || '';
                    let isToday = false;
                    
                    // 通用匹配 "2026-04-18", "2026/4/18", "2026年4月18日" 等格式，无视前后空格或特殊字符
                    const match = ct.match(/(\d{4})[^\d]+(\d{1,2})[^\d]+(\d{1,2})/);
                    
                    if (match) {
                        const orderY = parseInt(match[1], 10);
                        const orderM = parseInt(match[2], 10);
                        const orderD = parseInt(match[3], 10);
                        if (orderY === now.getFullYear() && orderM === now.getMonth() + 1 && orderD === now.getDate()) {
                            isToday = true;
                        }
                    } else if (ct.includes(dateStr)) {
                        isToday = true; // 最后的兜底
                    }

                    if (isToday) {
                        todayCount++;
                        // 包含 pending 等所有未被取消的单均计算入预期营业额
                        if (o.status !== 'cancelled') {
                            todayRevenue += parseFloat(o.totalPrice || 0);
                        }
                    }

                    if (o.status === 'pending') {
                        pendingCount++;
                        pendingOrders.push(o);
                    }
                });

                this.setData({
                    currentDate: dateStr,
                    todayOrders: todayCount,
                    todayRevenue: todayRevenue.toFixed(2),
                    pendingCount: pendingCount,
                    recentOrders: orders.slice(0, 3) 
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
            })
            .catch(err => {
                console.error('获取单据失败', err);
            });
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
        wx.navigateTo({ url: '/pages/manager/orders/orders' });
    }
});
