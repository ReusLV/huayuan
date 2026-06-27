// pages/calculator/calculator.js
const data = require('../../utils/data');
const app = getApp();

const scenes = [
    { people: 1, intake: 1.5, frequency: 0, product: 0 },
    { people: 4, intake: 2, frequency: 1, product: 0 },
    { people: 15, intake: 1.2, frequency: 2, product: 0 },
    { people: 50, intake: 1.5, frequency: 3, product: 0 }
];

Page({
    data: {
        people: 10,
        intake: 1.5,
        productIndex: 0,
        productNames: [],
        frequencyIndex: 1,
        frequencyOptions: [
            { label: '每周 1 次', value: 1 },
            { label: '每周 2 次', value: 2 },
            { label: '每周 3 次', value: 3 },
            { label: '每工作日配送', value: 5 }
        ],
        activeScene: -1,
        showResult: false,
        selectedProduct: null,
        perDelivery: 0,
        monthlyBuckets: 0,
        monthlyCost: 0,
        monthlyLiters: 0,
        discountCost: 0,
        unitLabel: '桶',
        darkMode: false
    },

    onLoad() {
        const productNames = data.products.map(p => `${p.name} - ¥${p.price}`);
        this.setData({ productNames });
    },

    onShow() {
        this.setData({ darkMode: app.getDarkMode() });
    },

    selectScene(e) {
        const index = parseInt(e.currentTarget.dataset.index);
        const scene = scenes[index];
        this.setData({
            people: scene.people,
            intake: scene.intake,
            frequencyIndex: scene.frequency,
            productIndex: scene.product,
            activeScene: index
        });
        this.calculate();
    },

    onPeopleInput(e) {
        this.setData({ people: parseInt(e.detail.value) || 0, activeScene: -1 });
    },

    onIntakeInput(e) {
        this.setData({ intake: parseFloat(e.detail.value) || 0, activeScene: -1 });
    },

    onProductChange(e) {
        this.setData({ productIndex: parseInt(e.detail.value), activeScene: -1 });
    },

    onFrequencyChange(e) {
        this.setData({ frequencyIndex: parseInt(e.detail.value), activeScene: -1 });
    },

    calculate() {
        const { people, intake, productIndex, frequencyIndex, frequencyOptions } = this.data;
        if (!people || !intake) {
            wx.showToast({ title: '请填写完整信息', icon: 'none' });
            return;
        }

        const selectedProduct = data.products[productIndex];
        const weekly = frequencyOptions[frequencyIndex].value;

        const volMatch = selectedProduct.name.match(/(\d+\.?\d*)L/);
        const unitVolume = volMatch ? parseFloat(volMatch[1]) : 18.9;

        const dailyTotalLiters = people * intake;
        const dailyBuckets = dailyTotalLiters / unitVolume;
        const perDelivery = Math.ceil((dailyBuckets * 7) / weekly);
        const monthlyBuckets = Math.round(dailyBuckets * 30);
        const monthlyCost = (monthlyBuckets * selectedProduct.price).toFixed(0);
        const monthlyLiters = (dailyTotalLiters * 30).toFixed(0);
        const discountCost = (monthlyBuckets * selectedProduct.price * 0.8).toFixed(0);
        const unitLabel = (selectedProduct.name.includes('支') || selectedProduct.name.includes('箱')) ? '箱' : '桶';

        this.setData({
            showResult: true,
            selectedProduct,
            perDelivery,
            monthlyBuckets,
            monthlyCost,
            monthlyLiters,
            discountCost,
            unitLabel
        });
    }
});
