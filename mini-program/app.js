// app.js
App({
    onLaunch() {
        // 初始化云开发
        if (!wx.cloud) {
          console.error('请使用 2.2.3 或以上的基础库以使用云能力');
        } else {
          wx.cloud.init({
            traceUser: true,
          });

          // 云端登录认证 — 获取 OpenID 并查询角色
          this.doLogin();
        }
        
        // 初始化购物车
        if (!wx.getStorageSync('cart')) {
            wx.setStorageSync('cart', []);
        }
    },

    /**
     * 调用 login 云函数进行身份认证
     * 根据 OpenID 查询 authorized_staff 集合确定角色
     */
    doLogin() {
        wx.cloud.callFunction({
            name: 'login',
            success: (res) => {
                const result = res.result;
                if (result && result.success) {
                    this.globalData.openid = result.openid;
                    this.globalData.role = result.role;
                    this.globalData.staffInfo = result.staffInfo;

                    // 持久化到 storage（页面 onShow 可快速读取）
                    wx.setStorageSync('userRole', result.role);
                    wx.setStorageSync('openid', result.openid);
                    if (result.staffInfo) {
                        wx.setStorageSync('staffInfo', result.staffInfo);
                    }

                    console.log('[Auth] 登录成功, 角色:', result.role, 'OpenID:', result.openid);

                    // 通知已打开的页面刷新角色状态
                    if (this._authCallbacks) {
                        this._authCallbacks.forEach(cb => cb(result));
                        this._authCallbacks = [];
                    }
                } else {
                    console.error('[Auth] 登录返回异常', result);
                }
            },
            fail: (err) => {
                console.error('[Auth] login 云函数调用失败', err);
                // 降级：从本地缓存读取（上次成功的角色）
                this.globalData.role = wx.getStorageSync('userRole') || 'user';
                this.globalData.openid = wx.getStorageSync('openid') || '';
                this.globalData.staffInfo = wx.getStorageSync('staffInfo') || null;
            }
        });
    },

    /**
     * 注册认证完成后的回调（供页面在 onShow 时使用）
     * 如果认证已完成，立即调用回调
     */
    onAuthReady(callback) {
        if (this.globalData.openid) {
            // 已认证完成，直接回调
            callback({
                openid: this.globalData.openid,
                role: this.globalData.role,
                staffInfo: this.globalData.staffInfo
            });
        } else {
            // 尚未完成，注册回调
            if (!this._authCallbacks) {
                this._authCallbacks = [];
            }
            this._authCallbacks.push(callback);
        }
    },

    globalData: {
        phone: '0750-8811111',
        email: '525250125@qq.com',
        address: '鹤山市沙坪街道新升苑18号',
        darkMode: false,
        userInfo: null,
        role: 'user',       // 'user' | 'manager' | 'rider' — 由云端认证驱动
        openid: '',          // 微信 OpenID
        staffInfo: null      // { name, phone, role } 仅 manager/rider 有值
    },

    toggleDarkMode() {
        this.globalData.darkMode = !this.globalData.darkMode;
        wx.setStorageSync('darkMode', this.globalData.darkMode);
    },
    getDarkMode() {
        const stored = wx.getStorageSync('darkMode');
        if (stored === '' || stored === null || typeof stored === 'undefined') {
            this.globalData.darkMode = false;
        } else {
            this.globalData.darkMode = stored;
        }
        return this.globalData.darkMode;
    }
});
