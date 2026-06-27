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
        payMethod: 'cod', // 仅支持货到付款
        couponDiscount: 0,
        availableCoupons: [],
        selectedCoupon: null,
        deliveryDates: ['今天', '明天'],
        dateIndex: 0,
        shippingMethod: 'delivery', // delivery | pickup
        productTotal: 0
    },

    onLoad() {
        const method = this.data.shippingMethod;
        const cartItems = data.getCartDetail(method);
        const productTotal = data.getCartTotal(method);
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
        const method = this.data.shippingMethod;
        // Delivery fee waived
        let dFee = 0;

        // Recalculate cart with correct pricing
        const cartItems = data.getCartDetail(method);
        const productTotal = data.getCartTotal(method);
        const totalCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
        let discount = this.data.selectedCoupon ? this.data.selectedCoupon.discount : 0;
        let finalPrice = (productTotal + dFee - discount).toFixed(2);
        if (finalPrice < 0) finalPrice = 0;

        this.setData({
            cartItems,
            totalCount,
            productTotal: productTotal.toFixed(2),
            deliveryFee: dFee,
            couponDiscount: discount,
            totalPrice: finalPrice
        });
    },

    switchShipping(e) {
        const method = e.currentTarget.dataset.method;

        if (method === 'pickup') {
            // Check if all cart items support pickup
            const cartItems = data.getCartDetail();
            const unsupported = cartItems.filter(item => item.pickupPrice == null);
            if (unsupported.length > 0) {
                const names = unsupported.map(i => i.name).join('、');
                wx.showModal({
                    title: '部分商品不支持自提',
                    content: `以下商品仓库不存货，不接受自提：\n${names}\n\n请移除后再选择自提。`,
                    showCancel: false
                });
                return;
            }
        }

        this.setData({ shippingMethod: method }, () => {
            this.calculateFees(this.data.selectedAddress);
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

    selectDate(e) {
        this.setData({ dateIndex: e.currentTarget.dataset.index });
    },

    chooseAddress() {
        wx.navigateTo({ url: '/pages/address/address?select=1' });
    },

    submitOrder() {
        const { cartItems, selectedAddress, shippingMethod } = this.data;

        if (shippingMethod === 'delivery') {
            if (!selectedAddress) {
                wx.showToast({ title: '请选择收货地址', icon: 'none' });
                return;
            }

            const barrelCount = cartItems.filter(item => item.category === 'barrel').reduce((sum, item) => sum + item.quantity, 0);
            const otherWaterCount = cartItems.filter(item => item.category === 'bottle' || item.category === 'ticket').reduce((sum, item) => sum + item.quantity, 0);
            
            if (barrelCount > 0 && barrelCount < 2 && otherWaterCount === 0) {
                wx.showToast({ title: '桶装水两桶起送', icon: 'none' });
                return;
            }

            const hasTicket = cartItems.some(item => item.category === 'ticket');
            const hasOther = cartItems.some(item => item.category !== 'ticket');
            
            if (hasTicket && !hasOther) {
                wx.showToast({ title: '水票需随其他商品送出', icon: 'none' });
                return;
            }

            // 配送范围提醒（不阻止下单）
            let needRemind = false;
            let remindMsg = '';

            if (selectedAddress.latitude && selectedAddress.longitude) {
                // 有坐标：用距离判断
                const storeLat = 22.7651, storeLng = 112.9645, R = 6371;
                const dLat = (selectedAddress.latitude - storeLat) * Math.PI / 180;
                const dLng = (selectedAddress.longitude - storeLng) * Math.PI / 180;
                const a = Math.sin(dLat/2)**2 + Math.cos(storeLat*Math.PI/180) * Math.cos(selectedAddress.latitude*Math.PI/180) * Math.sin(dLng/2)**2;
                const dist = R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
                if (dist > 8) {
                    needRemind = true;
                    remindMsg = `您的地址距门店约${dist.toFixed(1)}公里，可能超出常规配送范围。订单已提交，客服可能会致电与您确认配送安排。`;
                }
            } else {
                // 无坐标（手动输入）：友好提醒
                needRemind = true;
                remindMsg = '您的地址为手动输入，系统无法自动确认配送范围。订单已提交，客服可能会致电与您确认地址和配送安排。';
            }

            if (needRemind) {
                this._doSubmit(remindMsg);
                return;
            }
        }

        this._doSubmit();
    },

    _doSubmit(remindMsg) {
        const { cartItems, totalPrice, totalCount, selectedAddress, deliverySlots, slotIndex, deliveryDates, dateIndex, shippingMethod, remark, payMethod, deliveryFee, floorFee, selectedCoupon } = this.data;

        const orderData = {
            items: cartItems.map(item => ({
                id: item.id,
                name: item.name,
                price: item.displayPrice,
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
            payMethod: payMethod === 'wxpay' ? '微信支付在线付' : '货到付款',
            status: 'pending',
            statusText: '待配送',
            createTime: (() => {
                // 强制使用北京时间 (UTC+8)
                const now = new Date();
                const utc = now.getTime() + now.getTimezoneOffset() * 60000;
                const bj = new Date(utc + 8 * 3600000);
                return bj.getFullYear() + '年' +
                       (bj.getMonth() + 1) + '月' +
                       bj.getDate() + '日 ' +
                       bj.getHours().toString().padStart(2, '0') + ':' +
                       bj.getMinutes().toString().padStart(2, '0') + ':' +
                       bj.getSeconds().toString().padStart(2, '0');
            })()
        };

        wx.showLoading({ title: '正在提交订单...' });
        
        // 写入微信云开发数据库
        const db = wx.cloud.database();
        db.collection('orders').add({
            data: orderData,
            success: (res) => {
                wx.hideLoading();
                data.clearCart();
                
                // 将订单ID存入本地，用于客户查看自己的订单
                let myOrders = wx.getStorageSync('myOrders') || [];
                myOrders.push(res._id);
                wx.setStorageSync('myOrders', myOrders);

                let modalContent = `订单号：${res._id}\n${shippingMethod === 'delivery' ? '配送时段：' + orderData.deliverySlot : '自提订单'}\n付款方式：${orderData.payMethod}`;
                if (remindMsg) {
                    modalContent += `\n\n⚠️ ${remindMsg}`;
                } else {
                    modalContent += `\n\n${shippingMethod === 'delivery' ? '配送员将在约定时段上门，如需加急可拨打客服电话。' : '请凭订单号到店取货。'}`;
                }
                
                wx.showModal({
                    title: '订单已提交 ✅',
                    content: modalContent,
                    confirmText: '查看订单',
                    cancelText: '继续购物',
                    success: (modalRes) => {
                        if (modalRes.confirm) {
                            wx.switchTab({ url: '/pages/orders/orders' });
                        } else {
                            wx.switchTab({ url: '/pages/products/products' });
                        }
                    }
                });
            },
            fail: (err) => {
                wx.hideLoading();
                wx.showToast({ title: '提交失败请重试', icon: 'none' });
                console.error('【云开发】订单提交失败', err);
            }
        });
    }
});
