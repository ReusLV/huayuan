// pages/manager/data/data.js
const app = getApp();

Page({
    data: {
        darkMode: false,
        chartData: [
            { day: '周一', val: '¥480', height: 40 },
            { day: '周二', val: '¥520', height: 50 },
            { day: '周三', val: '¥390', height: 30 },
            { day: '周四', val: '¥610', height: 65 },
            { day: '周五', val: '¥780', height: 85 },
            { day: '周六', val: '¥920', height: 100 },
            { day: '周日', val: '¥850', height: 90 },
        ],
        topProducts: [
            { name: '华山泉桶装水 (18.9L)', sales: 125 },
            { name: '鼎湖山泉桶装水 (18.9L)', sales: 98 },
            { name: '农夫山泉饮用天然水 (4L)', sales: 76 }
        ]
    },

    onShow() {
        if (app.globalData.role !== 'manager') {
            wx.navigateBack();
            return;
        }

        this.setData({ darkMode: app.getDarkMode() });
    }
});
