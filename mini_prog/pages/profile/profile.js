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
        role: 'user'
    },

    onLoad() {
        const faqWithState = data.faqData.map(item => ({ ...item, open: false }));
        this.setData({
            qualityData: data.qualityData,
            faqData: faqWithState
        });
    },

    onShow() {
        this.setData({
            darkMode: app.getDarkMode(),
            userInfo: app.globalData.userInfo,
            userPhone: wx.getStorageSync('userPhone') || null,
            role: wx.getStorageSync('userRole') || 'user'
        });

        // Sync role
        app.globalData.role = this.data.role;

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

    // --- Mock Role Switching for Development --- //
    showRoleSwitcher() {
        wx.showActionSheet({
            itemList: ['切换为 普通用户 (User)', '切换为 门店店长 (Manager)', '切换为 配送员 (Rider)'],
            success: (res) => {
                let newRole = 'user';
                if (res.tapIndex === 1) newRole = 'manager';
                else if (res.tapIndex === 2) newRole = 'rider';

                wx.setStorageSync('userRole', newRole);
                app.globalData.role = newRole;
                this.setData({ role: newRole });
                wx.showToast({ title: `已切换为${newRole}`, icon: 'none' });
            }
        });
    }
});
