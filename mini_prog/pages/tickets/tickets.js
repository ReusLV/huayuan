// pages/tickets/tickets.js
const data = require('../../utils/data');
const app = getApp();

Page({
    data: {
        tickets: [],
        myTickets: [],
        darkMode: false
    },

    onLoad() {
        // Find ticket match in products to get ID if needed
        const enrichedTickets = data.tickets.map(t => {
            const prod = data.products.find(p => p.category === 'ticket' && p.name === t.name);
            return {
                ...t,
                id: prod ? prod.id : Date.now()
            }
        });

        this.setData({ tickets: enrichedTickets });
    },

    onShow() {
        this.setData({
            darkMode: app.getDarkMode(),
            myTickets: data.getMyTickets()
        });
    },

    buyTicket(e) {
        if (!app.globalData.userInfo) {
            wx.showModal({
                title: '提示',
                content: '购买水票需要先在"我的"页面登录。',
                success: (res) => {
                    if (res.confirm) {
                        wx.switchTab({ url: '/pages/profile/profile' });
                    }
                }
            });
            return;
        }

        const ticketStr = e.currentTarget.dataset.ticket;
        const ticket = JSON.parse(decodeURIComponent(ticketStr));

        wx.showActionSheet({
            itemList: ['购买10张(送4张)', '购买20张(送8张)', '购买30张(送12张)'],
            success: (res) => {
                let buyCount = 10;
                if (res.tapIndex === 1) buyCount = 20;
                if (res.tapIndex === 2) buyCount = 30;

                const totalPrice = ticket.price * buyCount;

                wx.showModal({
                    title: '确认购买',
                    content: `您将购买：${ticket.name}\n数量：${buyCount}张(+赠票)\n总价：¥${totalPrice}`,
                    success: (modalRes) => {
                        if (modalRes.confirm) {
                            // Mock Payment
                            wx.showLoading({ title: '支付中...' });
                            setTimeout(() => {
                                wx.hideLoading();
                                ticket.buyCount = buyCount;
                                data.buyTicket(ticket);
                                this.setData({ myTickets: data.getMyTickets() });
                                wx.showToast({ title: '购买成功', icon: 'success' });
                            }, 1000);
                        }
                    }
                });
            }
        });
    },

    callService() {
        wx.makePhoneCall({ phoneNumber: '07508811111' });
    }
});
