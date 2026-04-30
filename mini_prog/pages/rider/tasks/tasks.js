// pages/rider/tasks/tasks.js
const app = getApp();
const audio = require('../../../utils/audio.js');

Page({
    data: {
        darkMode: false,
        tasks: [],
        poolCount: 0,
        deliveringCount: 0,
        completedCount: 0,
        currentTab: 'pool', // pool | delivering | completed
        showNewTaskAlert: false,
        newTaskOrderId: ''
    },

    onShow() {
        // 先用缓存值快速判断
        const cachedRole = app.globalData.role || wx.getStorageSync('userRole') || 'user';
        if (cachedRole !== 'rider') {
            wx.showModal({
                title: '无权限',
                content: '您不是授权配送员，无法访问此页面',
                showCancel: false,
                success: () => wx.navigateBack()
            });
            return;
        }

        this.setData({ darkMode: app.getDarkMode() });
        this.loadTasks();

        // 等待云端认证确认（防止缓存被篡改）
        app.onAuthReady((result) => {
            if (result.role !== 'rider') {
                wx.showModal({
                    title: '权限已变更',
                    content: '您的配送员权限已被取消',
                    showCancel: false,
                    success: () => wx.navigateBack()
                });
            }
        });
    },

    loadTasks() {
        wx.showLoading({ title: '加载中...' });
        wx.cloud.database().collection('orders')
            .where({
                status: wx.cloud.database().command.in(['pending_pool', 'delivering', 'completed'])
            })
            .orderBy('createTime', 'desc')
            .get()
            .then(res => {
                wx.hideLoading();
                const allOrders = res.data.map(o => ({ ...o, id: o._id }));
                
                const myOpenid = app.globalData.openid;
                const pool = allOrders.filter(o => o.status === 'pending_pool');
                // 仅显示分配给自己的订单
                const delivering = allOrders.filter(o => o.status === 'delivering' && o.riderInfo && o.riderInfo.riderOpenid === myOpenid);
                const completed = allOrders.filter(o => o.status === 'completed' && o.riderInfo && o.riderInfo.riderOpenid === myOpenid);

                let filteredTasks = [];
                if (this.data.currentTab === 'pool') filteredTasks = pool;
                else if (this.data.currentTab === 'delivering') filteredTasks = delivering;
                else filteredTasks = completed;

                this.setData({
                    tasks: filteredTasks,
                    poolCount: pool.length,
                    deliveringCount: delivering.length,
                    completedCount: completed.length
                });

                // Notification logic
                if (pool.length > 0) {
                    const newestTask = pool[0];
                    const lastSeenId = wx.getStorageSync('lastSeenPoolOrderId');
                    if (newestTask.id !== lastSeenId) {
                        audio.playNotification('new_task');
                        this.setData({
                            showNewTaskAlert: true,
                            newTaskOrderId: newestTask.id
                        });
                        wx.setStorageSync('lastSeenPoolOrderId', newestTask.id);
                    }
                }
            })
            .catch(err => {
                wx.hideLoading();
                console.error('获取任务失败', err);
            });
    },

    switchTab(e) {
        const tab = e.currentTarget.dataset.tab;
        this.setData({ currentTab: tab }, () => {
            this.loadTasks();
        });
    },

    closeAlert() {
        this.setData({ showNewTaskAlert: false });
    },

    goDetail(e) {
        const id = e.currentTarget.dataset.id;
        wx.navigateTo({ url: `/pages/order-detail/order-detail?id=${id}` });
    },

    openMap(e) {
        const addr = e.currentTarget.dataset.addr;
        wx.showModal({
            title: '打开地图',
            content: `即将导航至：${addr.address}`,
            showCancel: false,
            success: () => {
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
    
    grabOrder(e) {
        const id = e.currentTarget.dataset.id;
        
        // 使用云端认证的真实骑手信息
        const staffInfo = app.globalData.staffInfo || wx.getStorageSync('staffInfo');
        if (!staffInfo) {
            wx.showToast({ title: '身份未认证，请重启小程序', icon: 'none' });
            return;
        }

        wx.showLoading({ title: '抢单中...' });
        wx.cloud.callFunction({
            name: 'updateOrderStatus',
            data: {
                orderId: id,
                updateData: {
                    status: 'delivering',
                    statusText: '配送中',
                    riderInfo: {
                        riderName: staffInfo.name,
                        riderPhone: staffInfo.phone,
                        riderOpenid: app.globalData.openid
                    }
                }
            }
        }).then(res => {
            wx.hideLoading();
            if (res.result && res.result.success) {
                wx.showToast({ title: '抢单成功', icon: 'success' });
                this.setData({ currentTab: 'delivering' });
                this.loadTasks();
            } else {
                const errMsg = (res.result && res.result.error) || '已被抢走';
                wx.showToast({ title: errMsg, icon: 'none' });
                this.loadTasks();
            }
        }).catch(err => {
            wx.hideLoading();
            console.error('云函数调用失败', err);
            wx.showToast({ title: '云函数异常', icon: 'none' });
            this.loadTasks();
        });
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
                        success: () => { this.finishOrder(id); }
                    });
                } else {
                    this.finishOrder(id);
                }
            }
        });
    },

    finishOrder(id) {
        wx.showLoading({ title: '提交中' });
        wx.cloud.callFunction({
            name: 'updateOrderStatus',
            data: {
                orderId: id,
                updateData: {
                    status: 'completed',
                    statusText: '已完成'
                }
            }
        }).then(res => {
            wx.hideLoading();
            if (res.result && res.result.success) {
                wx.showToast({ title: '已妥投', icon: 'success' });
                this.loadTasks();
            } else {
                wx.showToast({ title: '更新失败', icon: 'none' });
            }
        }).catch(err => {
            wx.hideLoading();
            wx.showToast({ title: '提交失败', icon: 'none' });
        });
    },

    stopBubble() {}
});
