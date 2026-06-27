// pages/manager/orders/orders.js
const app = getApp();
const data = require('../../../utils/data.js');

Page({
    data: {
        darkMode: false,
        currentTab: 'all', // all | pending | delivering
        allOrders: [],
        filteredOrders: [],
        searchQuery: '',
        searchDate: ''
    },

    onShow() {
        // 先用缓存值快速判断
        const cachedRole = app.globalData.role || wx.getStorageSync('userRole') || 'user';
        if (cachedRole !== 'manager') {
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

        // 等待云端认证确认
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

    loadOrders() {
        wx.showLoading({ title: '加载中...' });
        wx.cloud.database().collection('orders')
            .orderBy('createTime', 'desc')
            .limit(100)
            .get()
            .then(res => {
                wx.hideLoading();
                const orders = res.data.map(order => ({
                    ...order,
                    id: order._id
                }));
                this.setData({ allOrders: orders }, this.filterOrders);
            })
            .catch(err => {
                wx.hideLoading();
                console.error('【云开发】获取订单失败', err);
                wx.showToast({ title: '加载失败', icon: 'none' });
            });
    },

    filterOrders() {
        const { currentTab, allOrders, searchQuery, searchDate } = this.data;
        let filtered = [];

        if (currentTab === 'all') {
            filtered = allOrders;
        } else if (currentTab === 'pending') {
            filtered = allOrders.filter(o => o.status === 'pending');
            // 待处理订单默认按时间正序排列（最早的在最前，方便按序处理）
            filtered.sort((a, b) => (a.createTime > b.createTime ? 1 : -1));
        } else if (currentTab === 'delivering') {
            filtered = allOrders.filter(o => o.status === 'delivering' || o.status === 'pending_pool');
        }

        if (searchQuery) {
            const query = searchQuery.toLowerCase();
            filtered = filtered.filter(o => {
                const addrStr = (o.address && o.address.address) ? o.address.address.toLowerCase() : '';
                const phoneStr = (o.address && o.address.phone) ? o.address.phone : '';
                return addrStr.includes(query) || phoneStr.includes(query);
            });
        }

        if (searchDate) {
            const parts = searchDate.split('-'); 
            const y = parts[0];
            const m1 = parts[1];
            const m2 = parseInt(parts[1], 10).toString();
            const d1 = parts[2];
            const d2 = parseInt(parts[2], 10).toString();

            filtered = filtered.filter(o => {
                const ct = o.createTime || '';
                return ct.includes(`${y}-${m1}-${d1}`) || 
                       ct.includes(`${y}/${m1}/${d1}`) || 
                       ct.includes(`${y}/${m2}/${d2}`) ||
                       ct.includes(`${y}-${m2}-${d2}`) ||
                       ct.includes(`${y}年${m2}月${d2}日`) ||
                       ct.includes(`${y}年${m1}月${d1}日`);
            });
        }

        this.setData({ filteredOrders: filtered });
    },

    onSearchInput(e) {
        this.setData({ searchQuery: e.detail.value }, this.filterOrders);
    },

    onDateChange(e) {
        this.setData({ searchDate: e.detail.value }, this.filterOrders);
    },

    clearDate(e) {
        this.setData({ searchDate: '' }, this.filterOrders);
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
        const order = this.data.allOrders.find(o => o.id === id);
        const isPickup = order && (order.deliverySlot === '到店自提' || (order.remark && order.remark.startsWith('【自提】')));

        if (isPickup) {
            // 自提订单：店长直接处理，不进抢单大厅
            wx.showActionSheet({
                itemList: ['标记为已完成（客户已取货）', '取消此订单'],
                success: (res) => {
                    if (res.tapIndex === 0) {
                        wx.showModal({
                            title: '确认完成',
                            content: '确认客户已到店取货？',
                            success: (modalRes) => {
                                if (modalRes.confirm) {
                                    this.changeOrderStatus(id, 'completed');
                                    wx.showToast({ title: '已完成', icon: 'success' });
                                }
                            }
                        });
                    } else if (res.tapIndex === 1) {
                        wx.showModal({
                            title: '取消订单',
                            content: '确认取消此自提订单？',
                            success: (modalRes) => {
                                if (modalRes.confirm) {
                                    this.changeOrderStatus(id, 'cancelled');
                                    wx.showToast({ title: '已取消', icon: 'success' });
                                }
                            }
                        });
                    }
                }
            });
            return;
        }

        // 配送订单：派单或广播
        wx.showActionSheet({
            itemList: ['选择指定骑手派单', '广播到抢单大厅'],
            success: (res) => {
                if (res.tapIndex === 0) {
                    // 从云端获取可用骑手列表
                    wx.showLoading({ title: '加载骑手...' });
                    wx.cloud.database().collection('authorized_staff')
                        .where({ role: 'rider', active: true })
                        .get()
                        .then(riderRes => {
                            wx.hideLoading();
                            const riders = riderRes.data;
                            if (riders.length === 0) {
                                wx.showToast({ title: '没有可用骑手', icon: 'none' });
                                return;
                            }
                            const riderNames = riders.map(r => r.name);
                            wx.showActionSheet({
                                itemList: riderNames,
                                success: (riderChoice) => {
                                    const selected = riders[riderChoice.tapIndex];
                                    this.changeOrderStatus(id, 'delivering', {
                                        riderName: selected.name,
                                        riderPhone: selected.phone,
                                        riderOpenid: selected.openid
                                    });
                                    wx.showToast({ title: '已派发给' + selected.name, icon: 'success' });
                                }
                            });
                        })
                        .catch(err => {
                            wx.hideLoading();
                            console.error('获取骑手列表失败', err);
                            wx.showToast({ title: '加载失败', icon: 'none' });
                        });
                } else if (res.tapIndex === 1) {
                    wx.showModal({
                        title: '配单确认',
                        content: `是否确认将订单 ${id} 放入大厅供全部骑手抢单？`,
                        success: (modalRes) => {
                            if (modalRes.confirm) {
                                this.changeOrderStatus(id, 'pending_pool');
                                wx.showToast({ title: '已放入抢单大厅', icon: 'success' });
                            }
                        }
                    });
                }
            }
        });
    },

    viewRiderInfo(e) {
        const id = e.currentTarget.dataset.id;
        const order = this.data.allOrders.find(o => o.id === id);
        if (!order || !order.riderInfo) {
            wx.showToast({ title: '暂无骑手信息', icon: 'none' });
            return;
        }
        const riderInfo = order.riderInfo;
        
        wx.showModal({
            title: '骑手信息',
            content: `骑手：${riderInfo.riderName}\n电话：${riderInfo.riderPhone}\n状态：正在赶往目的地`,
            confirmText: '呼叫骑手',
            cancelText: '关闭',
            success: (res) => {
                if (res.confirm) {
                    wx.makePhoneCall({ phoneNumber: riderInfo.riderPhone });
                }
            }
        });
    },

    changeOrderStatus(orderId, newStatus, riderInfo = null) {
        const db = wx.cloud.database();
        const statusMap = {
            'pending': '等待处理',
            'pending_pool': '大厅待抢单',
            'delivering': '配送中',
            'completed': '已完成',
            'cancelled': '已取消'
        };
        
        wx.showLoading({ title: '更新中...' });
        let updateData = {
            status: newStatus,
            statusText: statusMap[newStatus]
        };
        if (riderInfo) {
            updateData.riderInfo = riderInfo;
        }

        wx.cloud.callFunction({
            name: 'updateOrderStatus',
            data: {
                orderId: orderId,
                updateData: updateData
            }
        }).then(res => {
            wx.hideLoading();
            if (res.result && res.result.success) {
                this.loadOrders();
            } else {
                wx.showToast({ title: '无更新权限', icon: 'none' });
                console.error(res.result);
            }
        }).catch(err => {
            wx.hideLoading();
            console.error('调用云函数失败', err);
            wx.showToast({ title: '网络错误或未配置', icon: 'none' });
        });
    }
});
