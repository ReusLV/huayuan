// utils/audio.js
/**
 * Centralized audio and tactile feedback utility.
 */

const audioContext = wx.createInnerAudioContext();

// Map of notification types to audio sources (Mock URLs for now)
const sources = {
    'new_order': 'https://assets.mixkit.co/active_storage/sfx/2869/2869-preview.mp3', // Representative ding
    'new_task': 'https://assets.mixkit.co/active_storage/sfx/2358/2358-preview.mp3'
};

function playNotification(type = 'new_order') {
    // 1. Play Sound
    audioContext.src = sources[type] || sources.new_order;
    audioContext.play();

    // 2. Vibrate
    wx.vibrateLong({
        success: () => console.log('Tactile feedback triggered'),
        fail: (err) => console.log('Vibration failed', err)
    });

    // 3. Optional: Descriptive Toast if audio fails or as reinforcement
    const msg = type === 'new_order' ? '您有新的订单，请及时处理' : '您有新的配送任务';
    console.log(`[VOICE BROADCAST]: ${msg}`);
}

module.exports = {
    playNotification
};
