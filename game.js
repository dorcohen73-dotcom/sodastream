/**
 * SodaStream Tycoon - Game Engine (Real Global Leaderboard & Live Online Sync)
 * מנוע המשחק - סודהסטרים טייקון (נתוני אמת אונליין בלבד)
 */

const GLOBAL_LEADERBOARD_API = 'https://jsonblob.com/api/jsonBlob/019fa44b-60c4-78fa-ac6b-cdcf71258d65';

class GameAudioEngine {
    constructor() {
        this.ctx = null;
    }

    init() {
        try {
            if (!this.ctx) {
                this.ctx = new (window.AudioContext || window.webkitAudioContext)();
            }
            if (this.ctx && this.ctx.state === 'suspended') {
                this.ctx.resume();
            }
        } catch (e) {
            console.warn("AudioContext initialization warning:", e);
        }
    }

    playTerraFizz() {
        try {
            this.init();
            if (!this.ctx) return;

            const now = this.ctx.currentTime;
            
            const clunk = this.ctx.createOscillator();
            const clunkGain = this.ctx.createGain();
            clunk.type = 'triangle';
            clunk.frequency.setValueAtTime(340, now);
            clunk.frequency.exponentialRampToValueAtTime(50, now + 0.06);
            clunkGain.gain.setValueAtTime(0.45, now);
            clunkGain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
            clunk.connect(clunkGain);
            clunkGain.connect(this.ctx.destination);
            clunk.start(now);
            clunk.stop(now + 0.06);

            const duration = 0.85;
            const bufferSize = this.ctx.sampleRate * duration;
            const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
            const data = buffer.getChannelData(0);
            for (let i = 0; i < bufferSize; i++) {
                data[i] = Math.random() * 2 - 1;
            }

            const noiseNode = this.ctx.createBufferSource();
            noiseNode.buffer = buffer;

            const hpFilter = this.ctx.createBiquadFilter();
            hpFilter.type = 'highpass';
            hpFilter.frequency.setValueAtTime(2200, now);

            const bpFilter = this.ctx.createBiquadFilter();
            bpFilter.type = 'peaking';
            bpFilter.frequency.setValueAtTime(3800, now);
            bpFilter.gain.setValueAtTime(14, now);
            bpFilter.Q.setValueAtTime(2.8, now);

            const gasGain = this.ctx.createGain();
            gasGain.gain.setValueAtTime(0.001, now);
            gasGain.gain.linearRampToValueAtTime(0.48, now + 0.05);
            gasGain.gain.setValueAtTime(0.48, now + duration - 0.1);
            gasGain.gain.exponentialRampToValueAtTime(0.001, now + duration);

            noiseNode.connect(hpFilter);
            hpFilter.connect(bpFilter);
            bpFilter.connect(gasGain);
            gasGain.connect(this.ctx.destination);

            noiseNode.start(now + 0.02);
            noiseNode.stop(now + duration);

            const waterNoise = this.ctx.createBufferSource();
            waterNoise.buffer = buffer;

            const lpFilter = this.ctx.createBiquadFilter();
            lpFilter.type = 'lowpass';
            lpFilter.frequency.setValueAtTime(450, now);
            lpFilter.frequency.exponentialRampToValueAtTime(180, now + duration);

            const waterGain = this.ctx.createGain();
            waterGain.gain.setValueAtTime(0.001, now);
            waterGain.gain.linearRampToValueAtTime(0.32, now + 0.08);
            waterGain.gain.exponentialRampToValueAtTime(0.001, now + duration);

            waterNoise.connect(lpFilter);
            lpFilter.connect(waterGain);
            waterGain.connect(this.ctx.destination);

            waterNoise.start(now + 0.02);
            waterNoise.stop(now + duration);

            const ventTime = now + duration - 0.08;
            const ventOsc = this.ctx.createOscillator();
            const ventGain = this.ctx.createGain();
            ventOsc.type = 'sine';
            ventOsc.frequency.setValueAtTime(1900, ventTime);
            ventOsc.frequency.exponentialRampToValueAtTime(320, ventTime + 0.08);
            ventGain.gain.setValueAtTime(0.25, ventTime);
            ventGain.gain.exponentialRampToValueAtTime(0.001, ventTime + 0.08);
            ventOsc.connect(ventGain);
            ventGain.connect(this.ctx.destination);
            ventOsc.start(ventTime);
            ventOsc.stop(ventTime + 0.08);

        } catch (e) {
            console.warn("TERRA audio suppressed:", e);
        }
    }

    playArtFizz(duration = 1.3) {
        try {
            this.init();
            if (!this.ctx) return;

            const now = this.ctx.currentTime;

            const leverOsc = this.ctx.createOscillator();
            const leverGain = this.ctx.createGain();
            leverOsc.type = 'square';
            leverOsc.frequency.setValueAtTime(260, now);
            leverOsc.frequency.exponentialRampToValueAtTime(70, now + 0.09);
            leverGain.gain.setValueAtTime(0.42, now);
            leverGain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
            leverOsc.connect(leverGain);
            leverGain.connect(this.ctx.destination);
            leverOsc.start(now);
            leverOsc.stop(now + 0.09);

            const bufferSize = this.ctx.sampleRate * duration;
            const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
            const data = buffer.getChannelData(0);
            for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1;

            const noiseNode = this.ctx.createBufferSource();
            noiseNode.buffer = buffer;

            const bpFilter = this.ctx.createBiquadFilter();
            bpFilter.type = 'bandpass';
            bpFilter.frequency.setValueAtTime(3200, now);
            bpFilter.Q.setValueAtTime(1.5, now);

            const gainNode = this.ctx.createGain();
            gainNode.gain.setValueAtTime(0.01, now);
            gainNode.gain.linearRampToValueAtTime(0.4, now + 0.06);
            gainNode.gain.exponentialRampToValueAtTime(0.001, now + duration);

            noiseNode.connect(bpFilter);
            bpFilter.connect(gainNode);
            gainNode.connect(this.ctx.destination);

            noiseNode.start(now + 0.02);
            noiseNode.stop(now + duration);
        } catch (e) {
            console.warn("ART audio suppressed:", e);
        }
    }

