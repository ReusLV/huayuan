// pages/tickets/tickets.js
const data = require('../../utils/data');
const app = getApp();

Page({
    data: {
        tickets: [],
        myTickets: [],
        darkMode: false,
        cartCount: 0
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
        this.setData({ darkMode: app.getDarkMode() });
        this.refreshTickets();
    },

    refreshTickets() {
        const cart = data.getCart();
        const tickets = data.products.filter(p => p.category === 'ticket').map(p => {
            const cartItem = cart.find(c => c.id === p.id);
            return { ...p, cartQty: cartItem ? cartItem.quantity : 0 };
        });
        const currentCount = data.getCartCount();
        this.setData({ 
            tickets,
            myTickets: data.getMyTickets(),
            cartCount: currentCount
        });
        this.updateBadge();
    },

    updateBadge() {
        const count = data.getCartCount();
        if (count > 0) {
            wx.setTabBarBadge({ index: 2, text: String(count) });
        } else {
            wx.removeTabBarBadge({ index: 2 });
        }
    },

    addToCart(e) {
        const id = e.currentTarget.dataset.id;
        data.addToCart(id, 1);
        this.refreshTickets();
    },

    increase(e) {
        const id = e.currentTarget.dataset.id;
        data.addToCart(id, 1);
        this.refreshTickets();
    },

    decrease(e) {
        const id = e.currentTarget.dataset.id;
        const cart = data.getCart();
        const item = cart.find(c => c.id === id);
        if (item && item.quantity > 1) {
            data.updateQuantity(id, item.quantity - 1);
        } else {
            data.removeFromCart(id);
        }
        this.refreshTickets();
    },

    buyTicket(e) {
        // Redundant with addToCart now, but keeping as placeholder if needed
    },

    callService() {
        wx.makePhoneCall({ phoneNumber: '07508811111' });
    },

    goCart() {
        wx.switchTab({ url: '/pages/cart/cart' });
    }
});
