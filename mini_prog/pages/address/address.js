// pages/address/address.js
const data = require('../../utils/data');
const app = getApp();

Page({
    data: {
        addresses: [],
        editing: false,
        editingId: null,
        formName: '',
        formPhone: '',
        formAddress: '',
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
            formAddress: ''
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
            formAddress: addr.address
        });
    },

    cancelEdit() {
        this.setData({ editing: false });
    },

    onNameInput(e) { this.setData({ formName: e.detail.value }); },
    onPhoneInput(e) { this.setData({ formPhone: e.detail.value }); },
    onAddressInput(e) { this.setData({ formAddress: e.detail.value }); },

    saveAddress() {
        const { formName, formPhone, formAddress, editingId } = this.data;
        if (!formName.trim()) return wx.showToast({ title: '请输入姓名', icon: 'none' });
        if (!formPhone.trim() || formPhone.length < 7) return wx.showToast({ title: '请输入正确电话', icon: 'none' });
        if (!formAddress.trim()) return wx.showToast({ title: '请输入地址', icon: 'none' });

        if (!formAddress.includes('沙坪')) {
            return wx.showToast({ title: '仅支持鹤山沙坪街道范围内配送', icon: 'none' });
        }

        if (editingId) {
            data.updateAddress({ id: editingId, name: formName, phone: formPhone, address: formAddress, isDefault: this.data.addresses.find(a => a.id === editingId).isDefault });
        } else {
            data.addAddress({ name: formName, phone: formPhone, address: formAddress });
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
                    formAddress: res.provinceName + res.cityName + res.countyName + res.detailInfo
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
                    formAddress: res.address + res.name
                });
            }
        });
    }
});