    playETerraBeeps() {
        try {
            this.init();
            if (!this.ctx) return;

            const now = this.ctx.currentTime;
            const freqs = [523.25, 659.25, 783.99];
            
            freqs.forEach((f, i) => {
                const startTime = now + i * 0.08;
                const osc = this.ctx.createOscillator();
                const gain = this.ctx.createGain();

                osc.type = 'sine';
                osc.frequency.setValueAtTime(f, startTime);
                
                gain.gain.setValueAtTime(0.14, startTime);
                gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.1);

                osc.connect(gain);
                gain.connect(this.ctx.destination);

                osc.start(startTime);
                osc.stop(startTime + 0.1);
            });
        } catch (e) {
            console.warn("E-TERRA audio suppressed:", e);
        }
    }

    playGlug() {
        try {
            this.init();
            if (!this.ctx) return;

            const now = this.ctx.currentTime;
            const duration = 0.35;

            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();

            osc.type = 'sine';
            osc.frequency.setValueAtTime(180, now);
            osc.frequency.linearRampToValueAtTime(420, now + duration);

            gain.gain.setValueAtTime(0.2, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

            osc.connect(gain);
            gain.connect(this.ctx.destination);

            osc.start(now);
            osc.stop(now + duration);
        } catch (e) {
            console.warn("Glug audio suppressed:", e);
        }
    }

    playCashRegister() {
        try {
            this.init();
            if (!this.ctx) return;

            const now = this.ctx.currentTime;

            const osc1 = this.ctx.createOscillator();
            const gain1 = this.ctx.createGain();
            osc1.type = 'sine';
            osc1.frequency.setValueAtTime(1300, now);
            osc1.frequency.exponentialRampToValueAtTime(900, now + 0.1);
            gain1.gain.setValueAtTime(0.15, now);
            gain1.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
            osc1.connect(gain1);
            gain1.connect(this.ctx.destination);
            osc1.start(now);
            osc1.stop(now + 0.15);

            setTimeout(() => {
                try {
                    const osc2 = this.ctx.createOscillator();
                    const gain2 = this.ctx.createGain();
                    osc2.type = 'triangle';
                    osc2.frequency.setValueAtTime(980, this.ctx.currentTime);
                    osc2.frequency.setValueAtTime(1560, this.ctx.currentTime + 0.05);
                    gain2.gain.setValueAtTime(0.12, this.ctx.currentTime);
                    gain2.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.25);
                    osc2.connect(gain2);
                    gain2.connect(this.ctx.destination);
                    osc2.start(this.ctx.currentTime);
                    osc2.stop(this.ctx.currentTime + 0.25);
                } catch (err) {}
            }, 70);
        } catch (e) {
            console.warn("Cash register audio suppressed:", e);
        }
    }

    playFail() {
        try {
            this.init();
            if (!this.ctx) return;

            const now = this.ctx.currentTime;
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();

            osc.type = 'sawtooth';
            osc.frequency.setValueAtTime(240, now);
            osc.frequency.linearRampToValueAtTime(110, now + 0.35);

            gain.gain.setValueAtTime(0.22, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);

            osc.connect(gain);
            gain.connect(this.ctx.destination);

            osc.start(now);
            osc.stop(now + 0.35);
        } catch (e) {
            console.warn("Fail audio suppressed:", e);
        }
    }

    playBeep(pitch = 800, duration = 0.08) {
        try {
            this.init();
            if (!this.ctx) return;

            const now = this.ctx.currentTime;
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();

            osc.type = 'sine';
            osc.frequency.setValueAtTime(pitch, now);
            
            gain.gain.setValueAtTime(0.1, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

            osc.connect(gain);
            gain.connect(this.ctx.destination);

            osc.start(now);
            osc.stop(now + duration);
        } catch (e) {
            console.warn("Beep audio suppressed:", e);
        }
    }
}

const sfx = new GameAudioEngine();

class BubbleBackground {
    constructor() {
        this.canvas = document.getElementById('bubble-bg-canvas');
        if (!this.canvas) return;
        this.ctx = this.canvas.getContext('2d');
        this.bubbles = [];
        this.animationFrameId = null;
        this.isFastfizzing = false;
        
        this.resize();
        window.addEventListener('resize', () => this.resize());
    }

    resize() {
        if (!this.canvas) return;
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    spawnBubble(x = null, y = null, isLarge = false) {
        if (!this.canvas) return;
        const bubble = {
            x: x !== null ? x : Math.random() * this.canvas.width,
            y: y !== null ? y : this.canvas.height + 10,
            radius: isLarge ? (Math.random() * 10 + 6) : (Math.random() * 5 + 2),
            speedY: Math.random() * 1.8 + 0.6,
            speedX: Math.random() * 1.0 - 0.5,
            opacity: Math.random() * 0.35 + 0.1,
            color: '0, 240, 255'
        };
        this.bubbles.push(bubble);
    }

    start() {
        if (!this.canvas) return;
        this.loop();
    }

    setFizzing(active) {
        this.isFastfizzing = active;
    }

    loop() {
        if (!this.canvas || !this.ctx) return;
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        const spawnChance = this.isFastfizzing ? 0.35 : 0.04;
        if (Math.random() < spawnChance) {
            this.spawnBubble();
        }

        for (let i = this.bubbles.length - 1; i >= 0; i--) {
            const b = this.bubbles[i];
            
            b.y -= b.speedY * (this.isFastfizzing ? 2.8 : 1.0);
            b.x += b.speedX;
            
            this.ctx.beginPath();
            this.ctx.arc(b.x, b.y, b.radius, 0, Math.PI * 2);
            this.ctx.fillStyle = `rgba(${b.color}, ${b.opacity})`;
            this.ctx.fill();
            
            this.ctx.beginPath();
            this.ctx.arc(b.x - b.radius * 0.3, b.y - b.radius * 0.3, b.radius * 0.2, 0, Math.PI * 2);
            this.ctx.fillStyle = `rgba(255, 255, 255, ${b.opacity + 0.3})`;
            this.ctx.fill();

            if (b.y < -20 || b.x < -20 || b.x > this.canvas.width + 20) {
                this.bubbles.splice(i, 1);
            }
        }

        this.animationFrameId = requestAnimationFrame(() => this.loop());
    }
}

class SodaStreamTycoonGame {
    constructor() {
        this.state = {
            coins: 0,
            diamonds: 0,
            lives: 3,
            activeDevice: 'terra',
            ownedDevices: ['terra'],
            co2Liters: 60,
            
            bottle: {
                fizzLevel: 0, 
                flavors: []   
            },
            
            customers: [],
            drinksMade: 0,
            speedBonuses: 0,
            highScore: 0
        };

        this.devicePrices = {
            terra: 0,
            art: 2500,
            eterra: 5000
        };

        this.flavorColors = {
            pepsi: 'rgba(25, 15, 10, 0.95)',
            '7up': 'rgba(175, 255, 150, 0.82)',
            raspberry: 'rgba(216, 27, 96, 0.88)',
            passionfruit: 'rgba(156, 39, 176, 0.88)',
            grapefruit: 'rgba(233, 30, 99, 0.85)',
            lemonade: 'rgba(255, 235, 59, 0.85)'
        };

        this.flavorNamesHebrew = {
            pepsi: 'פפסי ZERO',
            '7up': '7UP ZERO',
            raspberry: 'פטל',
            passionfruit: 'פסיפלורה',
            grapefruit: 'אשכולית אדומה',
            lemonade: 'לימונדה'
        };

        this.fizzLevelsHebrew = {
            0: 'ללא גז',
            1: 'גז עדין 🫧',
            2: 'גז בינוני 🫧🫧',
            3: 'גז חזק 🫧🫧🫧'
        };

        this.femaleNames = ['מאיה', 'נועה', 'שירה', 'רוני'];
        this.maleNames = ['אורי', 'גיא', 'דניאל', 'עומר', 'יונתן', 'אסף'];
        
        this.gasAlertStartTime = 0;
        this.cylinderSwipedOut = false;
        this.bgBubbles = null;
        this.warningTimeout = null;

        this.draggedFlavor = null;
        this.fizzInProgress = false;
    }

