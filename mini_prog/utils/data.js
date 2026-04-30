// utils/data.js — 华源水业共享数据模块

const products = [
    { id: 1, name: "华山泉天然泉水 (18.9L)", price: 18.0, pickupPrice: 9.0, minDelivery: 2, category: "barrel", desc: "【华山泉】始于1992年，曾为奥运会、亚运会指定用水。源自龙口250米深层岩隙，标准18.9L大容量，是三十年口碑之选。", imageUrl: "/images/华山泉五加仑.jpg" },
    { id: 2, name: "华山泉 (12.3L)", price: 20.0, pickupPrice: 12.0, minDelivery: 2, category: "barrel", desc: "【华山泉】轻便12.3L规格。源自韶龟山谷93%森林覆盖区，天然弱碱，换水自如，适合追求生活品质的现代小家庭。", imageUrl: "/images/华山泉12.3L.jpg" },
    { id: 3, name: "华山泉 (16L)", price: 18.0, pickupPrice: 13.0, category: "barrel", desc: "【华山泉】黄金比例16L。适配主流机型，传承三十年生产工艺，每一滴都经过岩层自然沥滤，口感圆润甘甜。", imageUrl: "/images/16L.jpg" },
    { id: 4, name: "珍井一号 (18L)", price: 18.0, pickupPrice: 10.0, minDelivery: 2, category: "barrel", desc: "【珍井一号】主打深山山泉。18L充足规格，坚持水源地直供，矿物质均衡，是品茶、养生的理想水源方案。", imageUrl: "/images/珍井一号2.jpg" },
    { id: 5, name: "加仑加山泉水 (17.8L)", price: 18.0, pickupPrice: 10.0, minDelivery: 2, category: "barrel", desc: "【加仑加】经济高产款。17.8L满足高频用水，清冽口感媲美名泉，是工业园区与繁忙单位的卓越性价比搭档。", imageUrl: "/images/加仑加桶装水1.jpg" },
    { id: 6, name: "十里方圆桶装水 (18.9L)", price: 15.0, pickupPrice: 6.0, category: "barrel", desc: "【十里方圆】社区惠民首选。18.9L大容量，坚持每日新鲜入库，将优质山泉水的价格带回实惠，走入千家万户。", imageUrl: "/images/十里方圆桶装水.jpg" },
    { id: 8, name: "华山泉 (380ml×24支)", price: 23.0, pickupPrice: 22.0, category: "bottle", desc: "【华山泉】380ml会议精品。24支整箱装，曾款待多届体育盛事嘉宾。瓶体精致，商务洽谈与接待的最佳点缀。", imageUrl: "/images/380ML2.jpg" },
    { id: 9, name: "华山泉 (600ml×24支)", price: 32.0, pickupPrice: 30.0, category: "bottle", desc: "【华山泉】600ml运动型支装。24支足量补给，三十年矿泉水工艺结晶，为您在户外探索中注入健康动力。", imageUrl: "/images/600ML2.jpg" },
    { id: 10, name: "华山泉 (1.5L×12支)", price: 26.0, pickupPrice: 25.0, category: "bottle", desc: "【华山泉】1.5L大支系列。12支整箱，单支量足以支撑单人全天户外需求，居家急用与长途自驾的安心伴侣。", imageUrl: "/images/1.5L.jpg" },
    { id: 15, name: "华山泉 (5.2L×4支)", price: 36.0, pickupPrice: 28.0, category: "bottle", desc: "【华山泉】家庭量贩5.2L规格。4支整箱，单支容量堪比小桶水，适合煮饭水机使用，是温馨家庭的厨房标配。", imageUrl: "/images/huashanquan5p2x4.jpg" },
    { id: 23, name: "华山泉 (380ml×12支)", price: 11.0, pickupPrice: 9.0, category: "bottle", desc: "【华山泉】380ml经济12支包装。轻巧便携，适合个人或小型聚会使用。", imageUrl: "/images/380ML2.jpg" },
    { id: 11, name: "加仑加支装水 (428ml×24支)", price: 23.0, pickupPrice: null, category: "bottle", desc: "【加仑加】差异化428ml支装。24支整箱，握感符合人体工学，甘甜口感深受年轻人喜爱，极具活力的派发首选。", imageUrl: "/images/加仑加支装水428ML.jpg" },
    { id: 14, name: "农夫山泉一次性 (12.9L)", price: 24.0, pickupPrice: null, category: "barrel", desc: "【农夫山泉】12.9L一次性桶。无二次污染疑虑，无需缴存押金，开盖即饮，代表现代便捷的用水工业高峰。", imageUrl: "/images/nongfu12p9.png" },
    { id: 24, name: "农夫山泉 (19L)", price: 32.0, pickupPrice: null, category: "barrel", desc: "【农夫山泉】19L五加仑桶装水。大自然的搬运工，坚持天然水源，品质值得信赖。", imageUrl: "/images/nongfu12p9.png" },
    { id: 25, name: "农夫山泉 (5L×4支)", price: 40.5, pickupPrice: null, category: "bottle", desc: "【农夫山泉】5L家庭装。4支整箱，天然弱碱性水，适合日常饮用与烹饪。", imageUrl: "/images/nongfu12p9.png" },
    { id: 26, name: "农夫山泉支装水 (380ml×24支)", price: 35.0, pickupPrice: null, category: "bottle", desc: "【农夫山泉】380ml支装水。24支整箱，便携小巧，会议与户外活动首选。", imageUrl: "/images/nongfu12p9.png" },
    { id: 27, name: "农夫山泉武夷泡茶水 (4L×4支)", price: 60.0, pickupPrice: null, category: "bottle", desc: "【农夫山泉】武夷山泡茶专用水。4L×4支装，低矿化度，专为茶道设计。", imageUrl: "/images/nongfu12p9.png" },
    { id: 28, name: "八达珍蒸馏水 (18.9L)", price: 20.0, pickupPrice: 13.0, category: "barrel", desc: "【八达珍】18.9L蒸馏水。高纯度蒸馏工艺，适合对水质有极致要求的用户。", imageUrl: "/images/华山泉五加仑.jpg" },
    { id: 12, name: '鼎湖山泉 (18.9L)', price: 22.0, pickupPrice: null, category: 'barrel', desc: '【鼎湖山泉】始于2000年，引联合国自然保护区之水。18.9L桶装，独具「自然密滤」专利，保留岭南名泉活性。', imageUrl: '/images/鼎湖山泉.jpg' },
    { id: 13, name: "昆露山泉 (16.8L)", price: 18.0, pickupPrice: null, category: "barrel", desc: "【昆露山泉】洁净纯爽16.8L。坚持多重深层过滤，确保水质如初生般纯净，是茶室与高端实验室常驻款。", imageUrl: "/images/昆露山泉.jpg" },
    { id: 22, name: "华山泉 (5.2L)", price: 10.0, pickupPrice: null, category: "bottle", desc: "【华山泉】5.2L便捷装。天然矿泉水，大容量更满足，无论是户外聚会还是居家备用，都是您的健康补给站。", imageUrl: "/images/huashanquan5p2.jpg" },
    // —— 配件/押金 ——
    { id: 20, name: "空桶按押 (押金)", price: 50.0, pickupPrice: 50.0, category: "accessory", desc: "首次订水需支付空桶押金。凭押金单退桶时全额返还，请妥善保管。", imageUrl: "/images/华山泉五加仑.jpg" },
    { id: 21, name: "空桶买断 (购买)", price: 30.0, pickupPrice: 30.0, category: "accessory", desc: "长期使用可选买断空桶。无需支付押金，空桶归个人所有。", imageUrl: "/images/华山泉五加仑.jpg" },
    // —— 水票 ——
    { id: 16, name: "华山泉水票 (18.9L)", price: 18.0, pickupPrice: 18.0, category: "ticket", desc: "买10送4！华山泉天然泉水水票，每张兑换18.9L桶装水一桶，配送时交给师傅即可。", imageUrl: "/images/华山泉五加仑.jpg", promo: "买10送4", promoRule: { buy: 10, free: 4 } },
    { id: 17, name: "珍井一号水票 (18L)", price: 18.0, pickupPrice: 18.0, category: "ticket", desc: "买10送4！珍井一号山泉水水票，每张兑换18L桶装水一桶，预付更省心。", imageUrl: "/images/珍井一号2.jpg", promo: "买10送4", promoRule: { buy: 10, free: 4 } },
    { id: 18, name: "加仑加水票 (17.8L)", price: 18.0, pickupPrice: 18.0, category: "ticket", desc: "买10送2！加仑加山泉水水票，每张兑换17.8L桶装水一桶，经济实惠。", imageUrl: "/images/加仑加桶装水1.jpg", promo: "买10送2", promoRule: { buy: 10, free: 2 } },
    { id: 19, name: "十里方圆水票 (18.9L)", price: 15.0, pickupPrice: 15.0, category: "ticket", desc: "买10送10！十里方圆桶装水水票，超值翻倍赠送，社区惠民首选。", imageUrl: "/images/十里方圆桶装水.jpg", promo: "买10送10", promoRule: { buy: 10, free: 10 } }
];

