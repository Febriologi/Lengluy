const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const { WebcastPushConnection } = require('tiktok-live-connector');
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
    cors: { origin: "*" }
});

// Sajikan file statis dari folder public (tempat index.html berada)
app.use(express.static(path.join(__dirname, 'public')));

let tiktokConnection = null;

io.on('connection', (socket) => {
    console.log('[Server] Overlay terhubung:', socket.id);

    // Fungsi untuk menghubungkan ke room TikTok Live
    const connectToTikTok = (uniqueId) => {
        if (!uniqueId) return;

        // Putuskan koneksi lama jika ganti username
        if (tiktokConnection) {
            try {
                tiktokConnection.disconnect();
            } catch (e) {}
            tiktokConnection = null;
        }

        console.log(`[TikTok] Mencoba terhubung ke @${uniqueId}...`);
        tiktokConnection = new WebcastPushConnection(uniqueId, {
            processInitialData: false,
            enableExtendedGiftInfo: false,
            enableWebsocketUpgrade: true,
            requestPollingIntervalMs: 2000
        });

        tiktokConnection.connect()
            .then((state) => {
                console.log(`[TikTok] Berhasil terhubung ke Room ID: ${state.roomId}`);
                io.emit('tiktokConnected', state);
            })
            .catch((err) => {
                console.error('[TikTok] Gagal terhubung:', err.message || err);
                io.emit('tiktokDisconnected', err.message || 'Gagal terhubung. Pastikan akun sedang LIVE.');
            });

        // Teruskan komentar penonton ke overlay
        tiktokConnection.on('chat', (data) => {
            io.emit('chat', {
                uniqueId: data.uniqueId,
                nickname: data.nickname,
                comment: data.comment
            });
        });

        // Deteksi jika live berakhir atau terputus
        tiktokConnection.on('streamEnd', () => {
            console.log('[TikTok] Live stream berakhir.');
            io.emit('tiktokDisconnected', 'Live telah berakhir');
        });

        tiktokConnection.on('disconnected', () => {
            console.log('[TikTok] Koneksi terputus.');
            io.emit('tiktokDisconnected', 'Koneksi terputus');
        });

        tiktokConnection.on('error', (err) => {
            console.error('[TikTok] Error:', err);
        });
    };

    // Dengarkan perintah dari tombol "Hubungkan" di menu Setting
    socket.on('setUniqueId', connectToTikTok);
    socket.on('connectTikTok', connectToTikTok);
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
    console.log(`==================================================`);
    console.log(`Server Lelang Brutal berjalan di: http://localhost:${PORT}`);
    console.log(`==================================================`);
});
