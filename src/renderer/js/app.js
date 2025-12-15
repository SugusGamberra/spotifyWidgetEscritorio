const { ipcRenderer, shell } = require('electron');

// elementos ui
const card = document.getElementById('card');
// vistas
const settingsView = document.getElementById('settings-view');
const loginView = document.getElementById('login-view');
const playerView = document.getElementById('player-view');
// inputs config
const clientIdInput = document.getElementById('client-id');
const clientSecretInput = document.getElementById('client-secret');
const saveCredsBtn = document.getElementById('save-creds-btn');
const settingsToggleBtn = document.getElementById('settings-toggle-btn');
// elementos reproductor
const trackTitle = document.getElementById('track-title');
const artistName = document.getElementById('artist-name');
const albumArt = document.getElementById('album-art');
const playBtn = document.getElementById('play-btn');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const loginBtn = document.getElementById('login-btn');
const openBtn = document.getElementById('open-spotify');
const closeBtn = document.getElementById('close-btn');

let isConnected = false;

// gestion de config

// cargar config al inicio (credenciales)
async function cargarConfig() {
    const creds = await ipcRenderer.invoke('get-api-creds');
    if (creds) {
        clientIdInput.value = creds.clientId || '';
        clientSecretInput.value = creds.clientSecret || '';
    } else {
        // mostrar ajustes si noi hay creds
        toggleSettings(true);
    }
}
cargarConfig();

// boton guardar
saveCredsBtn.addEventListener('click', async () => {
    const creds = {
        clientId: clientIdInput.value.trim(),
        clientSecret: clientSecretInput.value.trim()
    };
    
    if(!creds.clientId || !creds.clientSecret) {
        alert("¡Faltan datos, chatito!");
        return;
    }

    await ipcRenderer.invoke('save-api-creds', creds);
    toggleSettings(false);
    alert("¡Configuración guardada! Ahora intenta conectar.");
});

// boton toggle ajustes
settingsToggleBtn.addEventListener('click', () => {
    const estaVisible = settingsView.style.display === 'block';
    toggleSettings(!estaVisible);
});

function toggleSettings(show) {
    if (show) {
        settingsView.style.display = 'block';
        loginView.style.display = 'none';
        playerView.style.display = 'none';
    } else {
        settingsView.style.display = 'none';
        // si hay conexion mostrar player, si no login
        if (isConnected) playerView.style.display = 'block';
        else loginView.style.display = 'block';
    }
}

// login y player

closeBtn.addEventListener('click', () => ipcRenderer.send('close-app'));

loginBtn.addEventListener('click', async () => {
    loginBtn.textContent = 'Autenticando...';
    try {
        const result = await ipcRenderer.invoke('login-spotify');
        
        if (result === 'NO_CREDS') {
            alert("Primero configura tus claves en la ruedita ⚙️");
            toggleSettings(true);
            loginBtn.textContent = 'Conectar Spotify';
        } else if (result) {
            isConnected = true;
            loginView.style.display = 'none';
            playerView.style.display = 'block';
            actualizarInfoCancion();
        } else {
            loginBtn.textContent = 'Fallo de conexión';
        }
    } catch (e) {
        loginBtn.textContent = 'Error ❌';
    }
});

// controles play pause next
playBtn.addEventListener('click', async () => {
    const estado = await ipcRenderer.invoke('get-song'); 
    if (estado && estado.isPlaying) await ipcRenderer.invoke('control-pause');
    else await ipcRenderer.invoke('control-play');
    setTimeout(actualizarInfoCancion, 500);
});
nextBtn.addEventListener('click', async () => { await ipcRenderer.invoke('control-next'); setTimeout(actualizarInfoCancion, 500); });
prevBtn.addEventListener('click', async () => { await ipcRenderer.invoke('control-prev'); setTimeout(actualizarInfoCancion, 500); });
openBtn.addEventListener('click', (e) => { e.preventDefault(); if(openBtn.href) shell.openExternal(openBtn.href); });

// loop actualizar info
async function actualizarInfoCancion() {
    if (!isConnected) return;
    const data = await ipcRenderer.invoke('get-song');

    if (data && !data.error) {
        trackTitle.innerText = data.title || 'Nada sonando';
        artistName.innerText = data.artist || '...';
        
        // gestion de imagen
        if (data.albumArt) { 
            albumArt.src = data.albumArt; 
        } else {
            // si no hay musica poner imagen
            albumArt.src = 'cinnamusic.png';
        }
        albumArt.style.display = 'block';
        
        if (data.isPlaying) playBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
        else playBtn.innerHTML = '<i class="fa-solid fa-play"></i>';
        
        if (data.url) openBtn.href = data.url;
    } else if (data && (data.error === 'NEED_LOGIN' || data.error === 'NO_CREDS')) {
        isConnected = false;
        loginView.style.display = 'block';
        playerView.style.display = 'none';
    }
}


// efecto glow

document.addEventListener('pointermove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const px = Math.min(Math.max((x / rect.width) * 100, 0), 100);
    const py = Math.min(Math.max((y / rect.height) * 100, 0), 100);
    
    // angulo distancia y borde
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const dx = x - centerX;
    const dy = y - centerY;
    
    let angle = Math.atan2(dy, dx) * (180 / Math.PI) + 90;
    if (angle < 0) angle += 360;
    
    const distX = Math.abs(dx) / centerX;
    const distY = Math.abs(dy) / centerY;
    const edgeDist = Math.max(distX, distY);

    // variables css
    card.style.setProperty('--pointer-x', `${px.toFixed(2)}%`);
    card.style.setProperty('--pointer-y', `${py.toFixed(2)}%`);
    card.style.setProperty('--pointer-deg', `${angle.toFixed(2)}deg`);
    card.style.setProperty('--pointer-d', `${(edgeDist * 120).toFixed(2)}`);
});

document.addEventListener('pointerleave', () => {
    card.style.setProperty('--pointer-d', '0');
});