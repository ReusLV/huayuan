// pages/index/index.js
const data = require('../../utils/data');
const app = getApp();

Page({
    data: {
        hotProducts: [],
        brands: [],
        stats: [],
        darkMode: false,
        currentStore: {
            name: '加载中...',
            distance: '',
            address: ''
        },
        stores: [
            { id: 1, name: '华源水业总店', address: '鹤山市沙坪街道新升苑18号', latitude: 22.7651, longitude: 112.9645 }
        ]
    },

    onLoad() {
        this.refreshHomeData();
        this.getStoreLocation();
    },

    refreshHomeData() {
        const available = data.getAvailableProducts();
        this.setData({
            hotProducts: available.slice(0, 6),
            brands: data.brands,
            stats: data.stats
        });
    },

    getStoreLocation() {
        wx.getFuzzyLocation({
            type: 'wgs84',
            success: (res) => {
                const userLat = res.latitude;
                const userLon = res.longitude;
                let nearestStore = this.data.stores[0];
                let minDistance = this.calculateDistance(userLat, userLon, nearestStore.latitude, nearestStore.longitude);

                this.setData({
                    currentStore: {
                        name: nearestStore.name,
                        address: nearestStore.address,
                        distance: minDistance.toFixed(1) + 'km'
                    }
                });
            },
            fail: (err) => {
                console.error('模糊位置获取失败:', err);
                const nearestStore = this.data.stores[0];
                this.setData({
                    currentStore: {
                        name: nearestStore.name,
                        address: nearestStore.address,
                        distance: '鹤山市内'
                    }
                });
            }
        });
    },

    openMap() {
        wx.openLocation({
            latitude: this.data.stores[0].latitude,
            longitude: this.data.stores[0].longitude,
            name: this.data.stores[0].name,
            address: this.data.stores[0].address,
            scale: 15
        });
    },


    calculateDistance(lat1, lon1, lat2, lon2) {
        // Haversine formula
        const R = 6371; // Radius of the earth in km
        const dLat = (lat2 - lat1) * Math.PI / 180;
        const dLon = (lon2 - lon1) * Math.PI / 180;
        const a =
            Math.sin(dLat / 2) * Math.sin(dLat / 2) +
            Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
            Math.sin(dLon / 2) * Math.sin(dLon / 2);
        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
        const d = R * c;
        return d;
    },

    chooseStore() {
        wx.showActionSheet({
            itemList: this.data.stores.map(s => s.name),
            success: (res) => {
                const selected = this.data.stores[res.tapIndex];
                this.setData({
                    'currentStore.name': selected.name,
                    'currentStore.address': selected.address,
                    'currentStore.distance': '' // Could recalculate distance here
                });
            }
        });
    },

    navToStore() {
        // Find current store coordinates from stores array
        const store = this.data.stores.find(s => s.name === this.data.currentStore.name) || this.data.stores[0];
        wx.openLocation({
            latitude: store.latitude,
            longitude: store.longitude,
            name: store.name,
            address: store.address,
            scale: 15
        });
    },

    onShow() {
        this.setData({ darkMode: app.getDarkMode() });
        this.refreshHomeData();
        const count = data.getCartCount();
        if (count > 0) {
            wx.setTabBarBadge({ index: 2, text: String(count) });
        } else {
            wx.removeTabBarBadge({ index: 2 });
        }
    },

    toggleDark() {
        app.toggleDarkMode();
        this.setData({ darkMode: app.getDarkMode() });
    },

    goProducts() {
        wx.switchTab({ url: '/pages/products/products' });
    },

    goTickets() {
        wx.navigateTo({ url: '/pages/tickets/tickets' });
    },

    goCalculator() {
        wx.navigateTo({ url: '/pages/calculator/calculator' });
    },

    goDetail(e) {
        const id = e.currentTarget.dataset.id;
        wx.navigateTo({ url: `/pages/product-detail/product-detail?id=${id}` });
    },

    callService() {
        wx.makePhoneCall({ phoneNumber: '07508811111' });
    },

    goProfile() {
        wx.switchTab({ url: '/pages/profile/profile' });
    }
});
