const { ipcRenderer } = require('electron');

function updateClock() {
    const now = new Date();
    
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
    
    const timeString = `${hours}:${minutes}:${seconds}`;
    
    document.getElementById('time').textContent = timeString;
}

// テーマ更新を受信
ipcRenderer.on('theme-updated', (event, shouldUseDarkColors) => {
    document.body.className = shouldUseDarkColors ? 'dark' : 'light';
});

updateClock();

setInterval(updateClock, 1000);