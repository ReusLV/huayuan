// pages/feedback/feedback.js
const app = getApp();

Page({
    data: {
        types: ['商品问题', '配送服务', '水票相关', 'APP使用', '其他建议'],
        typeIndex: 0,
        content: '',
        images: [],
        phone: '',
        darkMode: false
    },

    onShow() {
        this.setData({ darkMode: app.getDarkMode() });
    },

    onTypeChange(e) {
        this.setData({ typeIndex: e.detail.value });
    },

    onInput(e) {
        this.setData({ content: e.detail.value });
    },

    onPhoneInput(e) {
        this.setData({ phone: e.detail.value });
    },

    chooseImage() {
        const currentCount = this.data.images.length;
        wx.chooseMedia({
            count: 3 - currentCount,
            mediaType: ['image'],
            sourceType: ['album', 'camera'],
            success: (res) => {
                const tempFiles = res.tempFiles.map(f => f.tempFilePath);
                this.setData({
                    images: [...this.data.images, ...tempFiles]
                });
            }
        });
    },

    previewImage(e) {
        const url = e.currentTarget.dataset.url;
        wx.previewImage({
            current: url,
            urls: this.data.images
        });
    },

    deleteImage(e) {
        const index = e.currentTarget.dataset.index;
        const images = this.data.images;
        images.splice(index, 1);
        this.setData({ images });
    },

    submitFeedback() {
        const { content, phone } = this.data;

        if (!content.trim()) {
            wx.showToast({ title: '请输入反馈内容', icon: 'none' });
            return;
        }

        if (phone && phone.length < 7) {
            wx.showToast({ title: '请输入正确的联系电话', icon: 'none' });
            return;
        }

        wx.showLoading({ title: '提交中...' });

        // Simulate API call for feedback upload
        setTimeout(() => {
            wx.hideLoading();
            wx.showModal({
                title: '提交成功 ✅',
                content: '感谢您的反馈！我们会尽快核实并处理。',
                showCancel: false,
                success: () => {
                    wx.navigateBack();
                }
            });
        }, 1500);
    }
});
