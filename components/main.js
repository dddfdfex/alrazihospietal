const { app, BrowserWindow } = require('electron');
const path = require('path');

function createWindow() {
  // إنشاء نافذة المتصفح
  const win = new BrowserWindow({
    width: 1280,
    height: 800,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false
    },
    // يمكنك إضافة أيقونة هنا
    // icon: path.join(__dirname, '../public/logo.png')
  });

  // إخفاء شريط القوائم الافتراضي ليبدو كتطبيق سطح مكتب
  win.setMenuBarVisibility(false);

  // التحقق من بيئة التشغيل (تطوير أم إنتاج)
  const isDev = !app.isPackaged;

  if (isDev) {
    // في وضع التطوير: تحميل من السيرفر المحلي (تأكد من رقم المنفذ، هنا افترضنا 5173 لـ Vite)
    win.loadURL('http://localhost:5173');
  } else {
    // في وضع الإنتاج (بعد بناء التطبيق): تحميل ملف index.html
    // ملاحظة: تأكد أن مجلد البناء هو 'dist' (لـ Vite) أو 'build' (لـ CRA)
    win.loadFile(path.join(__dirname, '../dist/index.html'));
  }
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});