    getTotalScore() {
        let ownedValue = 0;
        this.state.ownedDevices.forEach(d => {
            ownedValue += (this.devicePrices[d] || 0);
        });
        return this.state.coins + ownedValue;
    }

    init() {
        const savedHighScore = localStorage.getItem('sodastream_highscore');
        if (savedHighScore) {
            this.state.highScore = parseInt(savedHighScore);
        }

        const savedCoins = localStorage.getItem('sodastream_coins');
        if (savedCoins) {
            this.state.coins = parseInt(savedCoins);
        }

        const savedDevices = localStorage.getItem('sodastream_owned_devices');
        if (savedDevices) {
            try {
                this.state.ownedDevices = JSON.parse(savedDevices);
            } catch (e) {
                this.state.ownedDevices = ['terra'];
            }
        } else {
            this.state.ownedDevices = ['terra'];
        }

        const savedActive = localStorage.getItem('sodastream_active_device');
        if (savedActive && this.state.ownedDevices.includes(savedActive)) {
            this.state.activeDevice = savedActive;
        } else {
            this.state.activeDevice = 'terra';
        }

        this.bgBubbles = new BubbleBackground();
        this.bgBubbles.start();

        this.bindEvents();
        this.updateUI();
        this.fetchAndRenderGlobalLeaderboard();

        if (!localStorage.getItem('sodastream_played_before')) {
            this.showModal('instructions-modal');
            localStorage.setItem('sodastream_played_before', 'true');
        }

        this.startGameLoops();
    }

    bindEvents() {
        const terraBtn = document.getElementById('terra-fizz-button');
        if (terraBtn) {
            terraBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                if (this.state.activeDevice === 'terra' || this.state.activeDevice === 'art') {
                    this.performFizzManual();
                }
            });
        }

        const machineClickArea = document.getElementById('machine-fizz-clickable-area');
        if (machineClickArea) {
            machineClickArea.addEventListener('click', (e) => {
                if (e.target.id === 'empty-bottle-btn' || e.target.closest('#empty-bottle-btn')) return;
                if (this.state.activeDevice === 'terra' || this.state.activeDevice === 'art') {
                    this.performFizzManual();
                }
            });
        }

        const artLever = document.getElementById('art-lever');
        if (artLever) {
            artLever.addEventListener('click', (e) => {
                e.stopPropagation();
                if (this.state.activeDevice === 'art') {
                    this.performFizzManual();
                }
            });
        }