const brands = [
    {
        name: "华山泉 (Vasun)",
        origin: "鹤山 · 龙口韶龟山谷",
        established: "1992",
        philosophy: "健康活力，始于1992",
        highlights: "曾指定为奥运会/亚运会中国体育代表团专用矿泉水",
        desc: "华山泉诞生于广东鹤山，水源取自地下250米深层岩隙。地处93%森林覆盖率的韶龟山谷，水质经自然沥滤而成，富含偏硅酸等微量元素，是三十年来广东人信赖的红色经典品牌。",
        icon: "🏺"
    },
    {
        name: "鼎湖山泉",
        origin: "肇庆 · 鼎湖山保护区",
        established: "2000",
        philosophy: "以水养人，自然密滤",
        highlights: "联合国自然资源保护区水源，国家标准起草单位",
        desc: '鼎湖山泉依托肇庆鼎湖山优越生态，首创「自然密滤」发明专利技术。保留岭南山泉的天然活性成分，是广东高净值家庭和对水质有极致要求的用户之选。',
        icon: "⛰️"
    },
    {
        name: "农夫山泉",
        origin: "全国多处优质水源地",
        established: "1996",
        philosophy: "大自然的搬运工",
        highlights: "中国包装饮用水销量领先品牌",
        desc: "农夫山泉致力于寻找全国范围内最优质的天然水源地。其产品以天然弱碱性为核心竞争力，坚持不添加任何人工矿物质，引领了中国天然饮用水的饮用风潮。",
        icon: "🌿"
    }
];

