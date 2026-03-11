// pages/order-confirm/order-confirm.js
const data = require('../../utils/data');
const app = getApp();

Page({
    data: {
        cartItems: [],
        totalPrice: 0,
        totalCount: 0,
        remark: '',
        selectedAddress: null,
        deliverySlots: data.deliverySlots,
        slotIndex: 0,
        darkMode: false,
        deliveryFee: 0,
        floorFee: 0,
        floorFee: 0,
        distance: 0,
        floor: 1,
        floorsWithElevator: true, // simplified logic for demo, usually requested from address
        baseDeliveryFee: 0, // Mock settings
        payMethod: 'wxpay', // wxpay | cod
        couponDiscount: 0,
        availableCoupons: [],
        selectedCoupon: null
    },

    onLoad() {
        const cartItems = data.getCartDetail();
        // Base products cost
        const productTotal = data.getCartTotal();
        const totalCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
        const selectedAddress = data.getDefaultAddress();

        this.setData({
            cartItems,
            productTotal,
            totalCount,
            selectedAddress
        });

        this.calculateFees(selectedAddress);
    },

    onShow() {
        // Load dynamic coupons
        let customCoupons = wx.getStorageSync('custom_coupons') || [];
        this.setData({
            darkMode: app.getDarkMode(),
            availableCoupons: customCoupons
        });

        // If coming back from address selection
        const pages = getCurrentPages();
        const currPage = pages[pages.length - 1];
        if (currPage.data.selectedAddress && currPage.data.selectedAddress.id !== this.data.selectedAddress?.id) {
            this.setData({ selectedAddress: currPage.data.selectedAddress });
        }

        this.calculateFees(this.data.selectedAddress);
    },

    calculateDistance(lat1, lon1, lat2, lon2) {
        if (!lat1 || !lon1 || !lat2 || !lon2) return 0;
        const R = 6371;
        const dLat = (lat2 - lat1) * Math.PI / 180;
        const dLon = (lon2 - lon1) * Math.PI / 180;
        const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) + Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
        return Math.floor(R * c);
    },

    calculateFees(address) {
        if (!address) return;

        // 1. Calculate Distance (Mock Store Location: 22.7651, 112.9645)
        // Note: For real app, address should have lat/lon. Here we mock a random distance 1-8km
        const calculatedDistance = address.distance || Math.floor(Math.random() * 8) + 1;

        // 2. Base Delivery Fee (Flat 10 RMB)
        let dFee = 10;

        // 3. Floor Fee (Mocking address floor request, usually stored in address)
        let fFee = 0;
        const hasElevator = address.hasElevator ?? true; // Default to true
        const floor = address.floor || 1;
        if (!hasElevator && floor >= 4) {
            fFee = (floor - 3) * 1; // e.g., 1 RMB per floor from 4th floor
        }

        // 4. Update overall total
        let discount = this.data.selectedCoupon ? this.data.selectedCoupon.discount : 0;
        let finalPrice = (this.data.productTotal + dFee + fFee - discount).toFixed(2);
        if (finalPrice < 0) finalPrice = 0;

        this.setData({
            distance: calculatedDistance,
            deliveryFee: dFee,
            floorFee: fFee,
            couponDiscount: discount,
            totalPrice: finalPrice
        });
    },

    choosePaymentMethod() {
        wx.showActionSheet({
            itemList: ['微信支付在线付', '货到付款 (现金/转账)'],
            success: (res) => {
                if (res.tapIndex === 0) {
                    this.setData({ payMethod: 'wxpay' });
                } else {
                    this.setData({ payMethod: 'cod' });
                }
            }
        });
    },

    chooseCoupon() {
        const items = this.data.availableCoupons.map(c => c.name);
        items.push('不使用优惠券');
        wx.showActionSheet({
            itemList: items,
            success: (res) => {
                if (res.tapIndex < this.data.availableCoupons.length) {
                    this.setData({ selectedCoupon: this.data.availableCoupons[res.tapIndex] });
                } else {
                    this.setData({ selectedCoupon: null });
                }
                this.calculateFees(this.data.selectedAddress);
            }
        });
    },


    onRemarkInput(e) {
        this.setData({ remark: e.detail.value });
    },

    selectSlot(e) {
        this.setData({ slotIndex: e.currentTarget.dataset.index });
    },

    chooseAddress() {
        wx.navigateTo({ url: '/pages/address/address?select=1' });
    },

    submitOrder() {
        const { cartItems, totalPrice, totalCount, selectedAddress, deliverySlots, slotIndex, remark, payMethod, deliveryFee, floorFee, selectedCoupon } = this.data;

        if (!selectedAddress) {
            wx.showToast({ title: '请选择收货地址', icon: 'none' });
            return;
        }

        const order = data.createOrder({
            items: cartItems.map(item => ({
                id: item.id,
                name: item.name,
                price: item.price,
                quantity: item.quantity,
                subtotal: item.subtotal,
                imageUrl: item.imageUrl
            })),
            address: selectedAddress,
            deliverySlot: deliverySlots[slotIndex],
            remark,
            totalPrice: parseFloat(totalPrice),
            totalCount,
            deliveryFee,
            floorFee,
            couponDiscount: selectedCoupon ? selectedCoupon.discount : 0,
            payMethod: payMethod === 'wxpay' ? '微信支付在线付' : '货到付款'
        });

        const successAction = () => {
            data.clearCart();
            wx.showModal({
                title: '订单已提交 ✅',
                content: `订单号：${order.id}\n配送时段：${order.deliverySlot}\n付款方式：${order.payMethod}\n\n配送员将在约定时段上门，如需加急可拨打客服电话。`,
                confirmText: '查看订单',
                cancelText: '继续购物',
                success: (res) => {
                    if (res.confirm) {
                        wx.switchTab({ url: '/pages/orders/orders' });
                    } else {
                        wx.switchTab({ url: '/pages/products/products' });
                    }
                }
            });
        };

        if (payMethod === 'wxpay') {
            wx.showLoading({ title: '跳转微信支付...' });
            setTimeout(() => {
                wx.hideLoading();
                successAction();
            }, 1500);
        } else {
            successAction();
        }
    }
});
