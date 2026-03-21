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
        payMethod: 'wxpay', // wxpay | cod
        couponDiscount: 0,
        availableCoupons: [],
        selectedCoupon: null,
        deliveryDates: ['今天', '明天'],
        dateIndex: 0,
        shippingMethod: 'delivery', // delivery | pickup
        productTotal: 0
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
            selectedAddress,
            deliveryDates: ['今天', '明天']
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
        // 1. Fixed Delivery Fee (Flat 10 RMB for all deliveries, 0 if pickup)
        let dFee = this.data.shippingMethod === 'pickup' ? 0 : 10;

        // 2. Update overall total
        const productTotal = data.getCartTotal();
        let discount = this.data.selectedCoupon ? this.data.selectedCoupon.discount : 0;
        let finalPrice = (productTotal + dFee - discount).toFixed(2);
        if (finalPrice < 0) finalPrice = 0;

        this.setData({
            productTotal: productTotal.toFixed(2),
            deliveryFee: dFee,
            couponDiscount: discount,
            totalPrice: finalPrice
        });
    },

    switchShipping(e) {
        const method = e.currentTarget.dataset.method;
        this.setData({ shippingMethod: method }, () => {
            this.calculateFees(this.data.selectedAddress);
        });
    },

    selectPayment(e) {
        const id = e.currentTarget.dataset.id;
        this.setData({ payMethod: id });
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

    selectDate(e) {
        this.setData({ dateIndex: e.currentTarget.dataset.index });
    },

    chooseAddress() {
        wx.navigateTo({ url: '/pages/address/address?select=1' });
    },

    submitOrder() {
        const { cartItems, totalPrice, totalCount, selectedAddress, deliverySlots, slotIndex, deliveryDates, dateIndex, shippingMethod, remark, payMethod, deliveryFee, floorFee, selectedCoupon } = this.data;

        if (shippingMethod === 'delivery' && !selectedAddress) {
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
            address: shippingMethod === 'delivery' ? selectedAddress : { name: '总店 (自提)', address: '鹤山市沙坪街道新升苑18号', phone: '0750-8811111' },
            deliverySlot: shippingMethod === 'delivery' ? `${deliveryDates[dateIndex]} ${deliverySlots[slotIndex]}` : '到店自提',
            remark: shippingMethod === 'pickup' ? `【自提】${remark}` : remark,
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
                content: `订单号：${order.id}\n${shippingMethod === 'delivery' ? '配送时段：' + order.deliverySlot : '自提订单'}\n付款方式：${order.payMethod}\n\n${shippingMethod === 'delivery' ? '配送员将在约定时段上门，如需加急可拨打客服电话。' : '请凭订单号到店取货。'}`,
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