const tickets = [
    { name: "华山泉水票 (18.9L)", volume: "18.9L", price: 18.0, promo: "买10送4" },
    { name: "珍井一号水票 (18L)", volume: "18L", price: 18.0, promo: "买10送4" },
    { name: "加仑加水票 (17.8L)", volume: "18.0", price: 18.0, promo: "买10送2" },
    { name: "十里方圆水票 (18.9L)", volume: "18.9L", price: 15.0, promo: "买10送10" }
];

const qualityData = [
    { metric: '偏硅酸', value: '35-70 mg/L', limit: '≥ 25 mg/L' },
    { metric: 'PH 值', value: '7.0 - 8.0', limit: '6.5 - 8.5' },
    { metric: '溶解性总固体', value: '200 - 400 mg/L', limit: '≤ 1000 mg/L' },
    { metric: '菌落总数', value: '未检出', limit: '< 100 CFU/mL' },
    { metric: '铜绿假单胞菌', value: '未检出', limit: '0 CFU/250mL' }
];

const faqData = [
    { q: '水票如何使用？', a: '购买水票后，每次送水时只需将水票交给配送师傅即可，无需再次支付现金，方便快捷。' },
    { q: '空桶如何处理？', a: '首次订购18.9L桶装水需执行「空桶循环政策」：1. 支付50元/个按押金，退桶时凭押金单全额退还；2. 若长期使用可选30元/个买断空瓶。' },
    { q: '支持哪些配送区域？', a: '目前覆盖鹤山全境及周边主要乡镇，核心城区承诺1小时内送达。' },
    { q: '什么是「日落原则」？', a: '这是我们的服务核心：所有接到的服务需求，必在当日日落前完成或给出明确答复，绝不推诿。' }
];

