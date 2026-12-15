<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
    <title>Overlay Lelang Brutal TikTok</title>
    <script src="/socket.io/socket.io.js"></script>
    <style>
        * {
            box-sizing: border-box;
            margin: 0;
            padding: 0;
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
            -webkit-tap-highlight-color: transparent;
        }

        body {
            background-color: transparent;
            color: #ffffff;
            width: 100vw;
            height: 100vh;
            overflow: hidden;
            position: relative;
        }

        /* AREA 1: KOTAK UTAMA */
        .area-1 {
            position: absolute;
            top: 12%;
            left: 24%;
            width: 44%;
            background: rgba(0, 0, 0, 0.52);
            backdrop-filter: blur(4px);
            border: 1.5px solid rgba(255, 255, 255, 0.25);
            border-radius: 12px;
            padding: 8px 10px;
            text-align: center;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.5);
            z-index: 10;
        }

        .judul-lelang {
            font-size: 14px;
            font-weight: 800;
            color: #FFD700;
            text-transform: uppercase;
            text-shadow: 1.5px 1.5px 3px #000000;
            line-height: 1.2;
        }

        .status-ob {
            font-size: 10px;
            font-weight: 700;
            color: #00FFCC;
            background: rgba(0, 0, 0, 0.55);
            display: inline-block;
            padding: 1px 8px;
            border-radius: 12px;
            margin: 3px 0 5px 0;
            text-shadow: 1px 1px 2px #000;
        }

        .last-bid {
            font-size: 13px;
            font-weight: 700;
            color: #FFFFFF;
            background: rgba(255, 255, 255, 0.15);
            padding: 4px 6px;
            border-radius: 6px;
            margin-bottom: 4px;
            text-shadow: 1.5px 1.5px 3px #000;
            word-break: break-word;
        }

        .timer-box {
            font-size: 24px;
            font-weight: 900;
            color: #FFFFFF;
            line-height: 1.1;
            text-shadow: 2px 2px 4px #000000;
        }

        .timer-sniper {
            color: #FF9900;
            font-size: 15px;
            animation: pulse 0.8s infinite;
        }

        .timer-closed {
            color: #FF3B30;
            font-size: 18px;
        }

        @keyframes pulse {
            0% { transform: scale(1); }
            50% { transform: scale(1.06); }
            100% { transform: scale(1); }
        }

        /* AREA 2: REKAP LELANG */
        .area-2 {
            position: absolute;
            top: 12%;
            right: 3%;
            width: 26%;
            height: 44%;
            background: rgba(0, 0, 0, 0.52);
            backdrop-filter: blur(4px);
            border: 1.5px solid rgba(255, 255, 255, 0.25);
            border-radius: 12px;
            padding: 8px;
            display: flex;
            flex-direction: column;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.5);
            z-index: 10;
        }

        .rekap-title {
            font-size: 10px;
            font-weight: 800;
            color: #FFD700;
            text-align: center;
            border-bottom: 1px solid rgba(255,255,255,0.3);
            padding-bottom: 3px;
            margin-bottom: 5px;
            text-shadow: 1px 1px 2px #000;
        }

        .rekap-list {
            flex: 1;
            overflow-y: auto;
            display: flex;
            flex-direction: column;
            gap: 4px;
        }

        .rekap-list::-webkit-scrollbar {
            display: none;
        }

        .rekap-item {
            font-size: 10px;
            font-weight: 700;
            background: rgba(0, 0, 0, 0.5);
            padding: 3px 5px;
            border-radius: 5px;
            display: flex;
            justify-content: space-between;
            text-shadow: 1px 1px 2px #000;
        }

        .rekap-item:first-child {
            background: rgba(255, 215, 0, 0.25);
            border: 1px solid #FFD700;
            color: #FFD700;
        }

        /* AREA 3: TOMBOL KONTROL */
        .area-3 {
            position: absolute;
            top: 58%;
            right: 3%;
            width: 26%;
            background: rgba(0, 0, 0, 0.6);
            backdrop-filter: blur(4px);
            border: 1.5px solid rgba(255, 255, 255, 0.3);
            border-radius: 12px;
            padding: 6px;
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 6px;
            z-index: 50;
            pointer-events: auto;
        }

        .btn-ctrl {
            border: none;
            border-radius: 8px;
            padding: 10px 0;
            font-size: 15px;
            cursor: pointer;
            color: white;
            font-weight: bold;
            touch-action: manipulation;
            user-select: none;
            box-shadow: 0 2px 5px rgba(0,0,0,0.4);
        }

        .btn-ctrl:active { transform: scale(0.92); opacity: 0.85; }
        .btn-start { background: #28a745; }
        .btn-stop { background: #dc3545; }
        .btn-reset { background: #fd7e14; }
        .btn-setting { background: #007bff; }

        /* MODAL MENU SETTING */
        .modal-overlay {
            display: none;
            position: fixed;
            top: 0; left: 0; width: 100%; height: 100%;
            background: rgba(0, 0, 0, 0.82);
            z-index: 999;
            justify-content: center;
            align-items: center;
            padding: 15px;
        }

        .modal-box {
            background: #1e1e24;
            border: 1px solid #444;
            width: 100%;
            max-width: 340px;
            max-height: 90vh;
            overflow-y: auto;
            border-radius: 14px;
            padding: 16px;
            color: white;
        }

        .modal-box h3 {
            margin-bottom: 12px;
            color: #FFD700;
            font-size: 15px;
            text-align: center;
        }

        .tiktok-box {
            background: #2b2b36;
            padding: 10px;
            border-radius: 8px;
            border: 1px solid #444;
            margin-bottom: 12px;
        }

        .tiktok-status {
            font-size: 11px;
            font-weight: bold;
            margin-bottom: 6px;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }

        .status-badge {
            padding: 2px 6px;
            border-radius: 4px;
            background: #dc3545;
            color: white;
        }

        .status-badge.connected { background: #28a745; }
        .status-badge.connecting { background: #fd7e14; }

        .form-group { margin-bottom: 10px; }
        .form-group label { display: block; font-size: 11px; margin-bottom: 3px; color: #ccc; }
        .form-group input[type="text"],
        .form-group input[type="number"] {
            width: 100%;
            padding: 7px 8px;
            border-radius: 6px;
            border: 1px solid #555;
            background: #2b2b36;
            color: white;
            font-size: 12px;
        }

        .form-row { display: flex; gap: 8px; }

        .btn-connect {
            background: #fe2c55;
            color: white;
            border: none;
            padding: 0 12px;
            border-radius: 6px;
            font-size: 12px;
            font-weight: bold;
            cursor: pointer;
            touch-action: manipulation;
        }

        .toggle-row {
            display: flex;
            justify-content: space-between;
            align-items: center;
            background: #2b2b36;
            padding: 8px 10px;
            border-radius: 6px;
            margin-top: 6px;
        }

        .toggle-row span { font-size: 11px; font-weight: 600; }

        .modal-actions { display: flex; gap: 8px; margin-top: 14px; }

        .btn-save {
            flex: 1;
            background: #28a745;
            color: white;
            border: none;
            padding: 10px;
            border-radius: 8px;
            font-weight: bold;
            font-size: 13px;
            cursor: pointer;
            touch-action: manipulation;
        }

        .btn-close {
            background: #555;
            color: white;
            border: none;
            padding: 10px 14px;
            border-radius: 8px;
            font-size: 13px;
            cursor: pointer;
            touch-action: manipulation;
        }
    </style>
</head>
<body>

    <div class="area-1">
        <div class="judul-lelang" id="ui-judul">Lelang Brutal</div>
        <div class="status-ob" id="ui-obnb">OB10 / NB5</div>
        <div class="last-bid" id="ui-lastbid">Belum ada bid</div>
        <div class="timer-box" id="ui-timer">30</div>
    </div>

    <div class="area-2">
        <div class="rekap-title">REKAP BID</div>
        <div class="rekap-list" id="ui-rekap"></div>
    </div>

    <div class="area-3">
        <button type="button" class="btn-ctrl btn-start" id="btn-start">▶️</button>
        <button type="button" class="btn-ctrl btn-stop" id="btn-stop">⏸️</button>
        <button type="button" class="btn-ctrl btn-reset" id="btn-reset">🔄</button>
        <button type="button" class="btn-ctrl btn-setting" id="btn-setting">⚙️</button>
    </div>

    <div class="modal-overlay" id="setting-modal">
        <div class="modal-box">
            <h3>⚙️ Pengaturan Lelang</h3>
            
            <div class="tiktok-box">
                <div class="tiktok-status">
                    <span>Akun TikTok Live</span>
                    <span class="status-badge" id="tt-badge">Terputus</span>
                </div>
                <div class="form-row">
                    <input type="text" id="set-username" placeholder="Username TikTok (tanpa @)">
                    <button type="button" class="btn-connect" id="btn-connect">Hubungkan</button>
                </div>
            </div>

            <div class="form-group">
                <label>A. Judul Lelang</label>
                <input type="text" id="set-judul" value="Lelang Brutal">
            </div>

            <div class="form-row">
                <div class="form-group" style="flex:1;">
                    <label>B. OB (Open Bid)</label>
                    <input type="number" id="set-ob" value="10">
                </div>
                <div class="form-group" style="flex:1;">
                    <label>NB (0 = Bebas)</label>
                    <input type="number" id="set-nb" value="5">
                </div>
            </div>

            <div class="form-row">
                <div class="form-group" style="flex:1;">
                    <label>C. Timer Utama (dtk)</label>
                    <input type="number" id="set-timer" value="30">
                </div>
                <div class="form-group" style="flex:1;">
                    <label>Waktu Sniper (dtk)</label>
                    <input type="number" id="set-sniper" value="10">
                </div>
            </div>

            <div class="toggle-row">
                <span>D. No Bid No Sniper</span>
                <input type="checkbox" id="set-nobid" style="width:18px; height:18px;">
            </div>

            <div class="modal-actions">
                <button type="button" class="btn-close" id="btn-close">Batal</button>
                <button type="button" class="btn-save" id="btn-save">Simpan</button>
            </div>
        </div>
    </div>

    <script>
        if (typeof io === 'undefined') {
            alert("ERROR: Server Node.js belum aktif! Pastikan aplikasi sudah di-Start di cPanel.");
        }

        const socket = typeof io !== 'undefined' ? io() : { on: () => {}, emit: () => {} };

        let config = {
            judul: "Lelang Brutal",
            ob: 10,
            nb: 5,
            mainTime: 30,
            sniperTime: 10,
            noBidNoSniper: false
        };

        let state = {
            status: 'IDLE',
            timeLeft: config.mainTime,
            interval: null,
            highestBid: 0,
            highestBidder: '',
            rekap: []
        };

        function updateDisplay() {
            document.getElementById('ui-judul').innerText = config.judul;
            const nbText = config.nb == 0 ? 'NB BEBAS' : `NB${config.nb}`;
            document.getElementById('ui-obnb').innerText = `OB${config.ob} / ${nbText}`;

            const lastBidEl = document.getElementById('ui-lastbid');
            if (state.highestBid > 0) {
                lastBidEl.innerText = `${state.highestBidder} ${state.highestBid}`;
            } else {
                lastBidEl.innerText = `Start OB ${config.ob}`;
            }

            const timerEl = document.getElementById('ui-timer');
            timerEl.className = 'timer-box';

            if (state.status === 'IDLE' || state.status === 'MAIN') {
                timerEl.innerText = state.timeLeft;
            } else if (state.status === 'SNIPER') {
                timerEl.classList.add('timer-sniper');
                timerEl.innerHTML = `Sniper Time<br><span style="font-size:20px">${state.timeLeft}</span>`;
            } else if (state.status === 'CLOSED') {
                timerEl.classList.add('timer-closed');
                timerEl.innerText = '(CLOSED)';
            }

            const rekapEl = document.getElementById('ui-rekap');
            rekapEl.innerHTML = '';
            state.rekap.forEach(item => {
                const div = document.createElement('div');
                div.className = 'rekap-item';
                div.innerHTML = `<span>${item.nama}</span><span>${item.nominal}</span>`;
                rekapEl.appendChild(div);
            });
        }

        function startAuction() {
            if (state.status === 'CLOSED') return;
            if (state.interval) clearInterval(state.interval);
            if (state.status === 'IDLE') state.status = 'MAIN';

            state.interval = setInterval(() => {
                if (state.timeLeft > 0) {
                    state.timeLeft--;
                } else {
                    if (state.status === 'MAIN') {
                        state.status = 'SNIPER';
                        state.timeLeft = config.sniperTime;
                    } else if (state.status === 'SNIPER') {
                        state.status = 'CLOSED';
                        clearInterval(state.interval);
                    }
                }
                updateDisplay();
            }, 1000);
            updateDisplay();
        }

        function stopAuction() {
            if (state.interval) clearInterval(state.interval);
        }

        function resetAuction() {
            stopAuction();
            state.status = 'IDLE';
            state.timeLeft = config.mainTime;
            state.highestBid = 0;
            state.highestBidder = '';
            state.rekap = [];
            updateDisplay();
        }

        function processBid(username, amount) {
            if (state.status !== 'MAIN' && state.status !== 'SNIPER') return;
            if (state.status === 'SNIPER' && config.noBidNoSniper) {
                const pernahBid = state.rekap.some(item => item.nama === username);
                if (!pernahBid) return;
            }

            if (state.highestBid === 0) {
                if (amount < config.ob) return;
            } else {
                if (config.nb == 0) {
                    if (amount <= state.highestBid) return;
                } else {
                    if (amount < state.highestBid + config.nb) return;
                }
            }

            state.highestBid = amount;
            state.highestBidder = username;

            const existingIndex = state.rekap.findIndex(item => item.nama === username);
            if (existingIndex > -1) {
                state.rekap[existingIndex].nominal = amount;
            } else {
                state.rekap.push({ nama: username, nominal: amount });
            }
            state.rekap.sort((a, b) => b.nominal - a.nominal);

            if (state.status === 'SNIPER') {
                state.timeLeft = config.sniperTime;
            }
            updateDisplay();
        }

        document.getElementById('btn-start').addEventListener('click', startAuction);
        document.getElementById('btn-stop').addEventListener('click', stopAuction);
        document.getElementById('btn-reset').addEventListener('click', resetAuction);

        document.getElementById('btn-setting').addEventListener('click', () => {
            document.getElementById('set-judul').value = config.judul;
            document.getElementById('set-ob').value = config.ob;
            document.getElementById('set-nb').value = config.nb;
            document.getElementById('set-timer').value = config.mainTime;
            document.getElementById('set-sniper').value = config.sniperTime;
            document.getElementById('set-nobid').checked = config.noBidNoSniper;
            document.getElementById('setting-modal').style.display = 'flex';
        });

        document.getElementById('btn-close').addEventListener('click', () => {
            document.getElementById('setting-modal').style.display = 'none';
        });

        document.getElementById('btn-save').addEventListener('click', () => {
            config.judul = document.getElementById('set-judul').value || "Lelang Brutal";
            config.ob = parseInt(document.getElementById('set-ob').value, 10) || 10;
            config.nb = parseInt(document.getElementById('set-nb').value, 10) || 0;
            config.mainTime = parseInt(document.getElementById('set-timer').value, 10) || 30;
            config.sniperTime = parseInt(document.getElementById('set-sniper').value, 10) || 10;
            config.noBidNoSniper = document.getElementById('set-nobid').checked;
            document.getElementById('setting-modal').style.display = 'none';
            resetAuction();
        });

        document.getElementById('btn-connect').addEventListener('click', () => {
            const username = document.getElementById('set-username').value.trim().replace('@', '');
            if (!username) return;
            const badge = document.getElementById('tt-badge');
            badge.className = 'status-badge connecting';
            badge.innerText = 'Menghubungkan...';
            socket.emit('setUniqueId', username);
        });

        socket.on('serverStatus', (msg) => {
            document.getElementById('tt-badge').innerText = msg;
        });

        socket.on('tiktokConnected', () => {
            const badge = document.getElementById('tt-badge');
            badge.className = 'status-badge connected';
            badge.innerText = 'Terhubung';
        });

        socket.on('tiktokDisconnected', (reason) => {
            const badge = document.getElementById('tt-badge');
            badge.className = 'status-badge';
            badge.innerText = 'Terputus';
            if (reason) alert("Info TikTok: " + reason);
        });

        socket.on('chat', (data) => {
            const match = data.comment.match(/\d+/);
            if (match) {
                const nominal = parseInt(match[0], 10);
                processBid(data.uniqueId, nominal);
            }
        });

        updateDisplay();
    </script>
</body>
</html>