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
            { id: 1, name: '华源水业总店', address: '鹤山市沙坪街道新升苑18号', latitude: 22.7651, longitude: 112.9645 },
            { id: 2, name: '华源水业二店', address: '鹤山市沙坪街道文明路', latitude: 22.7711, longitude: 112.9699 }
        ]
    },

    onLoad() {
        this.setData({
            hotProducts: data.products.slice(0, 6),
            brands: data.brands,
            stats: data.stats
        });
        this.getStoreLocation();
    },

    getStoreLocation() {
        wx.getLocation({
            type: 'wgs84',
            success: (res) => {
                const userLat = res.latitude;
                const userLon = res.longitude;
                // Simple distance calculation (mocking turf.js or similar)
                let nearestStore = this.data.stores[0];
                let minDistance = this.calculateDistance(userLat, userLon, nearestStore.latitude, nearestStore.longitude);

                this.data.stores.forEach(store => {
                    const dist = this.calculateDistance(userLat, userLon, store.latitude, store.longitude);
                    if (dist < minDistance) {
                        minDistance = dist;
                        nearestStore = store;
                    }
                });

                this.setData({
                    currentStore: {
                        name: nearestStore.name,
                        address: nearestStore.address,
                        distance: minDistance.toFixed(1) + 'km'
                    }
                });
            },
            fail: () => {
                this.setData({
                    currentStore: {
                        name: '华源水业总店',
                        address: '鹤山市沙坪街道新升苑18号',
                        distance: '定位失败'
                    }
                });
            }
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

    onShow() {
        this.setData({ darkMode: app.getDarkMode() });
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
        wx.navigateTo({ url: '/pages/profile/profile' });
    }
});
