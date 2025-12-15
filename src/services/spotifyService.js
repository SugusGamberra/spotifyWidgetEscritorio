const SpotifyWebApi = require('spotify-web-api-node');
const http = require('http');
const Store = require('electron-store');
const { shell } = require('electron');

const store = new Store();
const spotifyApi = new SpotifyWebApi();

// config inicial
cargarCredencialesYTokens();

function cargarCredencialesYTokens() {
    // cargar creds
    const creds = store.get('apiCreds');
    if (creds && creds.clientId && creds.clientSecret) {
        spotifyApi.setClientId(creds.clientId);
        spotifyApi.setClientSecret(creds.clientSecret);
        spotifyApi.setRedirectURI('http://127.0.0.1:9999/callback');
    }

    // cargar tokens
    const tokens = store.get('spotifyTokens');
    if (tokens) {
        if (tokens.accessToken) spotifyApi.setAccessToken(tokens.accessToken);
        if (tokens.refreshToken) spotifyApi.setRefreshToken(tokens.refreshToken);
    }
}

function configurarApi() {
    // verificar id y secret
    return (spotifyApi.getClientId() && spotifyApi.getClientSecret());
}

// logica de refresco

async function renovarToken() {
    try {
        const data = await spotifyApi.refreshAccessToken();
        const newAccessToken = data.body['access_token'];
        const newRefreshToken = data.body['refresh_token'] || store.get('spotifyTokens.refreshToken');

        spotifyApi.setAccessToken(newAccessToken);
        if (data.body['refresh_token']) {
            spotifyApi.setRefreshToken(newRefreshToken);
        }

        store.set('spotifyTokens', {
            accessToken: newAccessToken,
            refreshToken: newRefreshToken
        });

        console.log("Token renovado espiritualmente.");
        return true;
    } catch (error) {
        console.error("Error renovando token:", error);
        return false;
    }
}

// funcion x si falla por auth, refresca y reintenta
async function ejecutarConReintento(callback) {
    if (!configurarApi()) {
        cargarCredencialesYTokens();
        if (!configurarApi()) return { error: 'NO_CREDS' };
    }

    try {
        return await callback();
    } catch (error) {
        if (error.statusCode === 401) {
            const renovado = await renovarToken();
            if (renovado) {
                try {
                    return await callback();
                } catch (retryError) {
                    return { error: 'NEED_LOGIN' }; 
                }
            }
        }
        return { error: 'NEED_LOGIN' };
    }
}

// funciones login

async function startLogin() {
    cargarCredencialesYTokens();
    if (!configurarApi()) {
        console.log("Faltan credenciales API");
        return 'NO_CREDS';
    }

    const scopes = ['user-read-playback-state', 'user-modify-playback-state', 'user-read-currently-playing'];
    const authorizeURL = spotifyApi.createAuthorizeURL(scopes);
    
    return new Promise((resolve, reject) => {
        const server = http.createServer(async (req, res) => {
            try {
                if (req.url.startsWith('/callback')) {
                    const urlParams = new URLSearchParams(req.url.split('?')[1]);
                    const code = urlParams.get('code');
                    
                    if (code) {
                        const data = await spotifyApi.authorizationCodeGrant(code);
                        
                        store.set('spotifyTokens', { 
                            accessToken: data.body['access_token'], 
                            refreshToken: data.body['refresh_token'] 
                        });
                        
                        spotifyApi.setAccessToken(data.body['access_token']);
                        spotifyApi.setRefreshToken(data.body['refresh_token']);
                        
                        res.end('<script>window.close();</script><h1>Conectado! Cierra esta ventana.</h1>');
                        server.close();
                        resolve(data.body['access_token']);
                    }
                }
            } catch (error) {
                resolve(null);
            }
        });
        server.listen(9999, () => shell.openExternal(authorizeURL));
    });
}

async function getNowPlaying() {
    return await ejecutarConReintento(async () => {
        const data = await spotifyApi.getMyCurrentPlayingTrack();
        if (data.body && data.body.item) {
            return {
                isPlaying: data.body.is_playing,
                title: data.body.item.name,
                artist: data.body.item.artists[0].name,
                albumArt: data.body.item.album.images[0].url,
                url: data.body.item.external_urls.spotify
            };
        }
        return { isPlaying: false };
    });
}

// controles
async function play() { 
    return await ejecutarConReintento(async () => await spotifyApi.play()); 
}

async function pause() { 
    return await ejecutarConReintento(async () => await spotifyApi.pause()); 
}

async function next() { 
    return await ejecutarConReintento(async () => await spotifyApi.skipToNext()); 
}

async function previous() { 
    return await ejecutarConReintento(async () => await spotifyApi.skipToPrevious()); 
}

module.exports = { startLogin, getNowPlaying, play, pause, next, previous };