const stats = [
    { label: '服务家庭', value: '20,000+', desc: '深耕五邑地区卓越口碑' },
    { label: '累计配送', value: '40万吨', desc: '30年安全配送零事故' },
    { label: '极速送达', value: '一小时', desc: '智能核心调度系统支撑' },
    { label: '诚信之选', value: '23年', desc: '荣誉见证品牌硬核实力' }
];

// ========= 购物车工具函数 =========
function getCart() {
    return wx.getStorageSync('cart') || [];
}

function saveCart(cart) {
    wx.setStorageSync('cart', cart);
}

function addToCart(productId, quantity = 1) {
    const cart = getCart();
    const idx = cart.findIndex(item => item.id === productId);
    let newQty = quantity;
    if (idx >= 0) {
        newQty += cart[idx].quantity;
    }
    return updateQuantity(productId, newQty);
}

function removeFromCart(productId) {
    let cart = getCart();
    cart = cart.filter(item => item.id !== productId);
    saveCart(cart);
    return cart;
}

function updateQuantity(productId, quantity) {
    const cart = getCart();
    const idx = cart.findIndex(item => item.id === productId);
    const product = getProductById(productId);

    if (quantity <= 0) {
        if (idx >= 0) cart.splice(idx, 1);
        saveCart(cart);
        return cart;
    }

    let finalQuantity = quantity;

    // Automatic Bonus Logic
    if (product && product.promoRule) {
        const { buy, free } = product.promoRule;
        // If they are increasing and hit a threshold
        // e.g. reach 10, jump to 14.
        const prevQty = idx >= 0 ? cart[idx].quantity : 0;
        if (quantity > prevQty) {
            // Check if we just crossed a 'buy' threshold
            // Simplified: if current quantity is exactly a multiple of 'buy' (ignoring existing free ones)
            // Actually, we need to know how many 'paid' ones they wanted.
            // Let's assume 'quantity' passed in is the intended total or intended paid?
            // Usually in UI, '-' and '+' change the total display.
            // If they have 14 and click '+', it goes to 15.
            // If they have 9 and click '+', it goes to 10... then JUMP to 14.

            // Calculate how many were free before
            const unit = buy + free;
            const prevBundles = Math.floor(prevQty / unit);
            const prevPaid = prevQty - (prevBundles * free);

            // The new intended 'paid' quantity
            const increment = quantity - prevQty;
            const newPaid = prevPaid + increment;

            const newBundles = Math.floor(newPaid / buy);
            finalQuantity = newPaid + (newBundles * free);
        }
    }

    if (idx >= 0) {
        cart[idx].quantity = finalQuantity;
    } else {
        cart.push({ id: productId, quantity: finalQuantity });
    }
    saveCart(cart);
    return cart;
}

function clearCart() {
    saveCart([]);
}

function getCartCount() {
    const detail = getCartDetail();
    return detail.reduce((sum, item) => sum + item.quantity, 0);
}

function getCartDetail(shippingMethod) {
    const cart = getCart();
    const available = getAvailableProducts();
    const isPickup = shippingMethod === 'pickup';
    return cart.map(item => {
        const product = available.find(p => p.id === item.id);
        let subtotal = 0;
        let unitPrice = 0;
        if (product) {
            unitPrice = (isPickup && product.pickupPrice != null) ? product.pickupPrice : product.price;
            if (product.promoRule) {
                const { buy, free } = product.promoRule;
                const unit = buy + free;
                const bundles = Math.floor(item.quantity / unit);
                const remainder = item.quantity % unit;
                const paidCount = (bundles * buy) + Math.min(remainder, buy);
                subtotal = paidCount * unitPrice;
            } else {
                subtotal = unitPrice * item.quantity;
            }
        }
        return {
            ...item,
            ...product,
            displayPrice: unitPrice,
            subtotal
        };
    }).filter(item => item.name);
}

function getCartTotal(shippingMethod) {
    const detail = getCartDetail(shippingMethod);
    return detail.reduce((sum, item) => sum + item.subtotal, 0);
}

