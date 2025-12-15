const { app, BrowserWindow, ipcMain, screen } = require('electron');
const path = require('path');
const fs = require('fs');
const Store = require('electron-store');
const pug = require('pug');

// gestion inteligente del env
let envPath;
if (app.isPackaged) {
    envPath = path.join(app.getPath('userData'), '.env');
} else {
    envPath = path.join(__dirname, '../.env');
}
require('dotenv').config({ path: envPath });

// importar servicio (protegido)
let spotifyService;
try {
    spotifyService = require('./services/spotifyService');
} catch (e) {
    console.error("[ERROR] No se pudo cargar spotifyService:", e);
}

app.disableHardwareAcceleration();

const store = new Store();
let mainWindow;

function createWindow() {
    // para compilar pug en dev
    if (!app.isPackaged) {
        try {
            const pugPath = path.join(__dirname, 'renderer/index.pug');
            const htmlPath = path.join(__dirname, 'renderer/index.html');
            
            if (!fs.existsSync(pugPath)) throw new Error(`No encuentro el archivo PUG en: ${pugPath}`);
            
            const compiledFunction = pug.compileFile(pugPath);
            const html = compiledFunction();
            fs.writeFileSync(htmlPath, html);
        } catch (e) {
            console.error("[ERROR CRÍTICO] Fallo al compilar PUG:", e);
        }
    }

    try {
        const widgetWidth = 450;
        const widgetHeight = 650;
        const bounds = store.get('bounds', { x: 100, y: 100, width: widgetWidth, height: widgetHeight });

        mainWindow = new BrowserWindow({
            x: bounds.x,
            y: bounds.y,
            width: widgetWidth,
            height: widgetHeight,
            frame: false,
            transparent: true,
            skipTaskbar: true,
            backgroundColor: '#00000000',
            hasShadow: false,
            resizable: false,
            webPreferences: {
                nodeIntegration: true,
                contextIsolation: false
            }
        });

        const htmlToLoad = path.join(__dirname, 'renderer/index.html');
            
        mainWindow.loadFile(htmlToLoad);

        mainWindow.on('ready-to-show', () => {
            mainWindow.show();
        });

        // guardar posicion al mover
        mainWindow.on('moved', () => {
            if (mainWindow) store.set('bounds', mainWindow.getBounds());
        });

    } catch (e) {
        console.error("[ERROR CRÍTICO] Fallo al crear BrowserWindow:", e);
    }
}

// ipc handlers

// guardar credenciales q vienen del formulario
ipcMain.handle('save-api-creds', (event, creds) => {
    store.set('apiCreds', creds);
    return true;
});

//leer credenciales guardadas
ipcMain.handle('get-api-creds', () => {
    return store.get('apiCreds', null);
});

// login spotify
ipcMain.handle('login-spotify', async () => {
    if (spotifyService) return await spotifyService.startLogin();
    return null;
});

// obtener cancion actual
ipcMain.handle('get-song', async () => {
    if (spotifyService) return await spotifyService.getNowPlaying();
    return {};
});

// controles
ipcMain.on('close-app', () => app.quit());

app.whenReady().then(() => {
    createWindow();
});

app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') app.quit();
});

ipcMain.handle('control-play', async () => {
    if (spotifyService) await spotifyService.play();
});

ipcMain.handle('control-pause', async () => {
    if (spotifyService) await spotifyService.pause();
});

ipcMain.handle('control-next', async () => {
    if (spotifyService) await spotifyService.next();
});

ipcMain.handle('control-prev', async () => {
    if (spotifyService) await spotifyService.previous();
});

/*ipcMain.handle('get-spotify-token', () => {
    if (spotifyService) return spotifyService.getToken();
    return null;
});*/