// app.js
App({
    onLaunch() {
        // 初始化购物车
        if (!wx.getStorageSync('cart')) {
            wx.setStorageSync('cart', []);
        }
    },
    globalData: {
        phone: '0750-8811111',
        email: '525250125@qq.com',
        address: '鹤山市沙坪街道新升苑18号',
        darkMode: false,
        userInfo: null,
        role: 'user' // 'user' | 'manager' | 'rider'
    },
    toggleDarkMode() {
        this.globalData.darkMode = !this.globalData.darkMode;
        wx.setStorageSync('darkMode', this.globalData.darkMode);
    },
    getDarkMode() {
        if (typeof this.globalData.darkMode === 'undefined') {
            this.globalData.darkMode = wx.getStorageSync('darkMode') || false;
        }
        return this.globalData.darkMode;
    }
});