function getAvailableProducts() {
    const storedProducts = wx.getStorageSync('manager_products') || [];
    return products.map(p => {
        const stored = storedProducts.find(sp => sp.id === p.id);
        if (stored) {
            let merged = { ...p, ...stored };
            // Prioritize hardcoded fields to bypass stale cache when code is updated
            merged.name = p.name;
            merged.desc = p.desc;
            if (p.imageUrl && p.imageUrl.startsWith('/images/')) {
                merged.imageUrl = p.imageUrl;
            }
            return merged;
        }
        return p;
    }).filter(p => p.onSale !== false);
}

function getProductById(id) {
    const available = getAvailableProducts();
    return available.find(p => p.id === id);
}

// ====== 配送时段 ======
const deliverySlots = [
    '上午 9:00 - 12:00',
    '下午 14:00 - 17:00',
    '傍晚 17:00 - 20:00'
];

// ====== 地址管理 ======
function getAddresses() {
    return wx.getStorageSync('addresses') || [];
}

function saveAddresses(list) {
    wx.setStorageSync('addresses', list);
}

function addAddress(addr) {
    const list = getAddresses();
    addr.id = Date.now();
    if (list.length === 0) addr.isDefault = true;
    list.push(addr);
    saveAddresses(list);
    return addr;
}

function updateAddress(addr) {
    const list = getAddresses();
    const idx = list.findIndex(a => a.id === addr.id);
    if (idx >= 0) list[idx] = addr;
    saveAddresses(list);
}

function removeAddress(id) {
    let list = getAddresses();
    list = list.filter(a => a.id !== id);
    saveAddresses(list);
}

function setDefaultAddress(id) {
    const list = getAddresses();
    list.forEach(a => { a.isDefault = (a.id === id); });
    saveAddresses(list);
}

function getDefaultAddress() {
    const list = getAddresses();
    return list.find(a => a.isDefault) || list[0] || null;
}

// ====== 订单管理 ======
function getOrders() {
    return wx.getStorageSync('orders') || [];
}

function saveOrders(list) {
    wx.setStorageSync('orders', list);
}

function createOrder(orderData) {
    const orders = getOrders();
    const order = {
        id: Date.now(),
        items: orderData.items,
        address: orderData.address,
        deliverySlot: orderData.deliverySlot,
        remark: orderData.remark || '',
        totalPrice: orderData.totalPrice,
        totalCount: orderData.totalCount,
        payMethod: '到付',
        status: 'pending',
        statusText: '待配送',
        createTime: new Date().toLocaleString('zh-CN')
    };
    orders.unshift(order);
    saveOrders(orders);
    return order;
}

function getOrderById(id) {
    const orders = getOrders();
    return orders.find(o => o.id === id) || null;
}

function updateOrderStatus(id, status, statusText) {
    const orders = getOrders();
    const order = orders.find(o => o.id === id);
    if (order) {
        order.status = status;
        order.statusText = statusText;
        saveOrders(orders);
    }
}

function cancelOrder(id) {
    updateOrderStatus(id, 'cancelled', '已取消');
}

// ====== 水票管理 ======
function getMyTickets() {
    return wx.getStorageSync('myTickets') || [];
}

function saveMyTickets(list) {
    wx.setStorageSync('myTickets', list);
}

function buyTicket(ticketData) {
    const tickets = getMyTickets();
    // Simplified logic: push a summary of purchased tickets
    const purchase = {
        id: Date.now(),
        ticketId: ticketData.id || 0,
        name: ticketData.name,
        volume: ticketData.volume,
        totalBought: ticketData.buyCount,
        usedCount: 0,
        buyTime: new Date().toLocaleString('zh-CN'),
        expireTime: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toLocaleString('zh-CN') // 1 year validity
    };
    tickets.unshift(purchase);
    saveMyTickets(tickets);
    return purchase;
}

module.exports = {
    products,
    brands,
    tickets,
    qualityData,
    faqData,
    stats,
    deliverySlots,
    getCart,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getCartCount,
    getCartDetail,
    getCartTotal,
    getAvailableProducts,
    getProductById,
    getAddresses,
    addAddress,
    updateAddress,
    removeAddress,
    setDefaultAddress,
    getDefaultAddress,
    getOrders,
    createOrder,
    getOrderById,
    updateOrderStatus,
    cancelOrder,
    getMyTickets,
    buyTicket
};

