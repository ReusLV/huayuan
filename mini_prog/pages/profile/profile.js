// pages/profile/profile.js
const data = require('../../utils/data');
const app = getApp();

Page({
    data: {
        qualityData: [],
        faqData: [],
        darkMode: false,
        userInfo: null,
        userPhone: null,
        role: 'user',
        staffInfo: null,
        authLoading: true  // 等待云端认证完成
    },

    onLoad() {
        const faqWithState = data.faqData.map(item => ({ ...item, open: false }));
        this.setData({
            qualityData: data.qualityData,
            faqData: faqWithState
        });
    },

    onShow() {
        // 先从 globalData / Storage 快速渲染
        const cachedRole = app.globalData.role || wx.getStorageSync('userRole') || 'user';
        const cachedStaffInfo = app.globalData.staffInfo || wx.getStorageSync('staffInfo') || null;

        this.setData({
            darkMode: app.getDarkMode(),
            userInfo: app.globalData.userInfo,
            userPhone: wx.getStorageSync('userPhone') || null,
            role: cachedRole,
            staffInfo: cachedStaffInfo,
            authLoading: !app.globalData.openid  // 如果 openid 还没拿到则还在加载
        });

        // 注册云端认证回调，认证完成后刷新角色
        app.onAuthReady((result) => {
            this.setData({
                role: result.role,
                staffInfo: result.staffInfo,
                authLoading: false
            });
        });

        const count = data.getCartCount();
        if (count > 0) {
            wx.setTabBarBadge({ index: 2, text: String(count) });
        } else {
            wx.removeTabBarBadge({ index: 2 });
        }
    },

    getUserProfile() {
        // Recommend using wx.getUserProfile to get user info
        wx.getUserProfile({
            desc: '用于完善会员资料', // Declare what you will use user info for
            success: (res) => {
                app.globalData.userInfo = res.userInfo;
                this.setData({
                    userInfo: res.userInfo
                });
                wx.showToast({ title: '登录成功', icon: 'success' });
            },
            fail: () => {
                wx.showToast({ title: '已取消登录', icon: 'none' });
            }
        });
    },

    getPhoneNumber(e) {
        if (e.detail.errMsg === "getPhoneNumber:ok") {
            // Usually, we would send e.detail.code or e.detail.encryptedData to backend here to decrypt
            // For this frontend-only demo, we'll mock the extraction
            wx.showLoading({ title: '绑定中...' });
            setTimeout(() => {
                wx.hideLoading();
                const mockPhone = '13800138000'; // Mock decoded phone number
                wx.setStorageSync('userPhone', mockPhone);
                this.setData({ userPhone: mockPhone });
                wx.showToast({ title: '绑定成功', icon: 'success' });
            }, 1000);
        } else {
            wx.showToast({ title: '手机号绑定失败', icon: 'none' });
        }
    },

    goTickets() {
        wx.navigateTo({ url: '/pages/tickets/tickets' });
    },

    goCalculator() {
        wx.navigateTo({ url: '/pages/calculator/calculator' });
    },

    goFeedback() {
        if (!this.data.userInfo) {
            wx.showToast({ title: '请先登录', icon: 'none' });
            return;
        }
        wx.navigateTo({ url: '/pages/feedback/feedback' });
    },
    
    goAddress() {
        if (!this.data.userInfo) {
            wx.showToast({ title: '请先登录', icon: 'none' });
            return;
        }
        wx.navigateTo({ url: '/pages/address/address' });
    },

    goWorkspace() {
        if (this.data.role === 'manager') {
            wx.navigateTo({ url: '/pages/manager/dashboard/dashboard' });
        } else if (this.data.role === 'rider') {
            wx.navigateTo({ url: '/pages/rider/tasks/tasks' });
        }
    },

    callService() {
        wx.makePhoneCall({ phoneNumber: '07508811111' });
    },

    openMap() {
        wx.openLocation({
            latitude: 22.7651,
            longitude: 112.9645,
            name: '华源水业',
            address: '鹤山市沙坪街道新升苑18号',
            scale: 15
        });
    },

    copyEmail() {
        wx.setClipboardData({
            data: '525250125@qq.com',
            success() {
                wx.showToast({ title: '邮箱已复制', icon: 'success' });
            }
        });
    },

    toggleFaq(e) {
        const index = e.currentTarget.dataset.index;
        const faqData = this.data.faqData.map((item, i) => ({
            ...item,
            open: i === index ? !item.open : false
        }));
        this.setData({ faqData });
    },

    toggleDark() {
        app.toggleDarkMode();
        this.setData({ darkMode: app.getDarkMode() });
    },

    // ========== 员工邀请码绑定 ========== //
    staffBind() {
        wx.showModal({
            title: '员工绑定',
            content: '请输入邀请码',
            editable: true,
            placeholderText: '输入店长或骑手邀请码',
            success: (res) => {
                if (!res.confirm || !res.content) return;
                const code = res.content.trim();

                // 第二步：输入姓名
                wx.showModal({
                    title: '填写信息',
                    content: '请输入您的姓名',
                    editable: true,
                    placeholderText: '如：王师傅',
                    success: (res2) => {
                        if (!res2.confirm || !res2.content) return;
                        const name = res2.content.trim();

                        // 第三步：输入手机号
                        wx.showModal({
                            title: '填写信息',
                            content: '请输入您的手机号',
                            editable: true,
                            placeholderText: '如：13800138000',
                            success: (res3) => {
                                if (!res3.confirm || !res3.content) return;
                                const phone = res3.content.trim();

                                // 调用云函数绑定
                                wx.showLoading({ title: '绑定中...' });
                                wx.cloud.callFunction({
                                    name: 'bindStaff',
                                    data: { code, name, phone },
                                    success: (cfRes) => {
                                        wx.hideLoading();
                                        const result = cfRes.result;
                                        if (result && result.success) {
                                            wx.showToast({ title: '绑定成功！身份：' + result.role, icon: 'success', duration: 2000 });
                                            // 重新登录刷新角色
                                            app.doLogin();
                                            setTimeout(() => {
                                                app.onAuthReady((authResult) => {
                                                    this.setData({
                                                        role: authResult.role,
                                                        staffInfo: authResult.staffInfo,
                                                        authLoading: false
                                                    });
                                                });
                                            }, 1500);
                                        } else {
                                            wx.showModal({
                                                title: '绑定失败',
                                                content: result ? result.error : '未知错误',
                                                showCancel: false
                                            });
                                        }
                                    },
                                    fail: (err) => {
                                        wx.hideLoading();
                                        wx.showToast({ title: '网络异常', icon: 'none' });
                                        console.error('bindStaff 调用失败', err);
                                    }
                                });
                            }
                        });
                    }
                });
            }
        });
    }
});