        const eTerraPanel = document.getElementById('e-terra-panel');
        if (eTerraPanel) {
            eTerraPanel.querySelectorAll('.e-btn').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    if (this.state.activeDevice !== 'eterra' || this.fizzInProgress) return;
                    const level = parseInt(btn.dataset.level);
                    btn.classList.add('active-pulse');
                    this.performFizzAuto(level, btn);
                });
            });
        }

        const serveBtn = document.getElementById('serve-drink-btn');
        if (serveBtn) {
            serveBtn.addEventListener('click', () => {
                this.serveDrink();
            });
        }

        const emptyBtn = document.getElementById('empty-bottle-btn');
        if (emptyBtn) {
            emptyBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.dumpBottle();
            });
        }

        const quickReplaceBtn = document.getElementById('quick-replace-gas-btn');
        if (quickReplaceBtn) {
            quickReplaceBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.clickCylinderIn();
            });
        }

        document.querySelectorAll('.device-card').forEach(card => {
            card.addEventListener('click', () => {
                const device = card.dataset.device;
                const price = parseInt(card.dataset.price || 0);

                if (this.state.ownedDevices.includes(device)) {
                    this.state.activeDevice = device;
                    localStorage.setItem('sodastream_active_device', device);
                    this.updateUI();
                    sfx.playBeep(650, 0.08);
                } else {
                    if (this.state.coins >= price) {
                        this.state.coins -= price;
                        this.state.ownedDevices.push(device);
                        this.state.activeDevice = device;
                        localStorage.setItem('sodastream_owned_devices', JSON.stringify(this.state.ownedDevices));
                        localStorage.setItem('sodastream_active_device', device);
                        sfx.playCashRegister();
                        this.updateUI();
                        this.addFloatingText(card, 'שודרג בהצלחה! 🚀', 'var(--color-success)');
                    } else {
                        sfx.playFail();
                        this.addFloatingText(card, `חסרים מטבעות! 🪙`, 'var(--color-danger)');
                    }
                }
            });
        });

        document.getElementById('show-instructions-btn').addEventListener('click', () => this.showModal('instructions-modal'));
        document.getElementById('close-instructions-btn').addEventListener('click', () => this.hideModal('instructions-modal'));
        
        document.getElementById('restart-game-btn').addEventListener('click', () => {
            this.hideModal('gameover-modal');
            this.resetGame();
        });

        document.getElementById('save-score-btn').addEventListener('click', () => {
            this.savePlayerScore();
        });

        const flavorShelf = document.querySelector('.flavors-shelf');
        if (flavorShelf) {
            flavorShelf.querySelectorAll('.flavor-bottle-wrapper').forEach(bottle => {
                bottle.addEventListener('dragstart', (e) => {
                    this.draggedFlavor = bottle.dataset.flavor;
                    e.dataTransfer.setData('text/plain', this.draggedFlavor);
                });
                
                bottle.addEventListener('click', () => {
                    this.addFlavorToBottle(bottle.dataset.flavor);
                });
            });
        }

        const dropZones = [document.getElementById('flavor-drop-zone'), document.getElementById('bottle-dropzone-area')];
        dropZones.forEach(zone => {
            if (!zone) return;
            zone.addEventListener('dragover', (e) => {
                e.preventDefault();
                zone.classList.add('drag-over');
            });

            zone.addEventListener('dragleave', () => {
                zone.classList.remove('drag-over');
            });

            zone.addEventListener('drop', (e) => {
                e.preventDefault();
                zone.classList.remove('drag-over');
                const flavor = e.dataTransfer.getData('text/plain') || this.draggedFlavor;
                if (flavor) {
                    this.addFlavorToBottle(flavor);
                }
            });
        });

        const cylinder = document.getElementById('interactive-cylinder');
        if (cylinder) {
            cylinder.addEventListener('click', () => {
                this.clickCylinderIn();
            });
        }
    }

    startGameLoops() {
        this.spawnCustomer();

        this.customerSpawnInterval = setInterval(() => {
            if (this.state.customers.length < 2 && this.state.lives > 0) {
                this.spawnCustomer();
            }
        }, 6500);

        this.patienceUpdateInterval = setInterval(() => {
            this.updateCustomersPatience();
        }, 100);

        setInterval(() => {
            this.fetchAndRenderGlobalLeaderboard();
        }, 30000);
    }

    spawnCustomer() {
        let type = 'regular';
        const rand = Math.random();
        
        if (this.state.activeDevice === 'art' && rand < 0.45) {
            type = 'vip'; 
        } else if (rand > 0.6) {
            type = 'mix'; 
        }

        const requiredFizz = Math.floor(Math.random() * 3) + 1;
        const allFlavors = Object.keys(this.flavorColors);
        const requiredFlavors = [];
        
        const f1 = allFlavors[Math.floor(Math.random() * allFlavors.length)];
        requiredFlavors.push(f1);

        if (type === 'mix') {
            let f2 = allFlavors[Math.floor(Math.random() * allFlavors.length)];
            while (f2 === f1) {
                f2 = allFlavors[Math.floor(Math.random() * allFlavors.length)];
            }
            requiredFlavors.push(f2);
        }

        let maxPatience = 22;
        if (type === 'mix') maxPatience = 26;
        if (type === 'vip') maxPatience = 18;

        const customerId = 'cust_' + Date.now() + '_' + Math.floor(Math.random() * 1000);

        const ts = Date.now();
        let avatarImg = '';
        let gender = 'female';
        let name = '';

        if (type === 'vip') {
            gender = 'female';
            name = this.femaleNames[Math.floor(Math.random() * this.femaleNames.length)];
            avatarImg = `<img src="avatar_vip1.png?v=${ts}" alt="VIP Customer" class="customer-avatar-img">`;
        } else if (type === 'mix') {
            gender = 'male';
            name = this.maleNames[Math.floor(Math.random() * this.maleNames.length)];
            avatarImg = `<img src="avatar_mix1.png?v=${ts}" alt="Mix Customer" class="customer-avatar-img">`;
        } else {
            const isFemale = Math.random() > 0.5;
            if (isFemale) {
                gender = 'female';
                name = this.femaleNames[Math.floor(Math.random() * this.femaleNames.length)];
                avatarImg = `<img src="avatar_reg1.png?v=${ts}" alt="Female Customer" class="customer-avatar-img">`;
            } else {
                gender = 'male';
                name = this.maleNames[Math.floor(Math.random() * this.maleNames.length)];
                avatarImg = `<img src="avatar_reg2.png?v=${ts}" alt="Male Customer" class="customer-avatar-img">`;
            }
        }

        const newCustomer = {
            id: customerId,
            name: name,
            gender: gender,
            type: type,
            avatar: avatarImg,
            requiredFizz: requiredFizz,
            requiredFlavors: requiredFlavors,
            patience: maxPatience,
            maxPatience: maxPatience,
            startTime: Date.now(),
            isNew: true
        };

        this.state.customers.push(newCustomer);
        this.renderCustomers();
        
        sfx.playBeep(920, 0.06);
    }

    renderCustomers() {
        const container = document.getElementById('orders-container');
        if (!container) return;
        container.innerHTML = '';

        this.state.customers.forEach(c => {
            const fizzText = this.fizzLevelsHebrew[c.requiredFizz];
            const card = document.createElement('div');
            card.className = `order-card ${c.type} ${c.isNew ? 'customer-arriving' : ''}`;
            card.id = `customer-${c.id}`;
            card.style.cursor = 'pointer';

            setTimeout(() => c.isNew = false, 500);

            let rewardAmount = c.requiredFizz * 60 + c.requiredFlavors.length * 40;
            if (c.type === 'vip') rewardAmount *= 2;

            const requestVerb = c.gender === 'female' ? 'מבקשת' : 'מבקש';

            card.innerHTML = `
                <button class="customer-skip-btn" data-id="${c.id}" title="בטל לקוח (עולה בפסילה)">✕</button>
                <div class="order-badge">${c.type === 'vip' ? '👑 VIP ORDER' : (c.type === 'mix' ? '🍹 MIX ORDER' : '🥤 ORDER')}</div>
                
                <div class="customer-avatar-box">
                    ${c.avatar}
                </div>

                <div class="order-recipe-info">
                    <span style="font-size: 11px; font-weight:700;">${c.name} ${requestVerb}:</span>
                    <div class="recipe-tags">
                        <span class="recipe-tag fizz-tag-${c.requiredFizz}">${fizzText}</span>
                        ${c.requiredFlavors.map(f => `<span class="recipe-tag flavor-tag-${f}">${this.flavorNamesHebrew[f]}</span>`).join('')}
                    </div>
                    <div class="order-rewards">🪙 ${rewardAmount} + בונוס מהירות</div>
                </div>

                <div class="patience-timer-bar">
                    <div class="patience-timer-fill" id="patience-fill-${c.id}"></div>
                </div>
            `;

            card.addEventListener('click', (e) => {
                if (e.target.classList.contains('customer-skip-btn')) return;
                this.serveDrink(c);
            });

            const skipBtn = card.querySelector('.customer-skip-btn');
            if (skipBtn) {
                skipBtn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    this.skipCustomer(c.id);
                });
            }

            container.appendChild(card);
        });
    }

    updateCustomersPatience() {
        for (let i = this.state.customers.length - 1; i >= 0; i--) {
            const c = this.state.customers[i];
            const elapsed = (Date.now() - c.startTime) / 1000;
            c.patience = c.maxPatience - elapsed;

            const fillPercent = Math.max(0, (c.patience / c.maxPatience) * 100);
            const fillElem = document.getElementById(`patience-fill-${c.id}`);

            if (fillElem) {
                fillElem.style.width = `${fillPercent}%`;
                
                if (fillPercent > 50) {
                    fillElem.style.backgroundColor = 'var(--color-success)';
                } else if (fillPercent > 25) {
                    fillElem.style.backgroundColor = 'var(--color-warning)';
                } else {
                    fillElem.style.backgroundColor = 'var(--color-danger)';
                }
            }

            if (c.patience <= 0) {
                this.customerLeaveAngry(c.id);
            }
        }
    }

    skipCustomer(id) {
        const index = this.state.customers.findIndex(c => c.id === id);
        if (index !== -1) {
            this.state.customers.splice(index, 1);
            this.renderCustomers();
            this.loseLife();
            sfx.playFail();

            const container = document.getElementById('orders-container');
            this.addFloatingText(container, `לקוח בוטל! ✕ -1 חיים`, 'var(--color-danger)');
        }
    }

    customerLeaveAngry(id) {
        const index = this.state.customers.findIndex(c => c.id === id);
        if (index !== -1) {
            this.state.customers.splice(index, 1);
            this.renderCustomers();
            this.loseLife();
            sfx.playFail();

            const container = document.getElementById('orders-container');
            this.addFloatingText(container, `לקוח עזב בכעס! 😡 -1 חיים`, 'var(--color-danger)');
        }
    }

    performFizzManual() {
        if (this.isGasEmpty() || this.state.bottle.fizzLevel >= 3 || this.fizzInProgress) return;

        this.incrementFizzLevel(1);
        this.state.co2Liters = Math.max(0, this.state.co2Liters - 1);
        
        if (this.state.activeDevice === 'art') {
            sfx.playArtFizz(1.2);
            const artLever = document.getElementById('art-lever');
            if (artLever) {
                artLever.style.transition = 'transform 0.25s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
                artLever.style.transform = 'rotate(35deg)';
                setTimeout(() => {
                    artLever.style.transform = 'rotate(0deg)';
                }, 320);
            }
        } else {
            sfx.playTerraFizz();
        }
        
        this.triggerBottleBubblePulse(20);
        this.updateUI();

        if (navigator.vibrate) navigator.vibrate(80);

        if (this.isGasEmpty()) {
            this.triggerGasAlert();
        }
    }

    performFizzAuto(targetLevel, btnElement) {
        if (this.isGasEmpty()) {
            if (btnElement) btnElement.classList.remove('active-pulse');
            return;
        }

        let currentLevel = this.state.bottle.fizzLevel;
        if (currentLevel >= targetLevel) {
            sfx.playBeep(450, 0.15);
            if (btnElement) btnElement.classList.remove('active-pulse');
            return;
        }

        const cost = targetLevel - currentLevel;
        this.fizzInProgress = true;
        this.state.co2Liters = Math.max(0, this.state.co2Liters - cost);

        sfx.playETerraBeeps();

        setTimeout(() => {
            if (this.bgBubbles) this.bgBubbles.setFizzing(true);
            this.emitBottleBubbles(true);
            
            if (navigator.vibrate) navigator.vibrate([150, 50, 150]);

            let burstCount = 0;
            const burstInterval = setInterval(() => {
                burstCount++;
                sfx.playTerraFizz();
                this.incrementFizzLevel(1);
                this.triggerBottleBubblePulse(25);

                if (burstCount >= cost || this.state.bottle.fizzLevel >= targetLevel) {
                    clearInterval(burstInterval);
                    if (this.bgBubbles) this.bgBubbles.setFizzing(false);
                    this.emitBottleBubbles(false);
                    if (btnElement) btnElement.classList.remove('active-pulse');
                    this.fizzInProgress = false;
                    this.updateUI();

                    if (this.isGasEmpty()) {
                        this.triggerGasAlert();
                    }
                }
            }, 400);
        }, 300);
    }

    incrementFizzLevel(amount) {
        this.state.bottle.fizzLevel = Math.min(3, this.state.bottle.fizzLevel + amount);
        
        const foam = document.getElementById('bottle-foam');
        if (foam) {
            if (this.state.bottle.fizzLevel === 1) foam.style.height = '14px';
            else if (this.state.bottle.fizzLevel === 2) foam.style.height = '28px';
            else if (this.state.bottle.fizzLevel === 3) foam.style.height = '42px';
        }

        this.updateUI();
    }

    emitBottleBubbles(active) {
        const container = document.getElementById('bottle-bubbles');
        if (!container) return;

        if (active) {
            this.bubbleInterval = setInterval(() => {
                const b = document.createElement('div');
                b.className = 'bottle-bubble';
                b.style.left = `${Math.random() * 90}%`;
                b.style.bottom = '0px';
                
                const size = Math.random() * 4 + 2;
                b.style.width = `${size}px`;
                b.style.height = `${size}px`;
                
                container.appendChild(b);
                setTimeout(() => b.remove(), 1200);
            }, 60);
        } else {
            clearInterval(this.bubbleInterval);
        }
    }

    triggerBottleBubblePulse(count) {
        const container = document.getElementById('bottle-bubbles');
        if (!container) return;

        for (let i = 0; i < count; i++) {
            const b = document.createElement('div');
            b.className = 'bottle-bubble';
            b.style.left = `${Math.random() * 90}%`;
            b.style.bottom = '0px';
            b.style.animationDuration = `${Math.random() * 0.5 + 0.6}s`;
            
            const size = Math.random() * 4 + 2;
            b.style.width = `${size}px`;
            b.style.height = `${size}px`;
            
            container.appendChild(b);
            setTimeout(() => b.remove(), 1000);
        }
    }

    addFlavorToBottle(flavor) {
        if (this.state.bottle.fizzLevel === 0) {
            sfx.playFail();
            
            const banner = document.getElementById('syrup-warning-banner');
            if (banner) {
                banner.classList.add('active');
                if (this.warningTimeout) clearTimeout(this.warningTimeout);
                this.warningTimeout = setTimeout(() => {
                    banner.classList.remove('active');
                }, 2800);
            }

            const bottle = document.getElementById('active-bottle');
            if (bottle) {
                bottle.style.animation = 'pulseScale 0.3s 2';
                setTimeout(() => bottle.style.animation = 'none', 600);
            }
            return;
        }

        if (this.state.bottle.flavors.length >= 2) {
            sfx.playBeep(450, 0.08);
            this.addFloatingText(document.getElementById('flavor-drop-zone'), 'מקסימום 2 טעמים! 🍹', 'var(--color-warning)');
            return;
        }

        this.state.bottle.flavors.push(flavor);
        sfx.playGlug();
        this.updateBottleFlavorColorUI();
        this.updateUI();
    }

    dumpBottle() {
        if (this.state.bottle.fizzLevel === 0 && this.state.bottle.flavors.length === 0) {
            sfx.playBeep(400, 0.1);
            return;
        }

        this.clearBottle();
        sfx.playGlug();
        const workspace = document.querySelector('.workspace-panel');
        this.addFloatingText(workspace, 'הבקבוק רוקן! 🗑️', 'var(--color-warning)');
        this.updateUI();
    }

    updateBottleFlavorColorUI() {
        const overlay = document.getElementById('bottle-flavor-color');
        if (!overlay) return;

        const flavors = this.state.bottle.flavors;

        if (flavors.length === 0) {
            overlay.style.opacity = 0;
            overlay.style.background = 'transparent';
        } else if (flavors.length === 1) {
            overlay.style.opacity = 1;
            overlay.style.background = this.flavorColors[flavors[0]];
        } else {
            overlay.style.opacity = 1;
            const color1 = this.flavorColors[flavors[0]];
            const color2 = this.flavorColors[flavors[1]];
            overlay.style.background = `linear-gradient(to bottom, ${color1}, ${color2})`;
        }
    }

    serveDrink(targetCustomer = null) {
        const workspace = document.querySelector('.workspace-panel');

        if (this.state.customers.length === 0) {
            sfx.playFail();
            this.addFloatingText(workspace, 'אין לקוחות ממתינים כרגע! 📭', 'var(--color-warning)');
            return;
        }

        const isBottleEmpty = this.state.bottle.fizzLevel === 0 && this.state.bottle.flavors.length === 0;
        if (isBottleEmpty) {
            sfx.playFail();
            this.addFloatingText(workspace, 'הגז את המים והוסף טעם לפני ההגשה! 🫧🥤', 'var(--color-warning)');
            return;
        }

        if (this.state.bottle.fizzLevel === 0) {
            sfx.playFail();
            this.addFloatingText(workspace, 'שכחת להגיז את המים! לחץ PUSH! 🫧', 'var(--color-warning)');
            return;
        }

        if (this.state.bottle.flavors.length === 0) {
            sfx.playFail();
            this.addFloatingText(workspace, 'הוסף סירופ טעם מתחנת הטעמים! 🥤', 'var(--color-warning)');
            return;
        }

        const bottleFlavorsSorted = [...this.state.bottle.flavors].sort();

        let matchingCustomerIndex = -1;
        if (targetCustomer) {
            matchingCustomerIndex = this.state.customers.findIndex(c => c.id === targetCustomer.id);
        } else {
            matchingCustomerIndex = this.state.customers.findIndex(c => {
                const isFizzMatch = this.state.bottle.fizzLevel === c.requiredFizz;
                const reqSorted = [...c.requiredFlavors].sort();
                const isFlavorsMatch = JSON.stringify(bottleFlavorsSorted) === JSON.stringify(reqSorted);
                return isFizzMatch && isFlavorsMatch;
            });
        }

        if (matchingCustomerIndex !== -1) {
            const customer = this.state.customers[matchingCustomerIndex];
            const isFizzMatch = this.state.bottle.fizzLevel === customer.requiredFizz;
            const reqSorted = [...customer.requiredFlavors].sort();
            const isFlavorsMatch = JSON.stringify(bottleFlavorsSorted) === JSON.stringify(reqSorted);

            if (isFizzMatch && isFlavorsMatch) {
                this.animateBottleServe(customer);
                return;
            }
        }

        const firstCust = targetCustomer || this.state.customers[0];
        this.handleFailedServe(firstCust);
    }

    animateBottleServe(customer) {
        const bottleArea = document.getElementById('bottle-dropzone-area');
        if (bottleArea) {
            bottleArea.classList.add('flying-to-customer');
        }

        setTimeout(() => {
            this.handleSuccessfulServe(customer);

            if (bottleArea) {
                bottleArea.classList.remove('flying-to-customer');
                bottleArea.classList.add('entering-new-bottle');
                
                setTimeout(() => {
                    bottleArea.classList.remove('entering-new-bottle');
                }, 400);
            }
        }, 350);
    }

    handleSuccessfulServe(customer) {
        let baseEarn = customer.requiredFizz * 60 + customer.requiredFlavors.length * 40;
        if (customer.type === 'vip') baseEarn *= 2;

        const elapsed = (Date.now() - customer.startTime) / 1000;
        let tipBonus = 0;
        let isFastServe = false;
        let diamondBonus = 0;

        if (elapsed < customer.maxPatience * 0.35) {
            isFastServe = true;
            tipBonus = Math.round(baseEarn * 0.4);
            diamondBonus = 5;
            this.state.speedBonuses++;
        }

        const totalEarned = baseEarn + tipBonus;
        this.state.coins += totalEarned;
        this.state.diamonds += diamondBonus;
        this.state.drinksMade++;

        sfx.playCashRegister();

        const idx = this.state.customers.indexOf(customer);
        this.state.customers.splice(idx, 1);
        this.renderCustomers();
        this.clearBottle();

        localStorage.setItem('sodastream_coins', this.state.coins.toString());

        const workspace = document.querySelector('.workspace-panel');
        const msg = isFastServe ? `Perfect Serve! 🪙${totalEarned} (+${tipBonus} ⚡ +💎${diamondBonus})` : `הוגש בהצלחה! 🪙${totalEarned}`;
        this.addFloatingText(workspace, msg, 'var(--color-success)');

        this.updateUI();
    }

    handleFailedServe(customer) {
        this.loseLife();
        sfx.playFail();

        const workspace = document.querySelector('.workspace-panel');
        let failReason = 'מתכון לא תואם!';
        if (this.state.bottle.fizzLevel !== customer.requiredFizz) {
            failReason = `רמת הגזה שגויה! הלקוח ביקש רמה ${customer.requiredFizz}`;
        } else {
            failReason = 'טעמים שגויים! ❌';
        }

        this.addFloatingText(workspace, `${failReason} -1 חיים`, 'var(--color-danger)');
        this.clearBottle();
        this.updateUI();
    }

    clearBottle() {
        this.state.bottle.fizzLevel = 0;
        this.state.bottle.flavors = [];
        const foam = document.getElementById('bottle-foam');
        if (foam) foam.style.height = '0px';
        this.updateBottleFlavorColorUI();
    }

    loseLife() {
        this.state.lives = Math.max(0, this.state.lives - 1);
        
        const livesBox = document.querySelector('.lives-box');
        if (livesBox) {
            livesBox.style.animation = 'warningShake 0.4s ease';
            setTimeout(() => livesBox.style.animation = 'none', 450);
        }

        this.updateUI();

        if (this.state.lives <= 0) {
            this.triggerGameOver();
        }
    }

    isGasEmpty() {
        return this.state.co2Liters <= 0;
    }

    triggerGasAlert() {
        this.gasAlertStartTime = Date.now();
        this.cylinderSwipedOut = false;
        
        const panel = document.getElementById('gas-alert-panel');
        if (panel) panel.style.display = 'flex';
        
        const cylinder = document.getElementById('interactive-cylinder');
        if (cylinder) cylinder.style.animation = 'pulseScale 0.8s infinite';
        
        sfx.playBeep(320, 0.25);
    }

    clickCylinderIn() {
        const duration = (Date.now() - this.gasAlertStartTime) / 1000;
        let isQuickSwitch = false;
        let bonusAmount = 0;
        let diamondBonus = 0;

        if (duration < 3.0 && this.gasAlertStartTime > 0) {
            isQuickSwitch = true;
            bonusAmount = 150;
            diamondBonus = 10;
            this.state.coins += bonusAmount;
            this.state.diamonds += diamondBonus;
            this.state.speedBonuses++;
        }

        this.state.co2Liters = 60;
        this.cylinderSwipedOut = false;

        const panel = document.getElementById('gas-alert-panel');
        if (panel) panel.style.display = 'none';

        const cylinder = document.getElementById('interactive-cylinder');
        if (cylinder) {
            cylinder.style.transform = 'none';
            cylinder.style.opacity = '1';
            cylinder.style.animation = 'none';
        }

        sfx.playCashRegister();

        const workspace = document.querySelector('.workspace-panel');
        if (isQuickSwitch) {
            this.addFloatingText(workspace, `Quick Switch! ⚡ 🪙${bonusAmount} + 💎${diamondBonus}`, 'var(--color-success)');
        } else {
            this.addFloatingText(workspace, 'בלון הוחלף בהצלחה! 🫧', 'var(--color-success)');
        }

        this.updateUI();
    }

    updateUI() {
        const coinsElem = document.getElementById('coins-count');
        if (coinsElem) coinsElem.textContent = this.state.coins.toLocaleString();
        
        const totalWorthElem = document.getElementById('total-worth-display');
        if (totalWorthElem) totalWorthElem.textContent = `(שווי: ${this.getTotalScore().toLocaleString()})`;

        const diamondsElem = document.getElementById('diamonds-count');
        if (diamondsElem) diamondsElem.textContent = this.state.diamonds.toLocaleString();

        const livesContainer = document.getElementById('lives-container');
        if (livesContainer) {
            livesContainer.innerHTML = '';
            for (let i = 0; i < 3; i++) {
                const heart = document.createElement('span');
                const isActive = i < this.state.lives;
                heart.className = `heart ${isActive ? 'active' : 'lost'}`;
                heart.textContent = isActive ? '❤️' : '🖤';
                livesContainer.appendChild(heart);
            }
        }

        const co2LitersElem = document.getElementById('co2-liters');
        if (co2LitersElem) co2LitersElem.textContent = `${this.state.co2Liters}L`;

        const gasPercentage = (this.state.co2Liters / 60) * 100;
        const co2Fill = document.getElementById('co2-fill');
        if (co2Fill) {
            co2Fill.style.height = `${gasPercentage}%`;
            if (gasPercentage > 40) {
                co2Fill.style.background = 'linear-gradient(to top, var(--color-danger) 0%, var(--color-success) 100%)';
            } else if (gasPercentage > 15) {
                co2Fill.style.background = 'var(--color-warning)';
            } else {
                co2Fill.style.background = 'var(--color-danger)';
            }
        }

        const activeImg = document.getElementById('active-machine-real-img');
        if (activeImg) {
            if (this.state.activeDevice === 'terra') activeImg.src = 'device_terra.png';
            else if (this.state.activeDevice === 'art') activeImg.src = 'device_art.png';
            else if (this.state.activeDevice === 'eterra') activeImg.src = 'device_eterra.png';
        }

        const terraBtn = document.getElementById('terra-fizz-button');
        const artHandle = document.getElementById('art-handle-wrapper');
        const eTerraPanel = document.getElementById('e-terra-panel');

        if (terraBtn) terraBtn.style.display = 'none';
        if (artHandle) artHandle.style.display = 'none';
        if (eTerraPanel) eTerraPanel.style.display = 'none';

        if (this.state.activeDevice === 'terra' || this.state.activeDevice === 'art') {
            if (terraBtn) terraBtn.style.display = 'flex';
        }
        
        if (this.state.activeDevice === 'art') {
            if (artHandle) artHandle.style.display = 'flex';
        } else if (this.state.activeDevice === 'eterra') {
            if (eTerraPanel) eTerraPanel.style.display = 'flex';
        }

        document.querySelectorAll('.device-card').forEach(card => {
            const device = card.dataset.device;
            const price = this.devicePrices[device];
            card.className = 'device-card';

            const isOwned = this.state.ownedDevices.includes(device);
            const isActive = this.state.activeDevice === device;

            if (isActive) {
                card.classList.add('active');
            }

            const badge = card.querySelector('.device-status-badge');
            const tag = card.querySelector('.device-price-tag');

            if (isOwned) {
                card.classList.add('owned');
                if (badge) badge.textContent = isActive ? 'פעיל' : 'בבעלותך';
                if (tag) {
                    tag.textContent = 'ברשותך';
                    tag.style.color = 'var(--text-secondary)';
                }
            } else {
                card.classList.add('locked');
                const priceText = `🪙 ${price.toLocaleString()}`;
                if (badge) badge.textContent = priceText;
                if (tag) {
                    tag.textContent = priceText;
                    tag.style.color = 'var(--color-terra)';
                }
            }
        });

        const flavorsList = document.getElementById('bottle-flavors-list');
        if (flavorsList) {
            flavorsList.innerHTML = '';
            this.state.bottle.flavors.forEach(f => {
                const badge = document.createElement('span');
                badge.className = `recipe-tag flavor-tag-${f}`;
                badge.textContent = this.flavorNamesHebrew[f];
                flavorsList.appendChild(badge);
            });
        }

        const drinksMadeElem = document.getElementById('stats-drinks-made');
        if (drinksMadeElem) drinksMadeElem.textContent = this.state.drinksMade;

        const speedBonusesElem = document.getElementById('stats-speed-bonuses');
        if (speedBonusesElem) speedBonusesElem.textContent = this.state.speedBonuses;
        
        const fizzTextElem = document.getElementById('stats-fizz-level');
        if (fizzTextElem) {
            fizzTextElem.textContent = this.fizzLevelsHebrew[this.state.bottle.fizzLevel];
            fizzTextElem.className = `fizz-tag-${this.state.bottle.fizzLevel}`;
        }
    }

    async fetchAndRenderGlobalLeaderboard() {
        const ul = document.getElementById('leaderboard-list-ul');
        if (!ul) return;

        let scores = [];

        try {
            const response = await fetch(GLOBAL_LEADERBOARD_API);
            if (response.ok) {
                scores = await response.json();
            }
        } catch (e) {
            console.warn("Unable to fetch online leaderboard, using local cache:", e);
            const cached = localStorage.getItem('sodastream_real_leaderboard');
            if (cached) {
                try { scores = JSON.parse(cached); } catch (err) {}
            }
        }

        if (!Array.isArray(scores)) scores = [];

        scores.sort((a, b) => b.score - a.score);

        ul.innerHTML = '';

        if (scores.length === 0) {
            ul.innerHTML = `
                <div style="text-align:center; padding: 25px 10px; color: var(--text-secondary); font-size: 12px; font-weight: 700; line-height: 1.6;">
                    🏆<br>אין עדיין שיאים בלוח המובילים האמיתי!<br>
                    <span style="color: var(--color-terra); font-weight:800;">היו הראשונים לשחק ולשבור שיא!</span>
                </div>
            `;
            return;
        }

        const currentPlayerName = localStorage.getItem('sodastream_player_name') || '';

        scores.slice(0, 5).forEach((entry, i) => {
            const li = document.createElement('li');
            li.className = 'leaderboard-item';
            
            const isCurrentPlayer = currentPlayerName && entry.name === currentPlayerName;
            if (isCurrentPlayer) {
                li.classList.add('player-highlight');
            }

            let medal = '';
            if (i === 0) medal = '🥇 ';
            else if (i === 1) medal = '🥈 ';
            else if (i === 2) medal = '🥉 ';

            li.innerHTML = `
                <div class="rank-name-box">
                    <span class="rank-num">${medal || `${i + 1}.`}</span>
                    <span style="font-weight: 800; color: #ffffff;">${entry.name}</span>
                </div>
                <span class="leaderboard-score" style="color: #ffd54f; font-weight: 800;">${entry.score.toLocaleString()}</span>
            `;
            ul.appendChild(li);
        });
    }

    async savePlayerScore() {
        const nameInput = document.getElementById('player-name-input');
        const name = (nameInput && nameInput.value.trim()) ? nameInput.value.trim() : 'שחקן אנונימי';
        
        localStorage.setItem('sodastream_player_name', name);
        const totalScore = this.getTotalScore();

        const saveBtn = document.getElementById('save-score-btn');
        if (saveBtn) {
            saveBtn.disabled = true;
            saveBtn.textContent = 'שומר אונליין... ⏳';
        }

        let scores = [];
        try {
            const getRes = await fetch(GLOBAL_LEADERBOARD_API);
            if (getRes.ok) {
                scores = await getRes.json();
            }
        } catch (e) {}

        if (!Array.isArray(scores)) scores = [];

        const existingIdx = scores.findIndex(s => s.name === name);
        if (existingIdx !== -1) {
            if (totalScore > scores[existingIdx].score) {
                scores[existingIdx].score = totalScore;
                scores[existingIdx].date = new Date().toISOString();
            }
        } else {
            scores.push({
                name: name,
                score: totalScore,
                date: new Date().toISOString()
            });
        }

        scores.sort((a, b) => b.score - a.score);
        scores = scores.slice(0, 10);

        localStorage.setItem('sodastream_real_leaderboard', JSON.stringify(scores));

        try {
            await fetch(GLOBAL_LEADERBOARD_API, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify(scores)
            });
        } catch (e) {
            console.warn("Online save failed, saved locally:", e);
        }

        sfx.playCashRegister();
        this.fetchAndRenderGlobalLeaderboard();

        if (saveBtn) {
            saveBtn.textContent = 'נשמר בהצלחה! ✓';
        }

        const workspace = document.querySelector('.workspace-panel');
        this.addFloatingText(workspace, 'השיא נשמר בלוח המובילים העולמי! 🏆', 'var(--color-success)');
    }

    triggerGameOver() {
        clearInterval(this.customerSpawnInterval);
        
        const totalScore = this.getTotalScore();
        const finalScoreElem = document.getElementById('final-score');
        if (finalScoreElem) finalScoreElem.textContent = totalScore.toLocaleString();
        
        const isNewRecord = totalScore > this.state.highScore;
        const recordBadge = document.getElementById('new-record-badge');
        
        if (isNewRecord) {
            this.state.highScore = totalScore;
            localStorage.setItem('sodastream_highscore', this.state.highScore.toString());
            if (recordBadge) recordBadge.style.display = 'inline-block';
        } else {
            if (recordBadge) recordBadge.style.display = 'none';
        }

        this.state.customers = [];
        this.renderCustomers();

        this.showModal('gameover-modal');
    }

    resetGame() {
        this.state.coins = 0;
        this.state.diamonds = 0;
        this.state.lives = 3;
        this.state.activeDevice = 'terra';
        this.state.ownedDevices = ['terra'];
        this.state.co2Liters = 60;
        this.state.drinksMade = 0;
        this.state.speedBonuses = 0;
        
        localStorage.setItem('sodastream_coins', '0');
        localStorage.setItem('sodastream_owned_devices', JSON.stringify(['terra']));
        localStorage.setItem('sodastream_active_device', 'terra');
        
        this.clearBottle();

        const saveBtn = document.getElementById('save-score-btn');
        if (saveBtn) {
            saveBtn.disabled = false;
            saveBtn.textContent = 'שמור ניקוד 🏆';
        }

        const nameInput = document.getElementById('player-name-input');
        if (nameInput) nameInput.value = '';

        this.updateUI();
        this.startGameLoops();
    }

    showModal(id) {
        const modal = document.getElementById(id);
        if (modal) modal.classList.add('active');
    }

    hideModal(id) {
        const modal = document.getElementById(id);
        if (modal) modal.classList.remove('active');
    }

    addFloatingText(targetElem, text, color) {
        if (!targetElem) return;
        const rect = targetElem.getBoundingClientRect();
        
        const floatElem = document.createElement('div');
        floatElem.textContent = text;
        floatElem.style.position = 'fixed';
        floatElem.style.left = `${rect.left + rect.width / 2}px`;
        floatElem.style.top = `${rect.top - 10}px`;
        floatElem.style.color = color;
        floatElem.style.fontWeight = '800';
        floatElem.style.fontSize = '14.5px';
        floatElem.style.pointerEvents = 'none';
        floatElem.style.transform = 'translateX(-50%)';
        floatElem.style.zIndex = '1000';
        floatElem.style.transition = 'all 1.1s cubic-bezier(0.075, 0.82, 0.165, 1)';
        floatElem.style.textShadow = '0 2px 8px rgba(0,0,0,0.9)';
        
        document.body.appendChild(floatElem);

        setTimeout(() => {
            floatElem.style.top = `${rect.top - 80}px`;
            floatElem.style.opacity = '0';
        }, 50);

        setTimeout(() => {
            floatElem.remove();
        }, 1150);
    }
}

window.addEventListener('DOMContentLoaded', () => {
    try {
        const game = new SodaStreamTycoonGame();
        game.init();
    } catch (err) {
        console.error("Game initialization error:", err);
    }
});
