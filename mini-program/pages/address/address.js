// pages/address/address.js
const data = require('../../utils/data');
const app = getApp();

// 华源水业门店坐标（鹤山市沙坪街道新升苑18号）
const STORE_LAT = 22.7651;
const STORE_LNG = 112.9645;
const MAX_DELIVERY_KM = 8; // 配送范围半径（公里）

// 计算两点之间距离（公里）
function calcDistanceKm(lat1, lng1, lat2, lng2) {
    const R = 6371;
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLng = (lng2 - lng1) * Math.PI / 180;
    const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
              Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
              Math.sin(dLng / 2) * Math.sin(dLng / 2);
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

Page({
    data: {
        addresses: [],
        editing: false,
        editingId: null,
        formName: '',
        formPhone: '',
        formAddress: '',
        formLat: null,
        formLng: null,
        selectMode: false,
        darkMode: false
    },

    onLoad(options) {
        if (options.select === '1') {
            this.setData({ selectMode: true });
            wx.setNavigationBarTitle({ title: '选择收货地址' });
        }
    },

    onShow() {
        this.setData({
            addresses: data.getAddresses(),
            darkMode: app.getDarkMode()
        });
    },

    showAddForm() {
        this.setData({
            editing: true,
            editingId: null,
            formName: '',
            formPhone: '',
            formAddress: '',
            formLat: null,
            formLng: null
        });
    },

    editAddress(e) {
        const idx = e.currentTarget.dataset.index;
        const addr = this.data.addresses[idx];
        this.setData({
            editing: true,
            editingId: addr.id,
            formName: addr.name,
            formPhone: addr.phone,
            formAddress: addr.address,
            formLat: addr.latitude || null,
            formLng: addr.longitude || null
        });
    },

    cancelEdit() {
        this.setData({ editing: false });
    },

    onNameInput(e) { this.setData({ formName: e.detail.value }); },
    onPhoneInput(e) { this.setData({ formPhone: e.detail.value }); },
    onAddressInput(e) { this.setData({ formAddress: e.detail.value }); },

    saveAddress() {
        const { formName, formPhone, formAddress, editingId, formLat, formLng } = this.data;
        if (!formName.trim()) return wx.showToast({ title: '请输入姓名', icon: 'none' });
        if (!formPhone.trim() || formPhone.length < 7) return wx.showToast({ title: '请输入正确电话', icon: 'none' });
        if (!formAddress.trim()) return wx.showToast({ title: '请输入地址', icon: 'none' });

        // 如果有坐标，检查是否在配送范围内
        if (formLat && formLng) {
            const dist = calcDistanceKm(STORE_LAT, STORE_LNG, formLat, formLng);
            if (dist > MAX_DELIVERY_KM) {
                wx.showModal({
                    title: '超出配送范围',
                    content: `该地址距离门店约${dist.toFixed(1)}公里，超出${MAX_DELIVERY_KM}公里配送范围。确定要保存吗？`,
                    confirmText: '仍然保存',
                    cancelText: '取消',
                    success: (res) => {
                        if (res.confirm) {
                            this._doSave();
                        }
                    }
                });
                return;
            }
        }

        this._doSave();
    },

    _doSave() {
        const { formName, formPhone, formAddress, editingId, formLat, formLng } = this.data;
        const addrData = {
            name: formName,
            phone: formPhone,
            address: formAddress,
            latitude: formLat,
            longitude: formLng
        };

        if (editingId) {
            const existing = this.data.addresses.find(a => a.id === editingId);
            addrData.id = editingId;
            addrData.isDefault = existing ? existing.isDefault : false;
            data.updateAddress(addrData);
        } else {
            data.addAddress(addrData);
        }

        this.setData({
            editing: false,
            addresses: data.getAddresses()
        });
        wx.showToast({ title: '保存成功', icon: 'success' });
    },

    deleteAddress(e) {
        const id = e.currentTarget.dataset.id;
        wx.showModal({
            title: '确认删除',
            content: '确定要删除这个地址吗？',
            success: (res) => {
                if (res.confirm) {
                    data.removeAddress(id);
                    this.setData({ addresses: data.getAddresses() });
                }
            }
        });
    },

    setDefault(e) {
        const id = e.currentTarget.dataset.id;
        data.setDefaultAddress(id);
        this.setData({ addresses: data.getAddresses() });
        wx.showToast({ title: '已设为默认', icon: 'success' });
    },

    selectAddress(e) {
        if (!this.data.selectMode) return;
        const id = e.currentTarget.dataset.id;
        const addr = this.data.addresses.find(a => a.id === id);
        const pages = getCurrentPages();
        const prevPage = pages[pages.length - 2];
        if (prevPage) {
            prevPage.setData({ selectedAddress: addr });
        }
        wx.navigateBack();
    },

    importWxAddress() {
        wx.chooseAddress({
            success: (res) => {
                this.setData({
                    editing: true,
                    editingId: null,
                    formName: res.userName,
                    formPhone: res.telNumber,
                    formAddress: res.provinceName + res.cityName + res.countyName + res.detailInfo,
                    formLat: null,
                    formLng: null
                });
            }
        });
    },

    chooseLocationFromMap() {
        wx.chooseLocation({
            success: (res) => {
                this.setData({
                    editing: true,
                    editingId: null,
                    formName: this.data.formName || '',
                    formPhone: this.data.formPhone || '',
                    formAddress: res.address + res.name,
                    formLat: res.latitude,
                    formLng: res.longitude
                });

                // 立即检查距离并提示
                const dist = calcDistanceKm(STORE_LAT, STORE_LNG, res.latitude, res.longitude);
                if (dist <= MAX_DELIVERY_KM) {
                    wx.showToast({ title: `距门店${dist.toFixed(1)}km，可配送`, icon: 'success' });
                } else {
                    wx.showToast({ title: `距门店${dist.toFixed(1)}km，可能超出范围`, icon: 'none' });
                }
            }
        });
    }
});
