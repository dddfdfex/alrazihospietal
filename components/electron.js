const { app, BrowserWindow } = require('electron');
const path = require('path');

function createWindow() {
  // إعداد نافذة التطبيق الرئيسية
  const win = new BrowserWindow({
    width: 1280,
    height: 800,
    title: "نظام جرد مستشفى الرازي",
    // icon: path.join(__dirname, 'favicon.ico'), // يمكن تفعيل هذا السطر إذا كان لديك أيقونة
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false,
    },
  });

  // إخفاء شريط القوائم العلوي ليبدو كتطبيق احترافي
  win.setMenuBarVisibility(false);

  // التحقق مما إذا كان التطبيق في وضع التطوير أم الإنتاج
  const isDev = !app.isPackaged;

  // تحميل التطبيق
  // في وضع التطوير (Dev) يحمل من السيرفر المحلي
  // في وضع الإنتاج (Prod) يحمل الملفات المبنية (build/index.html)
  win.loadURL(
    isDev
      ? 'http://localhost:3000'
      : `file://${path.join(__dirname, '../build/index.html')}`
  );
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