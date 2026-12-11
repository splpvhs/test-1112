
        // Restore theme preference immediately
        let savedTheme = null;
        try {
            savedTheme = localStorage.getItem('quizgenius-theme');
        } catch (e) {
            console.warn("Échec de la lecture du thème dans localStorage :", e);
        }
        if (savedTheme === 'dark') {
            document.documentElement.classList.add('dark');
        } else if (savedTheme === 'light') {
            document.documentElement.classList.remove('dark');
        } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
            document.documentElement.classList.add('dark');
        }

        const data = {"title":"Test A - أسئلة تاريخية","quiz":[{"id":"testa-ar-0","question":"في أي عام بدأت الثورة الفرنسية؟","options":["1776","1789","1815"],"correctAnswerIndex":1,"explanation":"بدأت الثورة الفرنسية عام 1789م، وكان اقتحام سجن الباستيل في 14 يوليو 1789م رمزاً لانطلاقها.","questionImage":"images/question_1.jpg","optionsImages":["","",""]},{"id":"testa-ar-1","question":"في أي عام فتح العثمانيون القسطنطينية؟","options":["1482","1258","1453"],"correctAnswerIndex":2,"explanation":"دخلت قوات السلطان محمد الفاتح القسطنطينية في 29 مايو 1453م، مما أنهى الإمبراطورية البيزنطية.","questionImage":"images/question_2.webp","optionsImages":["","",""]},{"id":"testa-ar-2","question":"متى تأسست الدولة الأغلبية","options":["184 هجري","148 هجري","269 هجري","296 هجري"],"correctAnswerIndex":0,"explanation":"أسس إبراهيم بن الأغلب الدولة الأغلبية في عام 184 هجري","questionImage":"images/question_3.jpg","optionsImages":["","","",""]},{"id":"testa-ar-3","question":"في أي عام انهار جدار برلين؟","options":["1985","1991","1989"],"correctAnswerIndex":2,"explanation":"في عام 1989م، وبعد فتح المجر حدودها مع النمسا وتدفق أعداد كبيرة من الألمان الشرقيين إلى الغرب، انهار جدار برلين في نوفمبر من العام نفسه.","questionImage":"images/question_4.jpg","optionsImages":["","",""]},{"id":"testa-ar-4","question":"في أي عام هبط الإنسان على سطح القمر لأول مرة؟","options":["1965","1972","1969"],"correctAnswerIndex":2,"explanation":"في عام 1969م، أصبح نيل أرمسترونغ أول إنسان يمشي على سطح القمر ضمن مهمة أبولو 11.","questionImage":"images/question_5.jpg","optionsImages":["","",""]},{"id":"testa-ar-5","question":"في أي عام وصل كريستوفر كولومبوس القارة الأمريكية؟","options":["1492","1453"],"correctAnswerIndex":0,"explanation":"وصل كولومبوس إلى القارة الأمريكية عام 1492م، وهو العام نفسه الذي سقطت فيه غرناطة.","questionImage":"images/question_6.jpg","optionsImages":["",""]},{"id":"testa-ar-6","question":"في أي عام وقعت معركة حطين؟","options":["1258","1187","1099"],"correctAnswerIndex":1,"explanation":"انتصر صلاح الدين الأيوبي في معركة حطين عام 1187م، مما مهد لتحرير القدس.","questionImage":"images/question_7.jpg","optionsImages":["","",""]},{"id":"testa-ar-7","question":"من هو أول من طاف حول الأرض بحراً؟","options":["ماجلان","كولومبوس"],"correctAnswerIndex":0,"explanation":"انطلقت أول رحلة للطواف حول الأرض بقيادة فرديناند ماجلان (1519–1522م)، وأتمّها طاقمه بقيادة إلكانو بعد وفاته.","questionImage":"images/question_8.jpg","optionsImages":["",""]}],"flashcards":[{"id":"fc-testa-ar-0","front":"في أي عام بدأت الثورة الفرنسية؟","back":"1789","frontImage":"images/flashcard_1_front.jpg"},{"id":"fc-testa-ar-1","front":"في أي عام فتح العثمانيون القسطنطينية؟","back":"1453","frontImage":"images/flashcard_2_front.webp"},{"id":"fc-testa-ar-2","front":"تى تأسست الدولة الأغلبية","back":"184 هجري","frontImage":"images/flashcard_3_front.jpg"},{"id":"fc-testa-ar-3","front":"في أي عام انهار جدار برلين؟","back":"1989","frontImage":"images/flashcard_4_front.jpg"},{"id":"fc-testa-ar-4","front":"في أي عام هبط الإنسان على سطح القمر لأول مرة؟","back":"1969","frontImage":"images/flashcard_5_front.jpg"},{"id":"fc-testa-ar-5","front":"في أي عام وصل كريستوفر كولومبوس القارة الأمريكية؟","back":"1492","frontImage":"images/flashcard_6_front.jpg"},{"id":"fc-testa-ar-6","front":"في أي عام وقعت معركة حطين؟","back":"1187","frontImage":"images/flashcard_7_front.jpg"},{"id":"fc-testa-ar-7","front":"من هو أول من طاف حول الأرض بحراً؟","back":"ماجلان","frontImage":"images/flashcard_8_front.jpg"}],"institutionName":"L'espoir collège et lycée privés ","institutionLogo":"images/logo.png","institutionAddress":"Rue EL Habib Karma, Nabeul, Tunisia","institutionPhone":"+21697466927","institutionFacebook":"https://www.facebook.com/ESPOIR.college.et.lycee/?locale=fr_FR","institutionInstagram":"","institutionTiktok":"","institutionTwitter":"","institutionMapsUrl":"https://maps.app.goo.gl/VyPbqWgYx7ciHEuP7","institutionMapImage":"","institutionGalleryImages":["images/gallery_1.jpg","images/gallery_2.jpg","images/gallery_3.jpg","images/gallery_4.jpg","images/gallery_5.jpg","images/gallery_6.jpg","images/gallery_7.jpg","images/gallery_8.jpg"],"institutionWelcomeMessage":"Bienvenue !  Chaque question est une étape de plus vers ta réussite : donne le meilleur de toi-même","sources":[]};
        let view = 'selection'; 
        let currentIdx = 0;
        let score = 0;
        let answers = [];
        let quizSet = [...data.quiz];
        let quizMode = 'quiz'; // 'quiz' or 'test'
        let animateQuestionTransition = false;
        
        let timerInterval = null;
        let testStartTime = 0;
        let elapsedTimeStr = "00:00.00";

        const stopTimer = () => {
            if (timerInterval) {
                cancelAnimationFrame(timerInterval);
                timerInterval = null;
            }
        };

        
        (function initAuroraBackground() {
            const canvas = document.getElementById('auroraCanvas');
            if (!canvas) return;
            const ctx = canvas.getContext('2d');
            if (!ctx) return;

            let width = 0;
            let height = 0;
            let stars = [];
            const STAR_COUNT = 65;
            let auroraActive = false;
            let auroraRafId = null;

            function initStars() {
                stars = [];
                for (let i = 0; i < STAR_COUNT; i++) {
                    stars.push({
                        x: Math.random(),
                        y: Math.random(),
                        radius: Math.random() * 1.2 + 0.6,
                        speed: Math.random() * 0.0008 + 0.0003,
                        alpha: Math.random() * 0.5 + 0.4,
                        pulse: Math.random() * Math.PI
                    });
                }
            }

            function resizeAurora() {
                const dpr = Math.min(window.devicePixelRatio || 1, 2);
                width = window.innerWidth;
                height = window.innerHeight;
                canvas.width = width * dpr;
                canvas.height = height * dpr;
                ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
                if (stars.length === 0) {
                    initStars();
                }
            }

            function waveY(x, w, h, baseRatio, amp1, amp2, phase) {
                const nx = x / w;
                const mainWave = Math.sin(nx * Math.PI * 2.15 + phase) * amp1;
                const secondaryWave = Math.cos(nx * Math.PI * 1.1 - 0.6) * amp2;
                const tilt = (0.5 - nx) * h * 0.14;
                return h * baseRatio + mainWave + secondaryWave + tilt;
            }

            function drawRibbon(w, h, opts) {
                const {
                    baseRatio,
                    thickness,
                    amp1,
                    amp2,
                    phase,
                    stops,
                    blurPx,
                    alpha = 1,
                    composite = 'source-over'
                } = opts;

                ctx.save();
                ctx.globalCompositeOperation = composite;
                ctx.globalAlpha = alpha;
                if (blurPx > 0) {
                    ctx.filter = 'blur(' + blurPx + 'px)';
                }

                const steps = 120;
                const topPts = [];
                const botPts = [];

                for (let i = 0; i <= steps; i++) {
                    const x = (i / steps) * w;
                    const centerY = waveY(x, w, h, baseRatio, amp1, amp2, phase);
                    const widthFactor = 0.65 + (i / steps) * 0.85;
                    const halfThick = (h * thickness * widthFactor) / 2;
                    topPts.push({ x, y: centerY - halfThick });
                    botPts.push({ x, y: centerY + halfThick });
                }

                const grad = ctx.createLinearGradient(0, h * 0.85, w, h * 0.1);
                for (let s = 0; s < stops.length; s++) {
                    grad.addColorStop(stops[s][0], stops[s][1]);
                }

                ctx.beginPath();
                ctx.moveTo(topPts[0].x, topPts[0].y);
                for (let i = 1; i < topPts.length; i++) {
                    ctx.lineTo(topPts[i].x, topPts[i].y);
                }
                for (let i = botPts.length - 1; i >= 0; i--) {
                    ctx.lineTo(botPts[i].x, botPts[i].y);
                }
                ctx.closePath();

                ctx.fillStyle = grad;
                ctx.fill();
                ctx.restore();
            }

            function drawAmbientGlows(w, h) {
                let g = ctx.createRadialGradient(w * 0.86, h * 0.06, 10, w * 0.82, h * 0.12, Math.max(w, h) * 0.42);
                g.addColorStop(0, 'rgba(25, 195, 255, 0.85)');
                g.addColorStop(0.5, 'rgba(35, 95, 220, 0.45)');
                g.addColorStop(1, 'rgba(10, 10, 35, 0)');
                ctx.fillStyle = g;
                ctx.fillRect(0, 0, w, h);

                g = ctx.createRadialGradient(w * 0.18, h * 0.25, 20, w * 0.22, h * 0.3, Math.max(w, h) * 0.55);
                g.addColorStop(0, 'rgba(72, 16, 138, 0.65)');
                g.addColorStop(1, 'rgba(9, 7, 26, 0)');
                ctx.fillStyle = g;
                ctx.fillRect(0, 0, w, h);

                g = ctx.createRadialGradient(w * 0.85, h * 0.85, 20, w * 0.8, h * 0.8, Math.max(w, h) * 0.55);
                g.addColorStop(0, 'rgba(118, 24, 128, 0.55)');
                g.addColorStop(0.55, 'rgba(28, 14, 72, 0.45)');
                g.addColorStop(1, 'rgba(9, 7, 26, 0)');
                ctx.fillStyle = g;
                ctx.fillRect(0, 0, w, h);
            }

            function updateAndDrawStars(w, h) {
                ctx.save();
                for (let i = 0; i < stars.length; i++) {
                    const star = stars[i];
                    star.y -= star.speed;
                    star.pulse += 0.02;

                    if (star.y < -0.05) {
                        star.y = 1.05;
                        star.x = Math.random();
                    }

                    const currentAlpha = star.alpha + Math.sin(star.pulse) * 0.2;
                    const finalAlpha = Math.max(0.1, Math.min(1, currentAlpha));
                    const posX = star.x * w;
                    const posY = star.y * h;

                    const glow = ctx.createRadialGradient(posX, posY, 0, posX, posY, star.radius * 3.5);
                    glow.addColorStop(0, 'rgba(255, 255, 255, ' + finalAlpha + ')');
                    glow.addColorStop(0.5, 'rgba(235, 220, 255, ' + (finalAlpha * 0.4) + ')');
                    glow.addColorStop(1, 'rgba(255, 255, 255, 0)');

                    ctx.fillStyle = glow;
                    ctx.beginPath();
                    ctx.arc(posX, posY, star.radius * 3.5, 0, Math.PI * 2);
                    ctx.fill();
                }
                ctx.restore();
            }

            function animateAurora() {
                if (!auroraActive) {
                    auroraRafId = null;
                    return;
                }
                if (width <= 0 || height <= 0) {
                    resizeAurora();
                }
                ctx.clearRect(0, 0, width, height);

                const bgGrad = ctx.createLinearGradient(0, 0, width, height);
                bgGrad.addColorStop(0, '#09071d');
                bgGrad.addColorStop(0.5, '#11092e');
                bgGrad.addColorStop(1, '#160a30');
                ctx.fillStyle = bgGrad;
                ctx.fillRect(0, 0, width, height);

                drawAmbientGlows(width, height);

                drawRibbon(width, height, {
                    baseRatio: 0.56, thickness: 0.36, amp1: height * 0.14, amp2: height * 0.06,
                    phase: 0.3, blurPx: 34, alpha: 0.85,
                    stops: [
                        [0.0, '#1c1259'], [0.28, '#5a189a'], [0.55, '#c9186b'],
                        [0.82, '#f75c3c'], [1.0, '#ffd166']
                    ]
                });

                drawRibbon(width, height, {
                    baseRatio: 0.52, thickness: 0.21, amp1: height * 0.14, amp2: height * 0.06,
                    phase: 0.3, blurPx: 18, alpha: 0.95, composite: 'screen',
                    stops: [
                        [0.0, 'rgba(58, 45, 180, 0.45)'], [0.25, 'rgba(155, 35, 165, 0.8)'],
                        [0.52, 'rgba(235, 38, 125, 0.9)'], [0.76, 'rgba(255, 112, 48, 0.95)'],
                        [1.0, 'rgba(255, 224, 102, 0.95)']
                    ]
                });

                drawRibbon(width, height, {
                    baseRatio: 0.50, thickness: 0.08, amp1: height * 0.14, amp2: height * 0.06,
                    phase: 0.3, blurPx: 12, alpha: 0.75, composite: 'lighter',
                    stops: [
                        [0.0, 'rgba(120, 60, 220, 0)'], [0.35, 'rgba(255, 90, 165, 0.35)'],
                        [0.68, 'rgba(255, 155, 65, 0.65)'], [1.0, 'rgba(255, 242, 165, 0.85)']
                    ]
                });

                updateAndDrawStars(width, height);
                auroraRafId = requestAnimationFrame(animateAurora);
            }

            window.addEventListener('resize', resizeAurora);
            initStars();

            window.setAuroraActive = (active) => {
                const scene = document.getElementById('aurora-bg-scene');
                if (scene) {
                    if (active) {
                        scene.classList.add('is-active');
                    } else {
                        scene.classList.remove('is-active');
                    }
                }
                auroraActive = !!active;
                if (auroraActive) {
                    resizeAurora();
                    if (!auroraRafId) {
                        auroraRafId = requestAnimationFrame(animateAurora);
                    }
                }
            };
        })();
  
        
        
        // Sounds Configuration & MP3 + Web Audio Fallback State
        let soundsEnabled = true;
        let soundVolume = 1.0; // Volume from 0.0 (0%) to 1.0 (100%)
        let audioCtx = null;
        const sfxElements = {};
        const sfxStatus = {}; // 'ready' | 'error'
        
        // Restore sound settings from localStorage
        try {
            const savedVol = localStorage.getItem('quizgenius-sound-volume');
            if (savedVol !== null) {
                soundVolume = parseFloat(savedVol);
                if (isNaN(soundVolume) || soundVolume < 0) soundVolume = 0;
                if (soundVolume > 1) soundVolume = 1;
                soundsEnabled = soundVolume > 0;
            }
        } catch(e) {}

        function playBeep(freq, type, duration, delay = 0, customVol = 1.0) {
            if (!soundsEnabled || soundVolume <= 0) return;
            try {
                if (!audioCtx) {
                    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
                }
                if (audioCtx.state === 'suspended') {
                    audioCtx.resume();
                }
                const osc = audioCtx.createOscillator();
                const gain = audioCtx.createGain();
                osc.type = type;
                osc.frequency.setValueAtTime(freq, audioCtx.currentTime + delay);
                
                const peakGain = 0.15 * soundVolume * customVol;
                gain.gain.setValueAtTime(peakGain, audioCtx.currentTime + delay);
                gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + delay + duration);
                
                osc.connect(gain);
                gain.connect(audioCtx.destination);
                
                osc.start(audioCtx.currentTime + delay);
                osc.stop(audioCtx.currentTime + delay + duration);
            } catch (e) {
                console.error("Audio Context Init / Beep error:", e);
            }
        }
        
        function initSfx(key, fileName) {
            if (sfxElements[key]) return sfxElements[key];
            const el = new Audio('audio/' + fileName);
            el.preload = 'auto';
            el.addEventListener('canplaythrough', () => {
                sfxStatus[key] = 'ready';
            }, { once: true });
            el.addEventListener('error', () => {
                if (el.getAttribute('data-fallback-tried') !== '1') {
                    el.setAttribute('data-fallback-tried', '1');
                    el.src = fileName;
                    el.load();
                } else {
                    sfxStatus[key] = 'error';
                }
            });
            sfxElements[key] = el;
            return el;
        }

        function playSynthSuccess() {
            playBeep(523.25, 'sine', 0.12, 0);       // C5
            playBeep(659.25, 'sine', 0.18, 0.08);   // E5
        }

        function playSynthFailure() {
            playBeep(220, 'sawtooth', 0.15, 0, 0.7);
            playBeep(160, 'sawtooth', 0.25, 0.1, 0.8);
        }

        function playSynthCelebration(isGreat = true) {
            if (isGreat) {
                playBeep(523.25, 'triangle', 0.18, 0.00);
                playBeep(659.25, 'triangle', 0.18, 0.12);
                playBeep(783.99, 'triangle', 0.20, 0.24);
                playBeep(1046.50, 'sine', 0.55, 0.38, 1.2);
                playBeep(659.25, 'sine', 0.50, 0.38, 0.7);
                playBeep(783.99, 'sine', 0.50, 0.38, 0.7);
            } else {
                playBeep(440.00, 'sine', 0.18, 0.00);
                playBeep(554.37, 'sine', 0.18, 0.14);
                playBeep(659.25, 'sine', 0.35, 0.28);
                playBeep(880.00, 'sine', 0.45, 0.42);
            }
        }

        function playSfxFile(key, fileName, fallbackFn) {
            if (!soundsEnabled || soundVolume <= 0) return;
            if (sfxStatus[key] === 'error') {
                fallbackFn();
                return;
            }
            try {
                const el = initSfx(key, fileName);
                el.pause();
                try {
                    el.currentTime = 0;
                } catch (e) {}
                el.volume = Math.max(0, Math.min(1, soundVolume));
                const playPromise = el.play();
                if (playPromise && typeof playPromise.catch === 'function') {
                    playPromise.catch(() => {
                        fallbackFn();
                    });
                }
            } catch (e) {
                fallbackFn();
            }
        }

        function playSuccess() {
            playSfxFile('correct', 'correct.mp3', playSynthSuccess);
        }
        
        function playFailure() {
            playSfxFile('incorrect', 'incorrect.mp3', playSynthFailure);
        }
        
        function playCountdown() {
            playBeep(880, 'sine', 0.08);
        }
        
        function playStart() {
            playBeep(1046.50, 'sine', 0.35);
        }

        // Son de célébration à la fin d'une série / feedback
        function playCelebration(isGreat = true) {
            if (!soundsEnabled || soundVolume <= 0) return;
            try {
                if (window.warmUpAudio) window.warmUpAudio();
                playSfxFile('celebration', 'celebration.mp3', () => playSynthCelebration(isGreat));
            } catch(e) {
                console.warn("Celebration sound error:", e);
            }
        }
        window.playCelebration = playCelebration;

        window.warmUpAudio = () => {
            try {
                if (!audioCtx) {
                    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
                }
                if (audioCtx && audioCtx.state === 'suspended') {
                    audioCtx.resume();
                }
            } catch (e) {
                console.warn("Audio Context Warm-Up Error:", e);
            }
        };

        function updateSoundUI() {
            const icon = document.getElementById('sound-icon');
            const slider = document.getElementById('sound-volume-slider');
            const pctText = document.getElementById('sound-volume-pct');
            const pct = Math.round(soundVolume * 100);

            if (slider) slider.value = pct;
            if (pctText) pctText.textContent = pct + '%';

            if (icon) {
                if (pct === 0 || !soundsEnabled) {
                    icon.textContent = '🔇';
                } else if (pct < 40) {
                    icon.textContent = '🔈';
                } else if (pct < 75) {
                    icon.textContent = '🔉';
                } else {
                    icon.textContent = '🔊';
                }
            }
        }

        // Setup sound controls (volume slider popup + events)
        function initSoundControls() {
            const soundToggleBtn = document.getElementById('sound-toggle');
            const sliderPopup = document.getElementById('sound-slider-popup');
            const volumeSlider = document.getElementById('sound-volume-slider');
            const quickMuteBtn = document.getElementById('sound-quick-mute-btn');
            const testBtn = document.getElementById('sound-test-btn');

            updateSoundUI();

            if (soundToggleBtn && sliderPopup) {
                soundToggleBtn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    if (window.warmUpAudio) window.warmUpAudio();
                    sliderPopup.classList.toggle('hidden');
                });

                // Close popup when clicking outside
                document.addEventListener('click', (e) => {
                    if (!sliderPopup.contains(e.target) && e.target !== soundToggleBtn) {
                        sliderPopup.classList.add('hidden');
                    }
                });
            }

            if (volumeSlider) {
                volumeSlider.addEventListener('input', (e) => {
                    const val = parseInt(e.target.value, 10);
                    soundVolume = val / 100;
                    soundsEnabled = soundVolume > 0;
                    Object.values(sfxElements).forEach(el => {
                        if (el) el.volume = Math.max(0, Math.min(1, soundVolume));
                    });
                    updateSoundUI();
                    try {
                        localStorage.setItem('quizgenius-sound-volume', soundVolume.toString());
                    } catch(err) {}
                });
            }

            if (quickMuteBtn) {
                quickMuteBtn.addEventListener('click', () => {
                    if (soundVolume > 0) {
                        window._previousSoundVolume = soundVolume;
                        soundVolume = 0;
                        soundsEnabled = false;
                    } else {
                        soundVolume = window._previousSoundVolume || 1.0;
                        soundsEnabled = true;
                    }
                    Object.values(sfxElements).forEach(el => {
                        if (el) {
                            el.volume = Math.max(0, Math.min(1, soundVolume));
                            if (!soundsEnabled) el.pause();
                        }
                    });
                    updateSoundUI();
                    try {
                        localStorage.setItem('quizgenius-sound-volume', soundVolume.toString());
                    } catch(err) {}
                    if (soundsEnabled) {
                        playSuccess();
                    }
                });
            }

            if (testBtn) {
                testBtn.addEventListener('click', () => {
                    if (window.warmUpAudio) window.warmUpAudio();
                    if (soundVolume === 0) {
                        soundVolume = 1.0;
                        soundsEnabled = true;
                        updateSoundUI();
                    }
                    playSuccess();
                });
            }
        }

        // Initialize sound UI & preload custom SFX when document is ready
        setTimeout(() => {
            initSoundControls();
            initSfx('correct', 'correct.mp3');
            initSfx('incorrect', 'incorrect.mp3');
            initSfx('celebration', 'celebration.mp3');
        }, 50);

        // --- Background Music System ---
        const musicFiles = ["music1.mp3","music2.mp3","music3.mp3","music4.mp3","music5.mp3"];
        let currentMusicIdx = 0;
        let musicPlaying = false;
        let musicAudio = null;

        function getTrackPath(fileName) {
            // Check both audio/ folder and root directory
            return "audio/" + fileName;
        }

        function initMusic() {
            if (!musicAudio) {
                musicAudio = document.getElementById('bg-music');
                if (musicAudio) {
                    musicAudio.src = getTrackPath(musicFiles[currentMusicIdx]);
                    musicAudio.volume = 0.25; // Balanced background volume
                    
                    // Automatically play next when track ends
                    musicAudio.addEventListener('ended', playNextMusic);
                    
                    // Fallback to root path if audio/ is not found
                    musicAudio.addEventListener('error', (e) => {
                        if (musicAudio.src.includes('audio/')) {
                            musicAudio.src = musicFiles[currentMusicIdx];
                        } else {
                            console.warn("Fichier audio non trouvé ou impossible à lire : " + musicFiles[currentMusicIdx]);
                        }
                    });
                }
            }
        }

        function toggleMusic() {
            initMusic();
            if (!musicAudio) return;

            // Warm up audio context
            if (window.warmUpAudio) window.warmUpAudio();

            const PLAY_SVG = '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.14v14l11-7-11-7z"/></svg>';
            const PAUSE_SVG = '<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="4" width="4" height="16" rx="1.2"/><rect x="14" y="4" width="4" height="16" rx="1.2"/></svg>';

            const toggleBtn = document.getElementById('music-toggle');
            const icon = document.getElementById('music-icon');
            const trackInfo = document.getElementById('music-track-info');

            if (musicPlaying) {
                musicAudio.pause();
                musicPlaying = false;
                if (icon) icon.innerHTML = PLAY_SVG;
                if (toggleBtn) toggleBtn.classList.remove('is-playing');
                if (trackInfo) {
                    trackInfo.classList.add('hidden');
                }
            } else {
                musicAudio.play().then(() => {
                    musicPlaying = true;
                    if (icon) icon.innerHTML = PAUSE_SVG;
                    if (toggleBtn) toggleBtn.classList.add('is-playing');
                    if (trackInfo) {
                        trackInfo.textContent = musicFiles[currentMusicIdx];
                        trackInfo.classList.remove('hidden');
                    }
                }).catch(err => {
                    console.warn("Échec du démarrage de l'audio (politique du navigateur ou fichier absent).", err);
                    musicPlaying = true;
                    if (icon) icon.innerHTML = PAUSE_SVG;
                    if (toggleBtn) toggleBtn.classList.add('is-playing');
                    if (trackInfo) {
                        trackInfo.textContent = musicFiles[currentMusicIdx];
                        trackInfo.classList.remove('hidden');
                    }
                });
            }
        }

        window.toggleMusic = toggleMusic;
        window.startBackgroundMusic = () => {
            initMusic();
            if (musicAudio && !musicPlaying) {
                toggleMusic();
            }
        };

        function playNextMusic() {
            initMusic();
            if (!musicAudio) return;

            currentMusicIdx = (currentMusicIdx + 1) % musicFiles.length;
            musicAudio.src = getTrackPath(musicFiles[currentMusicIdx]);
            musicAudio.load();

            const icon = document.getElementById('music-icon');
            const trackInfo = document.getElementById('music-track-info');

            if (musicPlaying) {
                musicAudio.play().then(() => {
                    if (trackInfo) {
                        trackInfo.textContent = musicFiles[currentMusicIdx];
                        trackInfo.classList.remove('hidden');
                    }
                }).catch(err => {
                    console.warn("Lecture du morceau suivant échouée :", err);
                });
            } else {
                if (trackInfo) {
                    trackInfo.textContent = musicFiles[currentMusicIdx];
                }
            }
        }

        // Setup background music event listeners
        const musicToggleBtn = document.getElementById('music-toggle');
        if (musicToggleBtn) {
            musicToggleBtn.addEventListener('click', toggleMusic);
        }

        const musicNextBtn = document.getElementById('music-next');
        if (musicNextBtn) {
            musicNextBtn.addEventListener('click', playNextMusic);
        }
  
        
        
        // Language System Translation Dictionaries
        const T = {
            fr: {
                headerDesc: "Module interactif d'apprentissage",
                soundOn: "Sons activés",
                soundOff: "Sons désactivés",
                soundSliderLabel: "Effets sonores",
                quickMute: "Muet / Activer",
                testSound: "Tester 🔔",
                methodsTitle: "Méthodes Révision",
                methodsSub: "Sélectionnez le mode de pratique",
                quizTitle: "QUIZ CLASSIC",
                quizSub: "Mode progressif avec explications",
                quizCount: "questions",
                flashcardsTitle: "FLASHCARDS",
                flashcardsSub: "Fiches interactives recto/verso",
                flashcardsCount: "cartes",
                testTitle: "TEST CHRONO",
                testSub: "Réponse immédiate, temps compté",
                testMode: "Mode Chrono",
                sourcesTitle: "Sources consultées :",
                question: "Question",
                answerLabel: "Réponse",
                next: "Suivant ➔",
                getReady: "Préparez-vous !",
                getReadySub: "Prenez place, le test chronométré va commencer...",
                preparing: "Optimisation & Chargement...",
                preparingSub: "Veuillez patienter, nous préparons les visuels et optimisons le chronomètre pour garantir un départ parfait à la milliseconde près...",
                timerActive: "Sons de décompte actifs",
                testChrono: "⚡ TEST CHRONO",
                elapsedTime: "Temps Écoulé",
                score: "Score :",
                successRate: "de réussite",
                correct: "✓ Correct",
                incorrect: "✗ Erreur",
                correctAnswer: "Bonne réponse :",
                sessionRecap: "Récapitulatif de la session",
                correctAnswers: "Réponses Justes",
                accuracyObtained: "Précision obtenue",
                reviewErrors: "🔄 RÉVISER MES ERREURS",
                exportFeedback: "📸 EXPORTER LE FEEDBACK (PHOTO)",
                mainMenu: "MENU PRINCIPAL",
                restart: "Tout recommencer",
                restartQuiz: "🔄 RECOMMENCER LE QUIZ",
                restartTest: "⏱️ RECOMMENCER LE TEST",
                backToMenu: "➔ Retour au menu",
                clickToFlip: "Cliquer pour tourner",
                generatingImg: "Génération de l'image...",
                evaluationReport: "RAPPORT DE RÉSULTATS D'ÉVALUATION",
                studyMode: "Mode d'étude",
                classicStudy: "Classique",
                dateTimeLabel: "Date & Heure",
                atTime: " à ",
                yourScore: "Votre score final",
                questionStatus: "Statut des questions",
                performanceRemarquable: "Performance Remarquable !",
                remarquableMsg: "Ce résultat exceptionnel est le fruit précieux de votre travail persévérant. Pour franchir avec succès les prochaines étapes ou aborder de nouveaux thèmes, conservez cette belle motivation et cette persévérance : vous avez prouvé que vous êtes pleinement capable de réussir !",
                tresProche: "Très proche du but !",
                tresProcheMsg: "Vous êtes extrêmement proche de réussir pleinement cette étape ! Encore un petit effort de travail et d'assimilation, et vous récolterez immédiatement tous les fruits de vos efforts de révision.",
                poursuivezEfforts: "Poursuivez vos efforts !",
                poursuivezEffortsMsg: "Redoublez d'engagement pour obtenir de bien meilleurs résultats au prochain essai. Rien n'est insurmontable, tout dépend simplement de votre régularité et de votre persévérance !",
                continuezEtudier: "Continuez d'étudier !",
                continuezEtudierMsg: "Prenez le temps d'approfondir l'étude de vos cours, puis refaites ce test pour constater par vous-même l'impact formidable d'un entraînement sérieux et rigoureux. Vous allez progresser !",
                historyTitle: "Historique des tentatives",
                historyEmpty: "Aucune tentative précédente enregistrée.",
                dateLabel: "Date",
                scoreLabel: "Score",
                modeLabel: "Mode",
                clearHistory: "Effacer l'historique",
                exportHistory: "📸 EXPORTER L'HISTORIQUE (PHOTO)",
                historyReport: "RAPPORT DE L'HISTORIQUE DES ÉVALUATIONS",
                exportDate: "Date d'export",
                partLabel: "Partie "
            },
            en: {
                headerDesc: "Interactive Learning Module",
                soundOn: "Sounds enabled",
                soundOff: "Sounds disabled",
                soundSliderLabel: "Sound effects",
                quickMute: "Mute / Unmute",
                testSound: "Test 🔔",
                methodsTitle: "Revision Methods",
                methodsSub: "Select practice mode",
                quizTitle: "CLASSIC QUIZ",
                quizSub: "Progressive mode with explanations",
                quizCount: "questions",
                flashcardsTitle: "FLASHCARDS",
                flashcardsSub: "Interactive double-sided cards",
                flashcardsCount: "cards",
                testTitle: "TIME TRIAL",
                testSub: "Immediate response, timed trial",
                testMode: "Time Battle",
                sourcesTitle: "Sources consulted:",
                question: "Question",
                answerLabel: "Answer",
                next: "Next ➔",
                getReady: "Get Ready!",
                getReadySub: "Get comfortable, the quiz is starting...",
                preparing: "Optimizing & Loading...",
                preparingSub: "Please wait, we are preparing visuals and optimizing the timer to ensure a synchronized and flawless start...",
                timerActive: "Countdown sounds enabled",
                testChrono: "⚡ TIME TRIAL",
                elapsedTime: "Time Elapsed",
                score: "Score:",
                successRate: "success rate",
                correct: "✓ Correct",
                incorrect: "✗ Error",
                correctAnswer: "Correct answer:",
                sessionRecap: "Session Recap",
                correctAnswers: "Correct Answers",
                accuracyObtained: "Accuracy obtained",
                reviewErrors: "🔄 REVIEW MY ERRORS",
                exportFeedback: "📸 EXPORT FEEDBACK (PHOTO)",
                mainMenu: "MAIN MENU",
                restart: "Restart entirely",
                restartQuiz: "🔄 RESTART THE QUIZ",
                restartTest: "⏱️ RESTART THE TEST",
                backToMenu: "➔ Back to menu",
                clickToFlip: "Click to flip",
                generatingImg: "Generating image...",
                evaluationReport: "EVALUATION RESULTS REPORT",
                studyMode: "Study Mode",
                classicStudy: "Classic",
                dateTimeLabel: "Date & Time",
                atTime: " at ",
                yourScore: "Your final score",
                questionStatus: "Question Status",
                performanceRemarquable: "Outstanding Performance!",
                remarquableMsg: "This exceptional result is the valuable fruit of your persistent work. To successfully take the next steps or tackle new topics, keep up this great motivation and perseverance: you have proven that you are fully capable of succeeding!",
                tresProche: "Very close to the goal!",
                tresProcheMsg: "You are extremely close to fully succeeding in this stage! Just a little more studying and assimilation, and you will immediately reap the fruits of your revision efforts.",
                poursuivezEfforts: "Keep up the effort!",
                poursuivezEffortsMsg: "Increase your commitment to get much better results next time. Nothing is insurmountable, it all simply depends on your regularity and perseverance!",
                continuezEtudier: "Keep studying!",
                continuezEtudierMsg: "Take time to study your courses more deeply, and then take this test again to see for yourself the tremendous impact of serious and rigorous practice. You will progress!",
                historyTitle: "Attempt History",
                historyEmpty: "No previous attempts recorded.",
                dateLabel: "Date",
                scoreLabel: "Score",
                modeLabel: "Mode",
                clearHistory: "Clear history",
                exportHistory: "📸 EXPORT HISTORY (PHOTO)",
                historyReport: "EVALUATION HISTORY REPORT",
                exportDate: "Export Date",
                partLabel: "Part "
            },
            ar: {
                headerDesc: "وحدة تعلم تفاعلية",
                soundOn: "تم تفعيل الأصوات",
                soundOff: "تم تعطيل الأصوات",
                soundSliderLabel: "المؤثرات الصوتية",
                quickMute: "كتم / تفعيل",
                testSound: "تجربة 🔔",
                methodsTitle: "طرق المراجعة",
                methodsSub: "اختر طريقة التدريب",
                quizTitle: "اختبار كلاسيكي",
                quizSub: "نمط تدريجي مع التفاسير",
                quizCount: "أسئلة",
                flashcardsTitle: "بطاقات تعليمية",
                flashcardsSub: "بطاقات تفاعلية بوجهين",
                flashcardsCount: "بطاقة",
                testTitle: "امتحان مؤقت",
                testSub: "إجابة فورية، وقت محدود",
                testMode: "الحرب ضد الوقت",
                sourcesTitle: "المصادر المستند إليها:",
                question: "سؤال",
                answerLabel: "الإجابة",
                next: "التالي ➔",
                getReady: "استعدوا!",
                getReadySub: "خذ مكانك، الامتحان المؤقت سيبدأ قريباً...",
                preparing: "تحسين وتجهيز...",
                preparingSub: "يرجى الانتظار، نقوم بتحميل وتحسين الصور والمؤقت لضمان بدء متزامن ودقيق بالملي ثانية...",
                timerActive: "أصوات الدق نشطة",
                testChrono: "⚡ امتحان مؤقت",
                elapsedTime: "الوقت المنقضي",
                score: "النتيجة:",
                successRate: "نسبة النجاح",
                correct: "✓ صحيح",
                incorrect: "✗ خطأ",
                correctAnswer: "الإجابة الصحيحة:",
                sessionRecap: "ملخص الجلسة",
                correctAnswers: "الإجابات الصحيحة",
                accuracyObtained: "الدقة المحققة",
                reviewErrors: "🔄 مراجعة الأخطاء وتعديلها",
                exportFeedback: "📸 تصدير النتيجة (صورة)",
                mainMenu: "القائمة الرئيسية",
                restart: "إعادة البدء بالكامل",
                restartQuiz: "🔄 إعادة الكويز",
                restartTest: "⏱️ إعادة الامتحان المؤقت",
                backToMenu: "➔ العودة للقائمة",
                clickToFlip: "اضغط لقلب البطاقة",
                generatingImg: "جاري توليد الصورة...",
                evaluationReport: "تقرير نتائج التقييم",
                studyMode: "نمط الدراسة",
                classicStudy: "كلاسيكي",
                dateTimeLabel: "التاريخ والوقت",
                atTime: " في ",
                yourScore: "نتيجة تقييمك النهائية",
                questionStatus: "حالة الأسئلة",
                performanceRemarquable: "أداء متميز ورائع!",
                remarquableMsg: "هذه النتيجة الاستثنائية هي الثمرة الثمينة لعملك الدؤوب ومثابرتك. لتجاوز الخطوات التالية بنجاح أو خوض مواضيع جديدة، حافظ على هذا الشغف الكبير والعزيمة الفولاذية، فلقد أثبتّ جدارتك وقدرتك الكاملة على النجاح!",
                tresProche: "قريب جداً من الهدف!",
                tresProcheMsg: "أنت قريب جداً من النجاح الكامل في هذه المرحلة! بذل جهد إضافي بسيط في المراجعة والاستيعاب وسيحصد ثمار ما زرعه عقلك قريباً جداً.",
                poursuivezEfforts: "تابع بذل الجهود!",
                poursuivezEffortsMsg: "ضاعف التزامك وجديتك للحصول على نتائج أفضل بكثير في المرة القادمة. لا يوجد مستحيل، فالأمر يرتبط فقط بمدى استمراريتك ومثابرتك الدائمة!",
                continuezEtudier: "واصل الدراسة والمطالعة!",
                continuezEtudierMsg: "خذ الوقت الكافي لتعميق ففهمك واستيعاب فصول مقررك، ثم أعد هذا التقييم لتشهد بنفسك الأثر البالغ والتحسن الفارق للتدريب المنظم والشامل. أنت حتماً ستتقدم!",
                historyTitle: "سجل المحاولات",
                historyEmpty: "لم يتم تسجيل أي محاولات سابقة.",
                dateLabel: "التاريخ",
                scoreLabel: "النتيجة",
                modeLabel: "الوضع",
                clearHistory: "مسح السجل",
                exportHistory: "📸 تصدير السجل (صورة)",
                historyReport: "تقرير سجل التقييمات",
                exportDate: "تاريخ التصدير",
                partLabel: "الجزء "
            }
        };

        let currentLang = 'fr';
        
        function t(key) {
            return T[currentLang]?.[key] || T['fr']?.[key] || '';
        }

        window.changeLang = (lang) => {
            // Language is locked at export
        };

        function updateLanguageUI() {
            const desc = document.getElementById('header-desc');
            if (desc) {
                desc.textContent = t('headerDesc');
            }
            
            const soundLbl = document.getElementById('sound-label');
            if (soundLbl) {
                soundLbl.textContent = soundsEnabled ? t('soundOn') : t('soundOff');
            }

            const soundSliderLabel = document.getElementById('sound-slider-label');
            if (soundSliderLabel) {
                soundSliderLabel.textContent = t('soundSliderLabel');
            }

            const quickMuteBtn = document.getElementById('sound-quick-mute-btn');
            if (quickMuteBtn) {
                quickMuteBtn.textContent = t('quickMute');
            }

            const testBtn = document.getElementById('sound-test-btn');
            if (testBtn) {
                testBtn.textContent = t('testSound');
            }

            const headerContainer = document.querySelector('.cursor-pointer.group');
            if (headerContainer) {
                if (currentLang === 'ar') {
                    headerContainer.classList.remove('sm:text-left');
                    headerContainer.classList.add('sm:text-right');
                } else {
                    headerContainer.classList.remove('sm:text-right');
                    headerContainer.classList.add('sm:text-left');
                }
            }
            
            if (currentLang === 'ar') {
                document.documentElement.setAttribute('dir', 'rtl');
                document.documentElement.classList.add('rtl-mode');
            } else {
                document.documentElement.setAttribute('dir', 'ltr');
                document.documentElement.classList.remove('rtl-mode');
            }
        }
  
        
        
        function forceLatinDigits(str) {
            if (!str) return '';
            const hindiDigits = [/٠/g, /١/g, /٢/g, /٣/g, /٤/g, /٥/g, /٦/g, /٧/g, /٨/g, /٩/g];
            const latinDigits = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];
            let result = String(str);
            for (let i = 0; i < 10; i++) {
                result = result.replace(hindiDigits[i], latinDigits[i]);
            }
            return result;
        }

        function renderTextWithFractions(text) {
            if (!text) return '';
            const parts = text.split(/(\d+\s*\/\s*\d+)/g);
            return parts.map(part => {
                if (/^\d+\s*\/\s*\d+$/.test(part)) {
                    const [num, den] = part.split('/').map(s => s.trim());
                    return '<span class="inline-flex flex-col items-center justify-center align-middle mx-1.5 leading-none text-center" style="vertical-align: middle;">' +
                        '<span class="text-[0.85em] font-extrabold border-b border-current px-1 leading-normal pb-[1px]">' + num + '</span>' +
                        '<span class="text-[0.85em] font-extrabold px-1 leading-normal pt-[1px]">' + den + '</span>' +
                        '</span>';
                }
                return part.replace(/</g, '&lt;').replace(/>/g, '&gt;');
            }).join('');
        }

        const HTML_ARABIC_REGEX = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/g;
        const HTML_LATIN_REGEX = /[A-Za-z]/g;
        const HTML_MATH_KW_REGEX = /\b(int|deriv|diff|lim|sum|bracket|sqrt|cbrt|sin|cos|tan|csc|sec|cot|arcsin|arccos|arctan|log)\b/gi;

        function isArabicText(text) {
            if (!text) return false;
            const arabicMatches = String(text).match(HTML_ARABIC_REGEX);
            if (!arabicMatches || arabicMatches.length === 0) return false;
            const cleaned = String(text).replace(HTML_MATH_KW_REGEX, '');
            const latinMatches = cleaned.match(HTML_LATIN_REGEX);
            if (!latinMatches) return true;
            return arabicMatches.length >= latinMatches.length;
        }

        function getTextDirection(text) {
            return isArabicText(text) ? 'rtl' : 'ltr';
        }

        function renderExplanationWithBidi(text, fallbackIsAr) {
            if (!text) return '';
            const lines = String(text).split(/\r?\n/);
            return lines.map(line => {
                const trimmed = line.trim();
                if (!trimmed) {
                    return '<div style="height: 0.65em;" aria-hidden="true"></div>';
                }
                const hasLatin = /[A-Za-z]/.test(line);
                const lineIsAr = isArabicText(line) || (fallbackIsAr && !hasLatin);
                const lineDir = lineIsAr ? 'rtl' : 'ltr';
                const alignClass = lineIsAr ? 'text-right' : 'text-left';
                return '<div dir="' + lineDir + '" class="' + alignClass + '">' + renderTextWithFractions(line) + '</div>';
            }).join('');
        }

        let lastQuizFittedSnapshot = null;
        let activeFitParams = null;

        function applyQuizFitSnapshot(card, snap) {
            if (!card || !snap) return;
            const qEl = card.querySelector('[data-quiz-question]');
            const optsContainer = card.querySelector('[data-quiz-options]');
            const optionButtons = Array.from(card.querySelectorAll('button[data-quiz-option]'));
            const optionTextSpans = Array.from(card.querySelectorAll('[data-opt-text]'));
            const qImg = card.querySelector('[data-question-img]');
            const optImgBoxes = Array.from(card.querySelectorAll('[data-opt-img-box]'));

            if (snap.cardPadding) card.style.padding = snap.cardPadding;
            if (qEl) {
                if (snap.qMarginBottom) qEl.style.marginBottom = snap.qMarginBottom;
                if (snap.qFontSize) qEl.style.fontSize = snap.qFontSize;
                if (snap.qLineHeight) qEl.style.lineHeight = snap.qLineHeight;
            }
            if (optsContainer && snap.optGap) optsContainer.style.gap = snap.optGap;
            optionButtons.forEach(btn => {
                if (snap.optPadding) btn.style.padding = snap.optPadding;
                if (snap.optFontSize) btn.style.fontSize = snap.optFontSize;
                if (snap.optLineHeight) btn.style.lineHeight = snap.optLineHeight;
            });
            optionTextSpans.forEach(span => {
                if (snap.optFontSize) span.style.fontSize = snap.optFontSize;
                if (snap.optLineHeight) span.style.lineHeight = snap.optLineHeight;
            });
            if (qImg && snap.qImgMaxHeight) qImg.style.maxHeight = snap.qImgMaxHeight;
            if (snap.optImgHeight) {
                optImgBoxes.forEach(box => {
                    box.style.height = snap.optImgHeight;
                });
            }
        }

        function fitQuizToViewport(cardId, snapshotKey, isAnswered) {
            activeFitParams = { cardId, snapshotKey, isAnswered };
            const card = document.getElementById(cardId);
            if (!card) return;

            if (isAnswered) {
                if (lastQuizFittedSnapshot && lastQuizFittedSnapshot.key === snapshotKey) {
                    applyQuizFitSnapshot(card, lastQuizFittedSnapshot);
                }
                return;
            }

            const qEl = card.querySelector('[data-quiz-question]');
            const optsContainer = card.querySelector('[data-quiz-options]');
            if (!optsContainer) return;

            const optionButtons = Array.from(card.querySelectorAll('button[data-quiz-option]'));
            const optionTextSpans = Array.from(card.querySelectorAll('[data-opt-text]'));
            const qImg = card.querySelector('[data-question-img]');
            const optImgBoxes = Array.from(card.querySelectorAll('[data-opt-img-box]'));

            // Clear previous inline styles before measuring
            card.style.padding = '';
            if (qEl) {
                qEl.style.fontSize = '';
                qEl.style.lineHeight = '';
                qEl.style.marginBottom = '';
            }
            optsContainer.style.gap = '';
            optionButtons.forEach(btn => {
                btn.style.padding = '';
                btn.style.fontSize = '';
                btn.style.lineHeight = '';
            });
            optionTextSpans.forEach(span => {
                span.style.fontSize = '';
                span.style.lineHeight = '';
            });
            if (qImg) qImg.style.maxHeight = '';
            optImgBoxes.forEach(box => {
                box.style.height = '';
            });

            const snap = {
                key: snapshotKey,
                cardPadding: '',
                qMarginBottom: '',
                qFontSize: '',
                qLineHeight: '',
                optGap: '',
                optPadding: '',
                optFontSize: '',
                optLineHeight: '',
                qImgMaxHeight: '',
                optImgHeight: ''
            };

            const sharedHeaderEl = document.getElementById('html-header-wrapper');
            const headerHeight = (sharedHeaderEl && sharedHeaderEl.style.display !== 'none') ? sharedHeaderEl.offsetHeight : 0;
            const screenEl = card.parentElement;
            const appRootPad = window.innerWidth >= 768 ? 64 : (window.innerWidth >= 640 ? 48 : 32);
            const fits = () => {
                const neededHeight = screenEl ? (screenEl.offsetHeight + appRootPad + headerHeight) : (card.offsetHeight + 80 + headerHeight);
                return neededHeight <= window.innerHeight;
            };

            // If it already fits cleanly with original font sizes & padding, do NOTHING
            if (fits()) {
                lastQuizFittedSnapshot = snap;
                return;
            }

            // Stage 1: Gentle padding trim without touching font sizes
            snap.cardPadding = '20px';
            card.style.padding = snap.cardPadding;
            if (qEl) {
                snap.qMarginBottom = '16px';
                qEl.style.marginBottom = snap.qMarginBottom;
            }
            snap.optGap = '10px';
            optsContainer.style.gap = snap.optGap;
            snap.optPadding = '14px 16px';
            optionButtons.forEach(btn => { btn.style.padding = snap.optPadding; });
            if (qImg) {
                snap.qImgMaxHeight = '160px';
                qImg.style.maxHeight = snap.qImgMaxHeight;
            }
            if (optImgBoxes.length > 0) {
                snap.optImgHeight = '96px';
                optImgBoxes.forEach(box => { box.style.height = snap.optImgHeight; });
            }

            if (fits()) {
                lastQuizFittedSnapshot = snap;
                return;
            }

            // Stage 2: Compact spacing, still preserving original font sizes if enough
            snap.cardPadding = '14px';
            card.style.padding = snap.cardPadding;
            if (qEl) {
                snap.qMarginBottom = '10px';
                qEl.style.marginBottom = snap.qMarginBottom;
            }
            snap.optGap = '7px';
            optsContainer.style.gap = snap.optGap;
            snap.optPadding = '10px 14px';
            optionButtons.forEach(btn => { btn.style.padding = snap.optPadding; });
            if (qImg) {
                snap.qImgMaxHeight = '115px';
                qImg.style.maxHeight = snap.qImgMaxHeight;
            }
            if (optImgBoxes.length > 0) {
                snap.optImgHeight = '72px';
                optImgBoxes.forEach(box => { box.style.height = snap.optImgHeight; });
            }

            if (fits()) {
                lastQuizFittedSnapshot = snap;
                return;
            }

            // Stage 3: Gradually reduce font sizes in small 0.5px steps ONLY until it fits
            let qSize = qEl ? parseFloat(window.getComputedStyle(qEl).fontSize) : 20;
            let optSize = optionTextSpans[0]
                ? parseFloat(window.getComputedStyle(optionTextSpans[0]).fontSize)
                : (optionButtons[0] ? parseFloat(window.getComputedStyle(optionButtons[0]).fontSize) : 18);

            const minQSize = 14;
            const minOptSize = 13;
            let guard = 0;

            while (!fits() && guard < 30 && (qSize > minQSize || optSize > minOptSize)) {
                guard++;
                if (qEl && qSize > minQSize) {
                    qSize = Math.max(minQSize, qSize - 0.5);
                    snap.qFontSize = qSize + 'px';
                    snap.qLineHeight = '1.28';
                    qEl.style.fontSize = snap.qFontSize;
                    qEl.style.lineHeight = snap.qLineHeight;
                }
                if (!fits() && optSize > minOptSize) {
                    optSize = Math.max(minOptSize, optSize - 0.5);
                    snap.optFontSize = optSize + 'px';
                    snap.optLineHeight = '1.28';
                    optionButtons.forEach(btn => {
                        btn.style.fontSize = snap.optFontSize;
                        btn.style.lineHeight = snap.optLineHeight;
                    });
                    optionTextSpans.forEach(span => {
                        span.style.fontSize = snap.optFontSize;
                        span.style.lineHeight = snap.optLineHeight;
                    });
                }
            }

            lastQuizFittedSnapshot = snap;
        }

        window.addEventListener('resize', () => {
            if (typeof view !== 'undefined' && (view === 'quiz' || view === 'test') && activeFitParams && !activeFitParams.isAnswered) {
                fitQuizToViewport(activeFitParams.cardId, activeFitParams.snapshotKey, false);
            }
        });

        const COLORS_LIGHT = ['#ecfdf5', '#fff1f2', '#f0f9ff', '#fffbeb', '#f5f3ff', '#fdf2f8', '#ecfeff'];
        const COLORS_DARK = ['#064e3b', '#4c0519', '#082f49', '#451a03', '#2e1065', '#500724', '#083344'];

        function toggleTheme() {
            const isDarkNow = document.documentElement.classList.toggle('dark');
            try {
                localStorage.setItem('quizgenius-theme', isDarkNow ? 'dark' : 'light');
            } catch (e) {
                console.warn("Échec de la sauvegarde du thème dans localStorage :", e);
            }
            render();
        }
        window.toggleTheme = toggleTheme;

        const themeToggleBtn = document.getElementById('theme-toggle');
        if (themeToggleBtn) {
            themeToggleBtn.addEventListener('click', toggleTheme);
        }

        function zoomImg(src) {
            const modal = document.getElementById('lightbox-modal') || document.getElementById('img-modal');
            const img = document.getElementById('lightbox-img') || document.getElementById('img-modal-target');
            if (modal && img) {
                img.src = src;
                modal.classList.remove('hidden');
                modal.classList.add('flex');
                setTimeout(() => {
                    modal.classList.remove('opacity-0');
                    modal.classList.add('opacity-100');
                }, 10);
            }
        }
        window.zoomImg = zoomImg;

        function hideImg() {
            const modal = document.getElementById('lightbox-modal') || document.getElementById('img-modal');
            if (modal) {
                modal.classList.remove('opacity-100');
                modal.classList.add('opacity-0');
                setTimeout(() => {
                    modal.classList.remove('flex');
                    modal.classList.add('hidden');
                }, 300);
            }
        }
        window.hideImg = hideImg;
        window.closeImgZoom = hideImg;

        // ==========================================
        // 3D Fullscreen Gallery Engine with Swiping & Gestures
        // ==========================================
        let galleryCurrentIdx = 0;
        let galleryImagesList = [];

        // Extract gallery images from data or DOM
        function getActiveGalleryList() {
            if (typeof data !== 'undefined' && data && Array.isArray(data.institutionGalleryImages) && data.institutionGalleryImages.length > 0) {
                return data.institutionGalleryImages;
            }
            if (typeof window !== 'undefined' && window.institutionGalleryImages && Array.isArray(window.institutionGalleryImages) && window.institutionGalleryImages.length > 0) {
                return window.institutionGalleryImages;
            }
            // Fallback: collect any images from marquee containers in DOM
            const imgs = document.querySelectorAll('.gallery-marquee-track img');
            if (imgs && imgs.length > 0) {
                const uniqueSrcs = [];
                imgs.forEach(img => {
                    if (img.src && !uniqueSrcs.includes(img.src)) {
                        uniqueSrcs.push(img.src);
                    }
                });
                if (uniqueSrcs.length > 0) return uniqueSrcs;
            }
            return [];
        }

        function renderGalleryThumbnails() {
            const container = document.getElementById('gallery-3d-thumbnails');
            if (!container) return;
            const list = getActiveGalleryList();
            if (list.length <= 1) {
                container.innerHTML = '';
                return;
            }
            container.innerHTML = list.map((src, idx) => {
                const isActive = idx === galleryCurrentIdx;
                const borderClass = isActive ? 'ring-2 ring-blue-500 scale-110 opacity-100 border-white' : 'opacity-50 hover:opacity-80 border-white/20';
                return '<div onclick="showGallery3D(' + idx + ', ' + (idx > galleryCurrentIdx ? "'next'" : "'prev'") + ')" class="shrink-0 w-12 h-9 sm:w-16 sm:h-11 rounded-xl overflow-hidden border cursor-pointer transition-all duration-300 transform ' + borderClass + '">' +
                       '<img src="' + src + '" class="w-full h-full object-cover" alt="Thumbnail ' + (idx + 1) + '" />' +
                       '</div>';
            }).join('');
        }

        function open3DGallery(index) {
            galleryImagesList = getActiveGalleryList();
            if (galleryImagesList.length === 0) return;
            
            galleryCurrentIdx = Math.max(0, Math.min(index, galleryImagesList.length - 1));
            const modal = document.getElementById('gallery-3d-modal');
            const img = document.getElementById('gallery-3d-img');
            const card = document.getElementById('gallery-3d-card');
            const counter = document.getElementById('gallery-3d-counter');

            if (modal && img && card) {
                img.src = galleryImagesList[galleryCurrentIdx];
                if (counter) {
                    counter.textContent = (galleryCurrentIdx + 1) + ' / ' + galleryImagesList.length;
                }
                renderGalleryThumbnails();

                // Apply initial 3D entry effect
                card.style.transform = 'perspective(1200px) rotateY(0deg) translateZ(0px) scale(1)';
                card.classList.remove('entering-next', 'entering-prev');
                void card.offsetWidth; // trigger reflow
                card.classList.add('entering-next');

                modal.style.display = 'flex';
                modal.classList.remove('hidden');
                modal.classList.add('flex');
                setTimeout(() => {
                    modal.classList.remove('opacity-0');
                    modal.classList.add('opacity-100');
                    modal.style.opacity = '1';
                }, 10);

                init3DGalleryGestures();
            }
        }
        window.open3DGallery = open3DGallery;

        function close3DGallery() {
            const modal = document.getElementById('gallery-3d-modal');
            if (modal) {
                modal.classList.remove('opacity-100');
                modal.classList.add('opacity-0');
                modal.style.opacity = '0';
                setTimeout(() => {
                    modal.classList.remove('flex');
                    modal.classList.add('hidden');
                    modal.style.display = 'none';
                }, 300);
            }
        }
        window.close3DGallery = close3DGallery;

        function showGallery3D(newIdx, direction = 'next') {
            const list = getActiveGalleryList();
            if (list.length === 0) return;
            
            // Loop navigation
            if (newIdx < 0) newIdx = list.length - 1;
            if (newIdx >= list.length) newIdx = 0;

            galleryCurrentIdx = newIdx;
            const img = document.getElementById('gallery-3d-img');
            const card = document.getElementById('gallery-3d-card');
            const counter = document.getElementById('gallery-3d-counter');

            if (img && card) {
                card.classList.remove('entering-next', 'entering-prev');
                card.style.transform = '';
                void card.offsetWidth; // Force CSS reflow to replay 3D animation

                if (direction === 'next') {
                    card.classList.add('entering-next');
                } else {
                    card.classList.add('entering-prev');
                }

                img.src = list[galleryCurrentIdx];
                if (counter) {
                    counter.textContent = (galleryCurrentIdx + 1) + ' / ' + list.length;
                }
                renderGalleryThumbnails();
            }
        }
        window.showGallery3D = showGallery3D;

        function nextGallery3DPhoto() {
            showGallery3D(galleryCurrentIdx + 1, 'next');
        }
        window.nextGallery3DPhoto = nextGallery3DPhoto;
        window.nextGallery3D = nextGallery3DPhoto;

        function prevGallery3DPhoto() {
            showGallery3D(galleryCurrentIdx - 1, 'prev');
        }
        window.prevGallery3DPhoto = prevGallery3DPhoto;
        window.prevGallery3D = prevGallery3DPhoto;

        // 3D Touch Gesture & Drag Handling
        let touchStartX = 0;
        let touchStartY = 0;
        let isTouching = false;
        let isDraggingMouse = false;
        let gesturesInitialized = false;

        function init3DGalleryGestures() {
            if (gesturesInitialized) return;
            gesturesInitialized = true;

            const touchZone = document.getElementById('gallery-3d-touch-zone') || document.getElementById('gallery-3d-modal');
            const card = document.getElementById('gallery-3d-card');
            if (!touchZone || !card) return;

            // Touch events for mobile swiping
            touchZone.addEventListener('touchstart', (e) => {
                if (e.touches.length === 1) {
                    touchStartX = e.touches[0].clientX;
                    touchStartY = e.touches[0].clientY;
                    isTouching = true;
                    card.classList.remove('entering-next', 'entering-prev');
                    card.style.transition = 'none';
                }
            }, { passive: true });

            touchZone.addEventListener('touchmove', (e) => {
                if (!isTouching || e.touches.length !== 1) return;
                const currentX = e.touches[0].clientX;
                const currentY = e.touches[0].clientY;
                const diffX = currentX - touchStartX;
                const diffY = currentY - touchStartY;

                // If moving horizontally more than vertically, apply dynamic 3D tilt
                if (Math.abs(diffX) > Math.abs(diffY)) {
                    const rotY = Math.max(-45, Math.min(45, diffX * 0.15));
                    const transX = diffX * 0.6;
                    const scale = Math.max(0.85, 1 - Math.abs(diffX) * 0.0006);
                    card.style.transform = 'perspective(1200px) rotateY(' + rotY + 'deg) translateX(' + transX + 'px) scale(' + scale + ')';
                }
            }, { passive: true });

            touchZone.addEventListener('touchend', (e) => {
                if (!isTouching) return;
                isTouching = false;
                card.style.transition = 'transform 0.45s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.35s ease';
                
                const endX = (e.changedTouches && e.changedTouches[0]) ? e.changedTouches[0].clientX : touchStartX;
                const diffX = endX - touchStartX;

                if (diffX < -45) {
                    // Swiped Left -> Go to Next Photo with 3D animation
                    nextGallery3DPhoto();
                } else if (diffX > 45) {
                    // Swiped Right -> Go to Prev Photo with 3D animation
                    prevGallery3DPhoto();
                } else {
                    // Snap back to center smoothly
                    card.style.transform = 'perspective(1200px) rotateY(0deg) translateX(0px) scale(1)';
                }
            }, { passive: true });

            // Mouse Drag events for Desktop 3D swiping
            card.addEventListener('mousedown', (e) => {
                isDraggingMouse = true;
                touchStartX = e.clientX;
                card.classList.remove('entering-next', 'entering-prev');
                card.style.transition = 'none';
            });

            window.addEventListener('mousemove', (e) => {
                if (!isDraggingMouse) return;
                const diffX = e.clientX - touchStartX;
                const rotY = Math.max(-45, Math.min(45, diffX * 0.15));
                const transX = diffX * 0.6;
                const scale = Math.max(0.85, 1 - Math.abs(diffX) * 0.0006);
                card.style.transform = 'perspective(1200px) rotateY(' + rotY + 'deg) translateX(' + transX + 'px) scale(' + scale + ')';
            });

            window.addEventListener('mouseup', (e) => {
                if (!isDraggingMouse) return;
                isDraggingMouse = false;
                card.style.transition = 'transform 0.45s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.35s ease';
                const diffX = e.clientX - touchStartX;

                if (diffX < -50) {
                    nextGallery3DPhoto();
                } else if (diffX > 50) {
                    prevGallery3DPhoto();
                } else {
                    card.style.transform = 'perspective(1200px) rotateY(0deg) translateX(0px) scale(1)';
                }
            });

            // Keyboard navigation (Escape, Left, Right)
            window.addEventListener('keydown', (e) => {
                const modal = document.getElementById('gallery-3d-modal');
                if (!modal || modal.classList.contains('hidden')) return;

                if (e.key === 'Escape') {
                    close3DGallery();
                } else if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
                    nextGallery3DPhoto();
                } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
                    prevGallery3DPhoto();
                }
            });
        }

        // ==========================================
        // Welcome Popup Management
        // ==========================================
        function openWelcomeModal() {
            const modal = document.getElementById('welcome-modal');
            if (modal) {
                modal.style.display = 'flex';
                modal.classList.remove('hidden');
                modal.classList.add('flex');
                modal.style.opacity = '1';
            }
        }
        window.openWelcomeModal = openWelcomeModal;

        function closeWelcomeModalAndStartGame() {
            const modal = document.getElementById('welcome-modal');
            if (modal) {
                modal.style.display = 'none';
                modal.classList.add('hidden');
                modal.classList.remove('flex');
            }
            try {
                if (typeof window.warmUpAudio === 'function') {
                    window.warmUpAudio();
                }
                if (typeof window.startBackgroundMusic === 'function') {
                    window.startBackgroundMusic();
                } else if (typeof toggleMusic === 'function') {
                    if (typeof musicPlaying !== 'undefined' && !musicPlaying) {
                        toggleMusic();
                    }
                }
            } catch(err) {
                console.warn("Démarrage audio lors de la fermeture du modal :", err);
            }

            // Ensure selection view is rendered
            if (typeof view === 'undefined' || !view || view === 'selection') {
                view = 'selection';
            }
            if (typeof render === 'function') {
                render();
            }
        }
        window.closeWelcomeModalAndStartGame = closeWelcomeModalAndStartGame;
  
        
        
        window.exportFeedbackAsImage = async () => {
            const isDark = document.documentElement.classList.contains('dark');
            
            const now = new Date();
            const dateStr = forceLatinDigits(now.toLocaleDateString(currentLang === 'ar' ? 'ar-EG' : (currentLang === 'en' ? 'en-US' : 'fr-FR'), { 
                day: '2-digit', 
                month: '2-digit', 
                year: 'numeric',
                numberingSystem: 'latn'
            }));
            const timeStr = forceLatinDigits(now.toLocaleTimeString(currentLang === 'ar' ? 'ar-EG' : (currentLang === 'en' ? 'en-US' : 'fr-FR'), { 
                hour: '2-digit', 
                minute: '2-digit', 
                hour12: false,
                numberingSystem: 'latn'
            }));
            const dateTimeStr = dateStr + t('atTime') + timeStr;
            
            const logoHtml = data.institutionLogo ? '<img src="' + data.institutionLogo + '" class="h-12 w-12 object-contain rounded-xl bg-white dark:bg-slate-900 p-1 mb-1 shadow-sm border border-slate-100 dark:border-slate-800" />' : '';
            const isAr = currentLang === 'ar';
            const instTracking = isAr ? 'tracking-normal' : 'tracking-[0.2em]';
            const instCase = isAr ? 'normal-case' : 'uppercase';
            const instNameHtml = data.institutionName ? '<span class="text-xs font-black ' + instCase + ' ' + instTracking + ' text-slate-500 dark:text-slate-400 font-sans block">' + data.institutionName + '</span>' : '';
            
            const btn = document.querySelector('[onclick="exportFeedbackAsImage()"]');
            let originalText = '';
            if (btn) {
                originalText = btn.innerHTML;
                btn.disabled = true;
                btn.innerHTML = t('generatingImg');
            }
            
            // Build the badges for all questions
            let badgesHtml = '';
            quizSet.forEach((q, idx) => {
                const isCorrect = answers[idx] === q.correctAnswerIndex;
                const textColorClass = isCorrect 
                    ? 'text-emerald-500 dark:text-emerald-400' 
                    : 'text-rose-500 dark:text-rose-400';
                
                badgesHtml += '<div class="w-10 h-10 flex items-center justify-center font-black text-xl ' + textColorClass + '" style="display: flex !important; align-items: center !important; justify-content: center !important; text-align: center !important; width: 40px; height: 40px; min-width: 40px; min-height: 40px; max-width: 40px; max-height: 40px; box-sizing: border-box; line-height: 1; vertical-align: middle; padding: 0; margin: 0;">' +
                    '<span style="display: block; line-height: 1; margin: 0; padding: 0; height: auto; font-family: sans-serif;">' + (idx + 1) + '</span>' +
                '</div>';
            });
            
            // Generate professional and motivating messages without emojis
            const scorePercentage = Math.round((score / quizSet.length) * 100);
            const feedbackTitle = t(scorePercentage >= 80 ? 'performanceRemarquable' : (scorePercentage >= 50 ? 'tresProche' : (scorePercentage >= 30 ? 'poursuivezEfforts' : 'continuezEtudier')));
            const feedbackMessage = t(scorePercentage >= 80 ? 'remarquableMsg' : (scorePercentage >= 50 ? 'tresProcheMsg' : (scorePercentage >= 30 ? 'poursuivezEffortsMsg' : 'continuezEtudierMsg')));
            
            let durationHtml = quizMode === 'test' 
                ? '<div class="text-right"><p class="text-[9px] ' + (isAr ? 'tracking-normal normal-case' : 'uppercase tracking-widest') + ' font-black text-slate-400">' + t('elapsedTime') + '</p><p class="text-xs font-bold text-indigo-600 dark:text-indigo-400">' + elapsedTimeStr + '</p></div>' 
                : '<div class="text-right"><p class="text-[9px] ' + (isAr ? 'tracking-normal normal-case' : 'uppercase tracking-widest') + ' font-black text-slate-400">' + t('studyMode') + '</p><p class="text-xs font-bold text-slate-400">' + t('classicStudy') + '</p></div>';
            
            let container = document.createElement('div');
            container.id = 'image-export-wrapper-feedback';
            container.style.position = 'fixed';
            container.style.left = '-9999px';
            container.style.top = '-9999px';
            container.style.width = '800px';
            container.style.boxSizing = 'border-box';
            container.style.zIndex = '-9999';
            
            const themeClasses = isDark 
                ? 'bg-slate-950 text-slate-100 border border-slate-900 rounded-[2.5rem] p-8 space-y-6 font-sans'
                : 'bg-slate-50 text-slate-900 border border-slate-200 rounded-[2.5rem] p-8 space-y-6 font-sans';
            container.className = themeClasses;
            container.style.fontFamily = "'Inter', ui-sans-serif, system-ui, -apple-system, sans-serif";
            container.setAttribute('dir', isAr ? 'rtl' : 'ltr');
            
            container.innerHTML = 
                '<div class="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4 shrink-0" style="margin-bottom: 24px;">' +
                    '<div class="flex items-center gap-3">' +
                        logoHtml +
                        '<div>' +
                            instNameHtml +
                            '<h1 class="text-lg font-black ' + (isAr ? 'tracking-normal' : 'tracking-tight') + ' text-blue-600 dark:text-blue-400" style="margin: 0; line-height: 1.2;">' + data.title + '</h1>' +
                        '</div>' +
                    '</div>' +
                    '<div class="flex items-center gap-6">' +
                        '<div class="text-right">' +
                            '<p class="text-[9px] ' + (isAr ? 'tracking-normal normal-case' : 'uppercase tracking-widest') + ' font-black text-slate-400" style="margin: 0; line-height: 1;">' + t('dateTimeLabel') + '</p>' +
                            '<p class="text-xs font-bold" style="margin: 2px 0 0 0;">' + dateTimeStr + '</p>' +
                        '</div>' +
                        durationHtml +
                    '</div>' +
                '</div>' +
                
                '<div style="display: grid; grid-template-columns: 1fr 1.2fr; gap: 24px; align-items: stretch; margin-bottom: 24px;">' +
                    // Score information panel (left side)
                    '<div class="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800/80 shadow-sm flex flex-col justify-between" style="box-sizing: border-box;">' +
                        '<div>' +
                            '<p class="text-[9px] ' + (isAr ? 'tracking-normal normal-case' : 'uppercase tracking-widest') + ' font-black text-slate-400" style="margin: 0; line-height: 1;">' + t('yourScore') + '</p>' +
                            '<div style="display: flex; align-items: baseline; gap: 8px; margin-top: 8px;">' +
                                '<h3 class="text-4xl font-black text-slate-800 dark:text-white" style="margin: 0; line-height: 1;">' + score + ' / ' + quizSet.length + '</h3>' +
                                '<span class="text-xs font-bold text-slate-400">(' + scorePercentage + '% ' + t('successRate') + ')</span>' +
                            '</div>' +
                        '</div>' +
                        '<div style="margin-top: 20px; padding-top: 16px; border-t: 1px solid #f1f5f9; border-top-color: rgba(226,232,240,0.6);">' +
                            '<h4 class="text-sm font-black text-slate-800 dark:text-white" style="margin: 0 0 6px 0; line-height: 1.2;">' + feedbackTitle + '</h4>' +
                            '<p class="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-semibold" style="margin: 0;">' + feedbackMessage + '</p>' +
                        '</div>' +
                    '</div>' +
                    
                    // Question badges panel (right side)
                    '<div class="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800/80 shadow-sm flex flex-col justify-between" style="box-sizing: border-box;">' +
                        '<div>' +
                            '<p class="text-[9px] ' + (isAr ? 'tracking-normal normal-case' : 'uppercase tracking-widest') + ' font-black text-slate-400" style="margin: 0 0 16px 0; line-height: 1;">' + t('questionStatus') + '</p>' +
                            '<div style="display: flex; flex-wrap: wrap; gap: 10px; align-items: center; justify-content: start;">' +
                                badgesHtml +
                            '</div>' +
                        '</div>' +
                        '<div style="margin-top: 20px; padding-top: 12px; display: flex; gap: 16px; font-size: 10px; color: #94a3b8; font-weight: 700; ' + (isAr ? 'tracking-normal normal-case' : 'text-transform: uppercase; letter-spacing: 0.05em;') + ' border-t: 1px solid #f1f5f9; border-top-color: rgba(226,232,240,0.6);">' +
                            '<div style="display: flex; align-items: center; gap: 6px;">' +
                                '<span style="width: 12px; height: 12px; border-radius: 9999px; background-color: #10b981; border: 1px solid #059669; display: inline-block;"></span>' +
                                '<span>' + t('correct').replace('✓ ', '') + '</span>' +
                            '</div>' +
                            '<div style="display: flex; align-items: center; gap: 6px;">' +
                                '<span style="width: 12px; height: 12px; border-radius: 9999px; background-color: #f43f5e; border: 1px solid #e11d48; display: inline-block;"></span>' +
                                '<span>' + t('incorrect').replace('✗ ', '') + '</span>' +
                            '</div>' +
                        '</div>' +
                    '</div>' +
                '</div>' +
                
                '<div class="flex justify-between items-center text-[9px] text-slate-400 font-bold ' + (isAr ? 'tracking-normal normal-case' : 'uppercase tracking-widest') + ' pt-4 border-t border-slate-200 dark:border-slate-800" style="margin-top: 24px;">' +
                    '<span>' + t('evaluationReport') + '</span>' +
                    '<span>' + dateStr + '</span>' +
                '</div>';
                
            document.body.appendChild(container);
            
            setTimeout(() => {
                html2canvas(container, {
                    useCORS: true,
                    allowTaint: true,
                    backgroundColor: isDark ? '#020617' : '#f8fafc',
                    scale: 2
                }).then(canvas => {
                    const imgData = canvas.toDataURL('image/png');
                    const link = document.createElement('a');
                    const uniqueTimeStr = now.getFullYear() +
                        String(now.getMonth() + 1).padStart(2, '0') +
                        String(now.getDate()).padStart(2, '0') + '_' +
                        String(now.getHours()).padStart(2, '0') +
                        String(now.getMinutes()).padStart(2, '0') +
                        String(now.getSeconds()).padStart(2, '0');
                    link.download = 'Feedback_' + data.title.replace(/[^a-z0-9]/gi, '_').toLowerCase() + '_' + uniqueTimeStr + '.png';
                    link.href = imgData;
                    document.body.appendChild(link);
                    link.click();
                    document.body.removeChild(link);
                    
                    document.body.removeChild(container);
                    if (btn) {
                        btn.innerHTML = originalText;
                        btn.disabled = false;
                    }
                }).catch(err => {
                    console.error("Erreur de capture : ", err);
                    document.body.removeChild(container);
                    if (btn) {
                        btn.innerHTML = originalText;
                        btn.disabled = false;
                    }
                });
            }, 400);
        };
  

        
        let countdownVal = 3;
        let countdownTimer = null;

        window.startTestCountdown = () => {
            stopTimer();
            if (countdownTimer) {
                clearInterval(countdownTimer);
                countdownTimer = null;
            }

            if (typeof window.warmUpAudio === 'function') {
                window.warmUpAudio();
            }
            
            currentIdx = 0;
            score = 0;
            answers = [];
            quizSet = [...data.quiz];
            quizMode = 'test';
            testStartTime = null;
            elapsedTimeStr = "00:00.00";

            view = 'test-loading';
            render();

            animateQuestionTransition = false;
            render('test');

            const urlsToLoad = [];
            if (data && Array.isArray(data.quiz)) {
                data.quiz.forEach(q => {
                    if (q.questionImage && q.questionImage.trim()) {
                        urlsToLoad.push(q.questionImage.trim());
                    }
                    if (Array.isArray(q.optionsImages)) {
                        q.optionsImages.forEach(img => {
                            if (img && img.trim()) urlsToLoad.push(img.trim());
                        });
                    }
                    if (Array.isArray(q.explanationImages)) {
                        q.explanationImages.forEach(img => {
                            if (img && img.trim()) urlsToLoad.push(img.trim());
                        });
                    }
                });
            }

            let preloaderDiv = document.getElementById('offscreen-preloader');
            if (!preloaderDiv) {
                preloaderDiv = document.createElement('div');
                preloaderDiv.id = 'offscreen-preloader';
                preloaderDiv.className = 'hidden';
                preloaderDiv.style.position = 'absolute';
                preloaderDiv.style.width = '0';
                preloaderDiv.style.height = '0';
                preloaderDiv.style.overflow = 'hidden';
                preloaderDiv.style.opacity = '0';
                preloaderDiv.style.pointerEvents = 'none';
                document.body.appendChild(preloaderDiv);
            } else {
                preloaderDiv.innerHTML = '';
            }

            let loadedCount = 0;
            let imagesDone = urlsToLoad.length === 0;

            if (urlsToLoad.length > 0) {
                urlsToLoad.forEach(url => {
                    const img = new Image();
                    img.referrerPolicy = "no-referrer";
                    img.onload = img.onerror = () => {
                        if (typeof img.decode === 'function') {
                            img.decode().then(() => {
                                loadedCount++;
                                updateLoaderProgress();
                            }).catch(() => {
                                loadedCount++;
                                updateLoaderProgress();
                            });
                        } else {
                            loadedCount++;
                            updateLoaderProgress();
                        }
                    };
                    img.src = url;
                    preloaderDiv.appendChild(img);
                });
            }

            let simulatedPct = 0;
            let isProceeded = false;
            
            const updateProgressUI = (pct) => {
                const bar = document.getElementById('preload-progress-bar');
                const txt = document.getElementById('preload-progress-text');
                if (bar) bar.style.width = pct + '%';
                if (txt) txt.textContent = pct + '%';
            };

            const updateLoaderProgress = () => {
                let displayedPct = 0;
                if (urlsToLoad.length > 0) {
                    const actualLoadPct = Math.round((loadedCount / urlsToLoad.length) * 100);
                    displayedPct = Math.min(simulatedPct, actualLoadPct);
                    if (loadedCount === urlsToLoad.length) {
                        imagesDone = true;
                    }
                } else {
                    displayedPct = simulatedPct;
                    imagesDone = true;
                }

                updateProgressUI(displayedPct);

                if (simulatedPct >= 100 && imagesDone) {
                    proceedToCountdown();
                }
            };

            const simulatedInterval = setInterval(() => {
                if (simulatedPct < 100) {
                    simulatedPct += 2;
                    updateLoaderProgress();
                } else {
                    clearInterval(simulatedInterval);
                }
            }, 40);

            const proceedToCountdown = () => {
                if (isProceeded) return;
                isProceeded = true;
                clearInterval(simulatedInterval);

                view = 'test-countdown';
                countdownVal = 3;
                render();
                playCountdown();
                
                countdownTimer = setInterval(() => {
                    countdownVal--;
                    if (countdownVal > 0) {
                        playCountdown();
                        const digitEl = document.getElementById('countdown-digits');
                        if (digitEl) {
                            digitEl.textContent = countdownVal;
                            digitEl.style.transform = "scale(0.8)";
                            digitEl.style.opacity = "0.5";
                            setTimeout(() => {
                                digitEl.style.transform = "scale(1)";
                                digitEl.style.opacity = "1";
                            }, 50);
                        } else {
                            render();
                        }
                    } else {
                        clearInterval(countdownTimer);
                        countdownTimer = null;
                        playStart();
                        startTestMode();
                    }
                }, 1000);
            };

            setTimeout(() => {
                imagesDone = true;
                simulatedPct = 100;
                proceedToCountdown();
            }, 30000);
        };

        window.startTestMode = () => {
            view = 'test';
            currentIdx = 0;
            score = 0;
            answers = [];
            quizSet = [...data.quiz];
            quizMode = 'test';
            testStartTime = null;
            elapsedTimeStr = "00:00.00";
            
            stopTimer();
            const updateTimer = () => {
                if (view !== 'test') return;
                if (!testStartTime) {
                    testStartTime = Date.now();
                }
                const elapsedMs = Date.now() - testStartTime;
                const mm = String(Math.floor(elapsedMs / 60000)).padStart(2, '0');
                const ss = String(Math.floor((elapsedMs % 60000) / 1000)).padStart(2, '0');
                const fractions = String(Math.floor((elapsedMs % 1000) / 10)).padStart(2, '0');
                elapsedTimeStr = mm + ':' + ss + '.' + fractions;
                const timerEl = document.getElementById('test-timer');
                if (timerEl) {
                    timerEl.textContent = elapsedTimeStr;
                }
                timerInterval = requestAnimationFrame(updateTimer);
            };
            
            window.scrollTo(0, 0);
            const screens = ['selection', 'quiz', 'flashcards', 'test-loading', 'test-countdown', 'test', 'summary'];
            screens.forEach(s => {
                const el = document.getElementById('screen-' + s);
                if (el) {
                    if (s === 'test') {
                        el.classList.remove('hidden');
                    } else {
                        el.classList.add('hidden');
                    }
                }
            });

            if (typeof window.updateHeaderMode === 'function') {
                window.updateHeaderMode('test');
            }

            document.body.classList.add('aurora-active');
            if (typeof window.setAuroraActive === 'function') {
                window.setAuroraActive(true);
            }
            document.body.style.backgroundColor = '#09071a';

            const timerEl = document.getElementById('test-timer');
            if (timerEl) {
                timerEl.textContent = "00:00.00";
            }

            const firstTestCard = document.getElementById('test-question-card');
            if (firstTestCard) {
                firstTestCard.classList.remove('animate-question-quick');
                void firstTestCard.offsetWidth;
                firstTestCard.classList.add('animate-question-quick');
            }

            requestAnimationFrame(() => {
                requestAnimationFrame(() => {
                    timerInterval = requestAnimationFrame(updateTimer);
                });
            });
        };
  
        
        
        window.setView = (v) => {
            stopTimer();
            if (countdownTimer) {
                clearInterval(countdownTimer);
                countdownTimer = null;
            }
            view = v;
            if (v === 'selection') {
                currentIdx = 0;
                score = 0;
                answers = [];
                quizSet = [...data.quiz];
                quizMode = 'quiz';
                animateQuestionTransition = false;
            } else if (v === 'quiz') {
                animateQuestionTransition = true;
            }
            render();
        };

        window.handleAnswer = (idx) => {
            if (answers[currentIdx] !== undefined) return;
            answers[currentIdx] = idx;
            if (idx === quizSet[currentIdx].correctAnswerIndex) {
                score++;
                playSuccess();
            } else {
                playFailure();
            }
            animateQuestionTransition = false;
            render();
        };

        window.handleTestAnswer = (idx, evt) => {
            if (answers[currentIdx] !== undefined) return;
            answers[currentIdx] = idx;
            
            const isCorrect = idx === quizSet[currentIdx].correctAnswerIndex;
            if (isCorrect) {
                score++;
                playSuccess();
            } else {
                playFailure();
            }

            const isLast = currentIdx === quizSet.length - 1;
            if (isLast) {
                stopTimer();
            }
            
            // Immediate visual feedback on the clicked option (green if correct, red if incorrect)
            const rawTarget = evt ? (evt.currentTarget || evt.target) : null;
            const btnNode = (rawTarget && typeof rawTarget.closest === 'function')
                ? rawTarget.closest('button')
                : document.querySelector('#screen-test button[data-test-opt="' + idx + '"]');
            if (btnNode) {
                btnNode.classList.remove(
                    'bg-white/80', 'dark:bg-slate-800/80',
                    'border-slate-200', 'dark:border-slate-700',
                    'hover:border-amber-500', 'dark:hover:border-amber-400',
                    'hover:bg-slate-50', 'dark:hover:bg-slate-900',
                    'hover:scale-[1.02]'
                );
                btnNode.style.transition = 'none';
                btnNode.style.backgroundColor = isCorrect ? '#10b981' : '#f43f5e';
                btnNode.style.borderColor = isCorrect ? '#059669' : '#e11d48';
                btnNode.style.color = '#ffffff';
                if (isCorrect) {
                    btnNode.classList.add('bg-emerald-500', 'dark:bg-emerald-600', 'text-white', 'border-emerald-600', 'ring-4', 'ring-emerald-200');
                } else {
                    btnNode.classList.add('bg-rose-500', 'dark:bg-rose-600', 'text-white', 'border-rose-600', 'ring-4', 'ring-rose-200');
                }
            }
            
            // Disable all option buttons immediately to lock interactions during the brief transition
            const allButtons = document.querySelectorAll('#screen-test button');
            allButtons.forEach(btn => btn.setAttribute('disabled', 'true'));
            
            // Fast validation flash then advance directly to the next question
            setTimeout(() => {
                if (currentIdx < quizSet.length - 1) {
                    currentIdx++;
                    animateQuestionTransition = true;
                    render();
                } else {
                    stopTimer();
                    view = 'summary';
                    saveAttemptToHistory();
                    render();
                }
            }, 250);
        };

        window.nextQ = () => {
            if (currentIdx < quizSet.length - 1) {
                currentIdx++;
                animateQuestionTransition = true;
                render();
            } else {
                view = 'summary';
                saveAttemptToHistory();
                render();
            }
        };

        window.reviewErrors = () => {
            const wrongQuestions = quizSet.filter((q, idx) => {
                const userAns = answers[idx];
                return userAns !== q.correctAnswerIndex;
            });
            
            if (wrongQuestions.length > 0) {
                quizSet = [...wrongQuestions];
                currentIdx = 0;
                score = 0;
                answers = [];
                view = 'quiz';
                animateQuestionTransition = true;
                render();
            }
        };

        window.saveAttemptToHistory = () => {
            if (quizSet.length !== data.quiz.length) return;
            try {
                const historyKey = "quizgenius-history-" + data.title;
                const existing = localStorage.getItem(historyKey);
                const history = existing ? JSON.parse(existing) : [];
                
                const newAttempt = {
                    score: score,
                    total: quizSet.length,
                    mode: quizMode,
                    time: quizMode === 'test' ? elapsedTimeStr : null,
                    timestamp: Date.now()
                };
                
                history.push(newAttempt);
                if (history.length > 15) {
                    history.shift();
                }
                localStorage.setItem(historyKey, JSON.stringify(history));
            } catch (e) {
                console.warn("Échec de l'enregistrement de l'historique dans localStorage (quota dépassé ou désactivé) :", e);
            }
        };

        window.restartCurrentMode = () => {
            stopTimer();
            currentIdx = 0;
            score = 0;
            answers = [];
            quizSet = [...data.quiz];
            if (quizMode === 'test') {
                startTestCountdown();
            } else {
                view = 'quiz';
                animateQuestionTransition = true;
                render();
            }
        };
  

        
        window.exportHistoryAsImage = async () => {
            const isDark = document.documentElement.classList.contains('dark');
            const now = new Date();
            const dateStr = forceLatinDigits(now.toLocaleDateString(currentLang === 'ar' ? 'ar-EG' : (currentLang === 'en' ? 'en-US' : 'fr-FR'), { 
                day: '2-digit', month: '2-digit', year: 'numeric',
                numberingSystem: 'latn'
            }));
            const timeStr = forceLatinDigits(now.toLocaleTimeString(currentLang === 'ar' ? 'ar-EG' : (currentLang === 'en' ? 'en-US' : 'fr-FR'), { 
                hour: '2-digit', minute: '2-digit',
                hour12: false,
                numberingSystem: 'latn'
            }));
            const dateTimeStr = dateStr + t('atTime') + timeStr;

            const isAr = currentLang === 'ar';
            const instTracking = isAr ? 'tracking-normal' : 'tracking-[0.2em]';
            const instCase = isAr ? 'normal-case' : 'uppercase';
            const logoHtml = data.institutionLogo ? '<img src="' + data.institutionLogo + '" class="h-12 w-12 object-contain rounded-xl bg-white dark:bg-slate-900 p-1 mb-1 shadow-sm border border-slate-100 dark:border-slate-800" />' : '';
            const instNameHtml = data.institutionName ? '<span class="text-xs font-black ' + instCase + ' ' + instTracking + ' text-slate-500 dark:text-slate-400 font-sans block">' + data.institutionName + '</span>' : '';

            const btn = document.getElementById('btn-export-history');
            let originalText = '';
            if (btn) {
                originalText = btn.innerHTML;
                btn.disabled = true;
                btn.innerHTML = t('generatingImg');
            }

            try {
                const historyKey = "quizgenius-history-" + data.title;
                const rawHist = localStorage.getItem(historyKey);
                const history = rawHist ? JSON.parse(rawHist) : [];
                if (!history || history.length === 0) return;

                const sortedHist = [...history].reverse();
                
                // Determine dynamic block paging
                const chunkSize = sortedHist.length > 14 ? 12 : 14;
                const chunks = [];
                for (let i = 0; i < sortedHist.length; i += chunkSize) {
                    chunks.push(sortedHist.slice(i, i + chunkSize));
                }

                const uniqueTimeStr = now.getFullYear() +
                    String(now.getMonth() + 1).padStart(2, '0') +
                    String(now.getDate()).padStart(2, '0') + '_' +
                    String(now.getHours()).padStart(2, '0') +
                    String(now.getMinutes()).padStart(2, '0');

                // Render each page of history sequentially
                for (let pageIdx = 0; pageIdx < chunks.length; pageIdx++) {
                    const chunk = chunks[pageIdx];
                    let rowsHtml = '';
                    
                    chunk.forEach((item) => {
                        const date = new Date(item.timestamp);
                        const isAr = currentLang === 'ar';
                        const dStr = forceLatinDigits(date.toLocaleDateString(isAr ? 'ar-EG' : (currentLang === 'en' ? 'en-US' : 'fr-FR'), { 
                            day: '2-digit', month: '2-digit', year: 'numeric',
                            hour: '2-digit', minute: '2-digit',
                            hour12: false,
                            numberingSystem: 'latn'
                        }));
                        const rate = Math.round((item.score / item.total) * 100);
                        
                        let perfColor = 'bg-rose-500';
                        let perfText = 'text-rose-500 dark:text-rose-400';
                        if (rate >= 80) {
                            perfColor = 'bg-emerald-500';
                            perfText = 'text-emerald-500 dark:text-emerald-400';
                        } else if (rate >= 50) {
                            perfColor = 'bg-blue-500';
                            perfText = 'text-blue-500 dark:text-blue-400';
                        } else if (rate >= 30) {
                            perfColor = 'bg-amber-500';
                            perfText = 'text-amber-500 dark:text-amber-400';
                        }
                        
                        const modeLabel = item.mode === 'test' 
                            ? '⏱️ ' + t('testTitle').replace('⚡ ', '') + (item.time ? ' (' + item.time + ')' : '')
                            : '📝 ' + t('quizTitle');
                        
                        const rowAlign = isAr ? 'text-right' : 'text-left';
                        const flexRowDir = isAr ? 'flex-row-reverse' : 'flex-row';
                        const itemsAlign = isAr ? 'items-end' : 'items-start';

                        rowsHtml += '<div class="flex ' + flexRowDir + ' items-center justify-between p-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800/80 shadow-sm gap-3" style="box-sizing: border-box; display: flex !important;">' +
                            '<div class="flex-grow flex ' + flexRowDir + ' items-center gap-6 ' + rowAlign + '">' +
                                '<span class="text-xs font-black uppercase text-slate-400 shrink-0 select-none">' + dStr + '</span>' +
                                '<span class="text-sm font-black text-slate-700 dark:text-slate-300">' + modeLabel + '</span>' +
                            '</div>' +
                            '<div class="flex ' + flexRowDir + ' items-center gap-4 justify-end shrink-0 select-none" style="display: flex !important; justify-content: flex-end !important;">' +
                                '<div class="flex flex-col ' + itemsAlign + '">' +
                                    '<span class="text-base font-black text-slate-800 dark:text-white leading-none">' + item.score + ' / ' + item.total + '</span>' +
                                    '<span class="text-[10px] font-black uppercase tracking-wider ' + perfText + ' mt-1">' + rate + '%</span>' +
                                '</div>' +
                                '<div class="w-2.5 h-10 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden relative">' +
                                    '<div class="absolute bottom-0 left-0 w-full ' + perfColor + '" style="height: ' + rate + '%;"></div>' +
                                '</div>' +
                            '</div>' +
                        '</div>';
                    });

                    let container = document.createElement('div');
                    container.id = 'image-export-wrapper-history-' + pageIdx;
                    container.style.position = 'fixed';
                    container.style.left = '-9999px';
                    container.style.top = '-9999px';
                    container.style.width = '800px';
                    container.style.boxSizing = 'border-box';
                    container.style.zIndex = '-9999';

                    const themeClasses = isDark 
                        ? 'bg-slate-950 text-slate-100 border border-slate-900 rounded-[2.5rem] p-8 space-y-6 font-sans'
                        : 'bg-slate-50 text-slate-900 border border-slate-200 rounded-[2.5rem] p-8 space-y-6 font-sans';
                    container.className = themeClasses;
                    container.style.fontFamily = "'Inter', ui-sans-serif, system-ui, -apple-system, sans-serif";

                    const textDir = currentLang === 'ar' ? 'rtl' : 'ltr';
                    container.setAttribute('dir', textDir);

                    const pageLabel = chunks.length > 1 ? ' (' + t('partLabel') + forceLatinDigits(pageIdx + 1) + ')' : '';
                    const reportTitle = t('historyReport') + pageLabel;

                    container.innerHTML = 
                        '<div class="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4 shrink-0" style="margin-bottom: 24px; display: flex !important; justify-content: space-between !important; align-items: center !important;">' +
                            '<div class="flex items-center gap-3" style="display: flex !important; align-items: center !important;">' +
                                logoHtml +
                                '<div class="' + (currentLang === 'ar' ? 'text-right' : 'text-left') + '">' +
                                    instNameHtml +
                                    '<h1 class="text-lg font-black ' + (currentLang === 'ar' ? 'tracking-normal' : 'tracking-tight') + ' text-blue-600 dark:text-blue-400" style="margin: 0; line-height: 1.2;">' + data.title + '</h1>' +
                                '</div>' +
                            '</div>' +
                            '<div class="' + (currentLang === 'ar' ? 'text-left' : 'text-right') + '">' +
                                '<p class="text-[9px] ' + (currentLang === 'ar' ? 'tracking-normal normal-case' : 'uppercase tracking-widest') + ' font-black text-slate-400" style="margin: 0; line-height: 1;">' + t('exportDate') + '</p>' +
                                '<p class="text-xs font-bold" style="margin: 2px 0 0 0;">' + dateTimeStr + '</p>' +
                            '</div>' +
                        '</div>' +
                        
                        '<div style="margin-bottom: 16px;">' +
                            '<h2 class="text-lg font-black text-slate-800 dark:text-white mb-4" style="line-height:1.2; text-align: ' + (currentLang === 'ar' ? 'right' : 'left') + ';">' + reportTitle + '</h2>' +
                            '<div style="display: flex; flex-direction: column; gap: 12px;">' +
                                rowsHtml +
                            '</div>' +
                        '</div>' +
                        
                        '<div class="flex justify-between items-center text-[9px] text-slate-400 font-bold ' + (currentLang === 'ar' ? 'tracking-normal normal-case' : 'uppercase tracking-widest') + ' pt-4 border-t border-slate-200 dark:border-slate-800" style="margin-top: 24px;">' +
                            '<span>' + reportTitle + '</span>' +
                            '<span>' + dateStr + '</span>' +
                        '</div>';

                    document.body.appendChild(container);

                    await new Promise((resolve) => {
                        setTimeout(() => {
                            html2canvas(container, {
                                useCORS: true,
                                allowTaint: true,
                                backgroundColor: isDark ? '#020617' : '#f8fafc',
                                scale: 2
                            }).then(canvas => {
                                const imgData = canvas.toDataURL('image/png');
                                const link = document.createElement('a');
                                const partSuffix = chunks.length > 1 ? '_Part_' + (pageIdx + 1) : '';
                                link.download = 'History_' + data.title.replace(/[^a-z0-9]/gi, '_').toLowerCase() + '_' + uniqueTimeStr + partSuffix + '.png';
                                link.href = imgData;
                                document.body.appendChild(link);
                                link.click();
                                document.body.removeChild(link);
                                
                                document.body.removeChild(container);
                                resolve(null);
                            }).catch(err => {
                                console.error("Capture page " + pageIdx + " failed: ", err);
                                document.body.removeChild(container);
                                resolve(null);
                            });
                        }, 400);
                    });
                }

                if (btn) {
                    btn.innerHTML = originalText;
                    btn.disabled = false;
                }

            } catch (e) {
                console.error("Export failed:", e);
                if (btn) {
                    btn.innerHTML = originalText;
                    btn.disabled = false;
                }
            }
        };
  

        window.updateHeaderMode = (activeView) => {
            const sharedHeader = document.getElementById('html-header-wrapper');
            if (!sharedHeader) return;
            sharedHeader.style.display = 'block';
            const isTrainingCompact = (activeView === 'quiz' || activeView === 'test' || activeView === 'test-countdown' || activeView === 'test-loading');
            sharedHeader.classList.toggle('training-controls-mode', isTrainingCompact);
        };

        function render(targetView = view) {
            updateLanguageUI();
            
            window.scrollTo(0, 0);
            
            window.updateHeaderMode(view);

            const useAuroraBg = (view === 'selection' || view === 'quiz' || view === 'test' || view === 'test-countdown' || view === 'test-loading');
            document.body.classList.toggle('aurora-active', useAuroraBg);
            if (typeof window.setAuroraActive === 'function') {
                window.setAuroraActive(useAuroraBg);
            }
            if (useAuroraBg) {
                document.body.style.backgroundColor = '#09071a';
            }

            const screens = ['selection', 'quiz', 'flashcards', 'test-loading', 'test-countdown', 'test', 'summary'];
            screens.forEach(s => {
                const el = document.getElementById('screen-' + s);
                if (el) {
                    if (s === view) {
                        el.classList.remove('hidden');
                    } else {
                        el.classList.add('hidden');
                    }
                }
            });

            const activeScreen = document.getElementById('screen-' + targetView);
            if (!activeScreen) return;

            const main = activeScreen;
            const isDark = document.documentElement.classList.contains('dark');
            
            if (targetView === 'selection') {
                
    const isDark = document.documentElement.classList.contains('dark');
    let sourcesHtml = '';
    if (data.sources && data.sources.length > 0) {
        sourcesHtml = '<div class="mt-16 text-center animate-fadeIn">' +
            '<p class="text-[10px] font-black uppercase tracking-[0.2em] text-slate-300 mb-4">' + t('sourcesTitle') + '</p>' +
            '<div class="flex flex-wrap justify-center gap-3">' +
            data.sources.map(s => '<a href="' + s + '" target="_blank" class="text-xs font-bold text-sky-300 hover:text-sky-200 hover:underline">' + new URL(s).hostname + '</a>').join('') +
            '</div></div>';
    }

    // Load local storage history to show previous results
    let historyHtml = '';
    try {
        const historyKey = "quizgenius-history-" + data.title;
        const rawHist = localStorage.getItem(historyKey);
        const history = rawHist ? JSON.parse(rawHist) : [];
        if (history && history.length > 0) {
            const sortedHist = [...history].reverse();
            const historyRows = sortedHist.map((item) => {
                const date = new Date(item.timestamp);
                const isAr = currentLang === 'ar';
                const dateStr = forceLatinDigits(date.toLocaleDateString(isAr ? 'ar-EG' : (currentLang === 'en' ? 'en-US' : 'fr-FR'), { 
                    day: '2-digit', month: '2-digit', year: 'numeric',
                    hour: '2-digit', minute: '2-digit',
                    hour12: false,
                    numberingSystem: 'latn'
                }));
                const rate = Math.round((item.score / item.total) * 100);
                
                let perfColor = 'bg-rose-500';
                let perfText = 'text-rose-500 dark:text-rose-400';
                if (rate >= 80) {
                    perfColor = 'bg-emerald-500';
                    perfText = 'text-emerald-500 dark:text-emerald-400';
                } else if (rate >= 50) {
                    perfColor = 'bg-blue-500';
                    perfText = 'text-blue-500 dark:text-blue-400';
                } else if (rate >= 30) {
                    perfColor = 'bg-amber-500';
                    perfText = 'text-amber-500 dark:text-amber-400';
                }
                
                const modeLabel = item.mode === 'test' 
                    ? '⏱️ ' + t('testTitle').replace('⚡ ', '') + (item.time ? ' (' + item.time + ')' : '')
                    : '📝 ' + t('quizTitle');

                return `
                    <div class="flex flex-col sm:flex-row items-stretch sm:items-center justify-between p-4 bg-white/95 dark:bg-slate-900/90 backdrop-blur-md rounded-2xl border border-white/20 dark:border-slate-800/80 gap-3 shadow-lg">
                        <div class="flex-grow flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6 text-left">
                            <span class="text-xs font-black uppercase text-slate-400 shrink-0 select-none">${dateStr}</span>
                            <span class="text-sm font-black text-slate-700 dark:text-slate-300">${modeLabel}</span>
                        </div>
                        <div class="flex items-center gap-4 justify-between sm:justify-end shrink-0 select-none">
                            <div class="flex flex-col items-end">
                                <span class="text-base font-black text-slate-800 dark:text-white leading-none">${item.score} / ${item.total}</span>
                                <span class="text-[10px] font-black uppercase tracking-wider ${perfText} mt-1">${rate}%</span>
                            </div>
                            <div class="w-2.5 h-10 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden relative">
                                <div class="absolute bottom-0 left-0 w-full ${perfColor}" style="height: ${rate}%;"></div>
                            </div>
                        </div>
                    </div>
                `;
            }).join('');

            const pullClass = currentLang === 'ar' ? 'flex-row-reverse' : 'flex-row';

            historyHtml = `
                <div class="mt-14 w-full max-w-4xl text-center border-t border-white/15 pt-10 animate-fadeIn">
                    <div class="flex ${pullClass} items-center justify-between mb-6 px-4">
                        <h3 class="text-base font-black uppercase tracking-[0.2em] text-slate-200">${t('historyTitle')}</h3>
                        <button id="btn-export-history" onclick="exportHistoryAsImage()" class="text-[10px] font-black uppercase tracking-widest text-blue-200 hover:text-white bg-blue-950/60 hover:bg-blue-900/80 px-3.5 py-2 rounded-xl border border-blue-400/30 backdrop-blur-sm duration-300">
                            ${t('exportHistory')}
                        </button>
                    </div>
                    <div class="grid gap-3 max-h-96 overflow-y-auto px-1 pr-2">
                        ${historyRows}
                    </div>
                </div>
            `;
        }
    } catch(e) { console.warn("Impossible de charger l'historique de jeu depuis localStorage :", e); }

    let instInfoHtml = '';
    const hasInstInfo = data.institutionName || data.institutionAddress || data.institutionMapImage || data.institutionFacebook || data.institutionInstagram || data.institutionTwitter || data.institutionTiktok || (Array.isArray(data.institutionGalleryImages) && data.institutionGalleryImages.length > 0);

    if (hasInstInfo) {
        let galleryMarqueeHtml = '';
        if (Array.isArray(data.institutionGalleryImages) && data.institutionGalleryImages.length > 0) {
            const imgList = data.institutionGalleryImages;
            const totalCount = imgList.length;
            const minItems = 12;
            const repeatCount = Math.max(2, Math.ceil(minItems / totalCount));
            let baseSet = [];
            for (let r = 0; r < repeatCount; r++) {
                for (let i = 0; i < imgList.length; i++) {
                    baseSet.push({ src: imgList[i], originalIndex: i });
                }
            }
            const fullTrack = [...baseSet, ...baseSet];
            const animDuration = Math.max(20, baseSet.length * 2.8);

            galleryMarqueeHtml = `
                <div class="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800/80 w-full text-left" dir="ltr" style="direction: ltr !important; text-align: left !important;">
                    <div class="flex items-center justify-between text-xs font-black uppercase text-slate-500 dark:text-slate-400 mb-2">
                        <span class="flex items-center gap-2">
                            <svg class="w-4 h-4 text-blue-500" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
                            <span>معرض الصور والأنشطة / Galerie Photos</span>
                        </span>
                    </div>
                    <div class="gallery-marquee-container rounded-2xl bg-slate-50 dark:bg-slate-800/40 p-2.5 border border-slate-200 dark:border-slate-750/80 shadow-inner" dir="ltr" style="direction: ltr !important;">
                        <div class="gallery-marquee-track" style="animation-duration: ${animDuration}s; direction: ltr !important;">
                            ${fullTrack.map((item) => {
                                const realIdx = item.originalIndex;
                                const photoNum = realIdx + 1;
                                return `
                                    <div 
                                        class="shrink-0 w-32 h-24 sm:w-40 sm:h-28 rounded-2xl overflow-hidden border-2 border-white dark:border-slate-700 shadow-md hover:shadow-xl hover:scale-105 hover:border-blue-500 transition-all duration-300 cursor-pointer bg-slate-200 dark:bg-slate-800 relative group" 
                                        onclick="open3DGallery(${realIdx})"
                                        title="Photo ${photoNum} / ${totalCount} - Voir en 3D"
                                    >
                                        <img src="${item.src}" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" alt="Photo ${photoNum}" />
                                        
                                        <!-- Hover Overlay -->
                                        <div class="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center pb-2">
                                            <span class="text-[10px] text-white font-extrabold flex items-center gap-1 bg-blue-600/95 px-2.5 py-0.5 rounded-md shadow-md">
                                                <svg class="w-3 h-3" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v6m3-3H7"/></svg>
                                                <span>Plein écran</span>
                                            </span>
                                        </div>
                                    </div>
                                `;
                            }).join('')}
                        </div>
                    </div>
                </div>
            `;
        }

        instInfoHtml = `
            <div class="w-full max-w-4xl bg-white/95 dark:bg-slate-900/95 backdrop-blur-md p-6 rounded-[2rem] shadow-2xl border border-white/20 dark:border-slate-800 mb-8 max-w-2xl text-center select-none animate-fadeIn">
                <div class="flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div class="flex items-center gap-3.5 w-full sm:w-auto cursor-pointer group" onclick="openWelcomeModal()">
                        ${data.institutionLogo ? `
                            <img src="${data.institutionLogo}" class="w-12 h-12 sm:w-14 sm:h-14 object-contain bg-slate-50 dark:bg-slate-950 rounded-2xl p-1.5 shadow-sm border border-slate-100 dark:border-slate-800 cursor-pointer group-hover:scale-105 transition-transform" />
                        ` : '<div class="w-12 h-12 rounded-2xl bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0 shadow-sm border border-blue-100 dark:border-blue-800/60"><svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 14l9-5-9-5-9 5 9 5z"/><path stroke-linecap="round" stroke-linejoin="round" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"/><path stroke-linecap="round" stroke-linejoin="round" d="M12 14v7"/></svg></div>'}
                        <div class="text-left min-w-0 flex-1">
                            <h4 class="text-base font-black text-slate-800 dark:text-white uppercase tracking-tight truncate group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">${data.institutionName || 'Établissement Scolaire'}</h4>
                            <p class="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-0.5">Coordonnées & Infos utiles</p>
                        </div>
                    </div>
                    
                    <button id="btn-toggle-school-coords" onclick="openWelcomeModal()" class="text-xs font-black uppercase text-blue-600 dark:text-blue-400 bg-blue-50 hover:bg-blue-100 dark:bg-blue-950/40 dark:hover:bg-blue-900/60 hover:scale-105 active:scale-95 transition-all duration-200 px-5 py-2.5 rounded-xl border border-blue-200 dark:border-blue-800 shrink-0 w-full sm:w-auto flex items-center justify-center gap-2 cursor-pointer shadow-sm">
                        <span>✨</span>
                        <span>Voir plus</span>
                    </button>
                </div>
                ${galleryMarqueeHtml}
            </div>
        `;
    }

    main.innerHTML = `
        <div class="flex flex-col items-center justify-center flex-grow animate-fadeIn py-8">
            <div class="text-center mb-10">
                <h2 class="text-4xl font-black text-white mb-2 uppercase tracking-tighter italic drop-shadow-md">${t('methodsTitle')}</h2>
                <p class="text-slate-200/90 font-medium drop-shadow-sm">${t('methodsSub')}</p>
            </div>
            
            ${instInfoHtml}

            <div class="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-4xl">
                <button onclick="setView('quiz')" class="group p-8 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md rounded-[2.5rem] shadow-2xl border-4 border-transparent hover:border-blue-500 transition-all transform hover:-translate-y-2 flex flex-col items-center text-center gap-4">
                    <div class="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 rounded-2xl flex items-center justify-center text-3xl">📝</div>
                    <div>
                        <h3 class="text-lg font-black text-slate-800 dark:text-white mb-1">${t('quizTitle')}</h3>
                        <p class="text-slate-400 text-xs font-semibold">${t('quizSub')}</p>
                        <p class="text-blue-500 text-xs font-bold uppercase tracking-widest mt-2">${quizSet.length} ${t('quizCount')}</p>
                    </div>
                </button>
                <button onclick="setView('flashcards')" class="group p-8 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md rounded-[2.5rem] shadow-2xl border-4 border-transparent hover:border-emerald-500 transition-all transform hover:-translate-y-2 flex flex-col items-center text-center gap-4">
                    <div class="w-16 h-16 bg-emerald-100 dark:bg-emerald-900/30 rounded-2xl flex items-center justify-center text-3xl">🗂️</div>
                    <div>
                        <h3 class="text-lg font-black text-slate-800 dark:text-white mb-1">${t('flashcardsTitle')}</h3>
                        <p class="text-slate-400 text-xs font-semibold">${t('flashcardsSub')}</p>
                        <p class="text-emerald-500 text-xs font-bold uppercase tracking-widest mt-2">${data.flashcards.length} ${t('flashcardsCount')}</p>
                    </div>
                </button>
                <button onclick="startTestCountdown()" class="group p-8 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md rounded-[2.5rem] shadow-2xl border-4 border-transparent hover:border-amber-500 transition-all transform hover:-translate-y-2 flex flex-col items-center text-center gap-4">
                    <div class="w-16 h-16 bg-amber-100 dark:bg-amber-900/30 rounded-2xl flex items-center justify-center text-3xl">⏱️</div>
                    <div>
                        <h3 class="text-lg font-black text-slate-800 dark:text-white mb-1">${t('testTitle')}</h3>
                        <p class="text-slate-400 text-xs font-semibold">${t('testSub')}</p>
                        <p class="text-amber-500 text-xs font-bold uppercase tracking-widest mt-2">${t('testMode')}</p>
                    </div>
                </button>
            </div>
            ${historyHtml}
            ${sourcesHtml}
        </div>
    `;
  
            } else if (targetView === 'quiz') {
                
    const q = quizSet[currentIdx];
    const answered = answers[currentIdx] !== undefined;
    const qIsAr = isArabicText(q.question) || (currentLang === 'ar' && !/[A-Za-z]/.test(q.question || ''));
    const cardAnimClass = animateQuestionTransition ? 'animate-question-quick' : '';
    
    // Check if any option has an image
    const hasOptionsImages = !!(q.optionsImages && q.optionsImages.some(img => img && img.trim() !== ""));

    const optionsHtml = q.options.map((opt, i) => {
        let style = "border-slate-200 dark:border-slate-700 hover:border-blue-400 hover:bg-white dark:hover:bg-slate-800";
        if (answered) {
            if (i === q.correctAnswerIndex) style = "bg-emerald-50 dark:bg-emerald-900/30 border-emerald-500 text-emerald-700 dark:text-emerald-400 ring-4 ring-emerald-100";
            else if (i === answers[currentIdx]) style = "bg-rose-50 dark:bg-rose-900/30 border-rose-500 text-rose-700 dark:text-rose-400 ring-4 ring-rose-100";
            else style = "opacity-40 border-slate-100 grayscale";
        }
        
        const optImage = (q.optionsImages && q.optionsImages[i]) || '';
        const optIsAr = isArabicText(opt);
        const optHasLatin = /[A-Za-z]/.test(opt || '');
        const btnIsRtl = optIsAr || qIsAr || (currentLang === 'ar' && !optHasLatin);
        const textAlignment = btnIsRtl ? 'text-right' : 'text-left';
        const btnDir = btnIsRtl ? 'rtl' : 'ltr';
        const spanDir = optIsAr ? 'rtl' : (optHasLatin ? 'ltr' : (btnIsRtl ? 'rtl' : 'ltr'));
        
        if (hasOptionsImages) {
            let imgPart = '';
            if (optImage) {
                imgPart = `
                    <div data-opt-img-box="true" class="relative w-full h-32 bg-slate-100 dark:bg-slate-900 rounded-xl overflow-hidden mb-3 border border-slate-200/50 dark:border-slate-750/50 flex items-center justify-center shrink-0">
                        <img src="${optImage}" class="w-full h-full object-cover" referrerpolicy="no-referrer" decoding="async" loading="lazy" />
                        <div onclick="event.stopPropagation(); zoomImg('${optImage}')" class="absolute top-2 right-2 px-2 py-1 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white shadow transition pointer-events-auto flex items-center gap-1 scale-90" title="Agrandir">
                            <svg class="w-3 h-3" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v6m3-3H7"></path></svg>
                            <span class="text-[9px] font-black uppercase">Zoom</span>
                        </div>
                    </div>
                `;
            } else {
                imgPart = `
                    <div class="w-full h-8 flex items-center justify-center bg-slate-100/50 dark:bg-slate-800/10 border border-dashed border-slate-200/50 dark:border-slate-700/50 rounded-xl mb-3 shrink-0">
                        <span class="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Pas d'image</span>
                    </div>
                `;
            }
            
            return '<button data-quiz-option="' + i + '" dir="' + btnDir + '" ' + (answered ? 'disabled' : '') + ' onclick="handleAnswer(' + i + ')" class="w-full p-4 ' + textAlignment + ' border-2 rounded-[1.5rem] transition-all duration-300 transform font-bold flex flex-col justify-between ' + style + '">' + imgPart + '<div class="flex items-center justify-between w-full mt-auto gap-2"><span data-opt-text="true" dir="' + spanDir + '" class="text-sm md:text-base leading-snug flex-1 ' + textAlignment + '">' + renderTextWithFractions(opt) + '</span>' + (answered && i === q.correctAnswerIndex ? '<span class="text-[9px] font-black uppercase tracking-widest text-emerald-600 ' + (btnIsRtl ? 'pr-2' : 'pl-2') + ' shrink-0">Correct</span>' : '') + '</div></button>';
        }

        return '<button data-quiz-option="' + i + '" dir="' + btnDir + '" ' + (answered ? 'disabled' : '') + ' onclick="handleAnswer(' + i + ')" class="w-full p-5 ' + textAlignment + ' border-2 rounded-2xl transition-all duration-300 font-bold text-lg ' + style + '"><span data-opt-text="true" dir="' + spanDir + '" class="block w-full ' + textAlignment + '">' + renderTextWithFractions(opt) + '</span></button>';
    }).join('');

    // Question image
    let questionImgHtml = '';
    if (q.questionImage) {
        questionImgHtml = `
            <div class="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8 animate-fadeIn">
                <div class="relative overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm max-h-64 bg-white dark:bg-slate-900 flex items-center justify-center">
                    <img data-question-img="true" src="${q.questionImage}" class="max-h-64 object-contain rounded-2xl" referrerpolicy="no-referrer" decoding="async" />
                </div>
                <button onclick="zoomImg('${q.questionImage}')" class="flex items-center gap-1.5 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-full text-xs font-bold shadow-md hover:scale-105 transition-all duration-200 shrink-0">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v6m3-3H7"></path></svg>
                    <span>Agrandir</span>
                </button>
            </div>
        `;
    }

    // Explanation photos
    let explanationImgsHtml = '';
    if (q.explanationImages && q.explanationImages.filter(img => img && img.trim() !== "").length > 0) {
        const listImgs = q.explanationImages.filter(img => img && img.trim() !== "").map(imgVal => {
            return `
                <div onclick="zoomImg('${imgVal}')" class="relative w-24 h-24 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 cursor-pointer shadow-sm hover:shadow-md hover:scale-105 transition-all duration-300 group/expimg">
                    <img src="${imgVal}" class="w-full h-full object-cover" referrerpolicy="no-referrer" decoding="async" loading="lazy" />
                    <div class="absolute bottom-1 right-1 px-1.5 py-0.5 rounded-lg bg-emerald-600 text-white shadow flex items-center gap-0.5 scale-90">
                        <svg class="w-3 h-3" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v6m3-3H7"></path></svg>
                    </div>
                </div>
            `;
        }).join('');
        explanationImgsHtml = `
            <div class="mt-5 pt-4 border-t border-blue-100/50 dark:border-blue-900/20">
                <p class="text-[10px] font-black uppercase tracking-widest text-blue-500 dark:text-blue-400 mb-3">Illustrations</p>
                <div class="flex flex-wrap gap-3">${listImgs}</div>
            </div>
        `;
    }

    const gridClass = hasOptionsImages ? "grid grid-cols-1 sm:grid-cols-2 gap-4" : "grid gap-3";
    const badgeMargin = qIsAr ? 'ml-2' : 'mr-2';

    const questionTextHtml = (q.question && q.question.trim() !== '') ? `<h2 data-quiz-question="true" dir="${qIsAr ? 'rtl' : 'ltr'}" class="text-xl md:text-2xl font-black text-slate-800 dark:text-white mb-8 leading-tight ${qIsAr ? 'text-right' : 'text-left'}"><span dir="ltr" class="inline-block text-[11px] font-bold text-slate-400 dark:text-slate-500 ${badgeMargin} border border-slate-200/65 dark:border-slate-800/85 px-1.5 py-0.5 rounded-lg select-none">${currentIdx + 1}/${quizSet.length}</span>${renderTextWithFractions(q.question)}</h2>` : '';

    main.innerHTML = `
        <!-- Institution Logo at top corner and Institution Name at top center for Quiz -->
        ${data.institutionLogo ? `
            <div class="fixed top-4 left-4 rtl:left-auto rtl:right-4 z-[9999] animate-fadeIn">
                <img src="${data.institutionLogo}" alt="Logo" class="h-10 w-10 object-contain rounded-lg bg-white dark:bg-slate-900 p-1 border border-slate-200/50 dark:border-slate-800/50 shadow-sm" />
            </div>
        ` : ''}
        ${data.institutionName ? `
            <div class="flex flex-col items-center gap-2 mb-6 shrink-0">
                <span class="text-[10px] font-black uppercase tracking-[0.25em] text-slate-200 dark:text-slate-300 font-sans text-center drop-shadow-sm">${data.institutionName}</span>
            </div>
        ` : ''}

        <div id="quiz-question-card" class="bg-white/95 dark:bg-slate-900/95 backdrop-blur-md p-8 md:p-12 rounded-[3rem] shadow-2xl border border-white/20 dark:border-slate-800 ${cardAnimClass} flex-grow my-auto max-w-2xl mx-auto w-full">
            ${questionTextHtml}
            ${questionImgHtml}
            <div data-quiz-options="true" class="${gridClass}">${optionsHtml}</div>
            ${answered ? `
                <div class="mt-8 p-6 bg-blue-50/50 dark:bg-blue-900/20 rounded-2xl border border-blue-100 dark:border-blue-800 animate-fadeIn">
                    <div class="text-slate-700 dark:text-slate-300 italic font-medium leading-relaxed space-y-1">${renderExplanationWithBidi(q.explanation, qIsAr || currentLang === 'ar')}</div>
                    ${explanationImgsHtml}
                    <button onclick="nextQ()" class="mt-6 w-full bg-blue-600 text-white p-4 rounded-xl font-black uppercase tracking-widest shadow-lg transform hover:scale-[1.02] active:scale-95 transition-all">${t('next')}</button>
                </div>
            ` : ''}
        </div>
        <!-- Serie Title at bottom -->
        <div class="mt-6 text-center shrink-0">
             <span class="text-[10px] font-black tracking-widest text-slate-300 hover:text-white uppercase cursor-pointer transition-colors" onclick="setView('selection')">
                 &larr; ${data.title}
             </span>
        </div>
    `;
    fitQuizToViewport('quiz-question-card', 'quiz-' + currentIdx, answered);
  
                animateQuestionTransition = false;
            } else if (targetView === 'flashcards') {
                
    document.body.style.backgroundColor = isDark ? '#020617' : '#f8fafc';
    const totalCards = data.flashcards.length;
    const fcThemeOrder = ['fc-s6', 'fc-s1', 'fc-s3', 'fc-s9', 'fc-s8', 'fc-s2', 'fc-s4', 'fc-s7', 'fc-s10', 'fc-s5'];
    const cardsHtml = data.flashcards.map((card, idx) => {
        const themeClass = fcThemeOrder[idx % fcThemeOrder.length];
        const cardNumStr = String(idx + 1).padStart(2, '0') + ' / ' + String(totalCards).padStart(2, '0');

        const frontIsAr = isArabicText(card.front) || (currentLang === 'ar' && !/[A-Za-z]/.test(card.front || ''));
        const backIsAr = isArabicText(card.back) || (currentLang === 'ar' && !/[A-Za-z]/.test(card.back || ''));

        let frontContent = '';
        if (card.frontImage) {
            frontContent += '<img src="' + card.frontImage + '" class="max-h-32 w-auto object-contain rounded-xl mb-2 shadow-md bg-white/95 border border-white/20" referrerPolicy="no-referrer" />';
        }
        frontContent += '<p dir="' + (frontIsAr ? 'rtl' : 'ltr') + '" class="text-lg sm:text-xl font-bold text-center leading-snug">' + renderTextWithFractions(card.front) + '</p>';

        let backContent = '';
        if (card.backImage) {
            backContent += '<img src="' + card.backImage + '" class="max-h-32 w-auto object-contain rounded-xl mb-2 shadow-md bg-white/95 border border-white/20" referrerPolicy="no-referrer" />';
        }
        backContent += '<p dir="' + (backIsAr ? 'rtl' : 'ltr') + '" class="text-base sm:text-lg font-medium text-center leading-relaxed">' + renderTextWithFractions(card.back) + '</p>';

        return `
        <div class="card-flip fc-themed ${themeClass} w-full" onclick="this.querySelector('.card-inner').classList.toggle('is-flipped')">
            <div class="card-inner">
                <div class="card-front">
                    <div class="fc-top">
                        <span class="fc-badge">${t('question')}</span>
                        <span class="fc-num" dir="ltr">${cardNumStr}</span>
                    </div>
                    <div class="fc-center">
                        ${frontContent}
                    </div>
                    <div class="fc-footer">
                        <span class="fc-hint">${t('clickToFlip')}</span>
                    </div>
                </div>
                <div class="card-back">
                    <div class="fc-top">
                        <span class="fc-badge">${t('answerLabel')}</span>
                        <span class="fc-num" dir="ltr">${cardNumStr}</span>
                    </div>
                    <div class="fc-center">
                        ${backContent}
                    </div>
                    <div class="fc-footer">
                        <span class="fc-hint">${t('clickToFlip')}</span>
                    </div>
                </div>
            </div>
        </div>
        `;
    }).join('');

    main.innerHTML = `
        <div class="animate-fadeIn py-6 space-y-6 flex flex-col items-center">
            <div class="text-center">
                <h2 class="text-2xl font-black text-emerald-600 dark:text-emerald-400 uppercase italic">${t('flashcardsTitle')}</h2>
                <button onclick="setView('selection')" class="mt-2 text-[10px] font-black uppercase text-slate-400 hover:text-slate-600 tracking-widest bg-slate-100 dark:bg-slate-800 px-3 py-1.5 rounded-full transition-all">${t('backToMenu')}</button>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-5 w-full max-w-4xl">${cardsHtml}</div>
        </div>
    `;
  
            } else if (targetView === 'test-loading') {
                
    main.innerHTML = `
        <div class="flex flex-col items-center justify-center flex-grow animate-fadeIn py-12">
            <div class="bg-white/95 dark:bg-slate-900/95 backdrop-blur-md p-10 md:p-12 rounded-[3.5rem] shadow-2xl text-center max-w-sm w-full border border-slate-100 dark:border-slate-800">
                <!-- Circular spinner (donut) -->
                <div class="relative w-24 h-24 mx-auto mb-8 flex items-center justify-center">
                    <div class="absolute w-24 h-24 rounded-full border-4 border-slate-100 dark:border-slate-800"></div>
                    <div class="absolute w-24 h-24 rounded-full border-4 border-t-amber-500 border-r-amber-500 border-b-transparent border-l-transparent animate-spin"></div>
                </div>
                <h2 class="text-2xl font-black text-slate-800 dark:text-white uppercase tracking-tighter mb-4 italic">${t('preparing')}</h2>
                <p class="text-slate-500 text-sm dark:text-slate-400 font-medium leading-relaxed mb-6">${t('preparingSub')}</p>
                
                <!-- Progress indicator -->
                <div id="preload-progress-container" class="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-2 overflow-hidden relative">
                    <div id="preload-progress-bar" class="bg-amber-500 h-full rounded-full transition-all duration-300 w-0"></div>
                </div>
                <div id="preload-progress-text" class="mt-3 text-xs font-black tracking-widest text-amber-500 dark:text-amber-400 font-mono text-center">0%</div>
            </div>
        </div>
    `;
  
            } else if (targetView === 'test-countdown') {
                
    main.innerHTML = `
        <div class="flex flex-col items-center justify-center flex-grow animate-fadeIn py-12">
            <div class="bg-white/95 dark:bg-slate-900/95 backdrop-blur-md p-10 md:p-12 rounded-[3.5rem] shadow-2xl text-center max-w-md w-full border border-slate-100 dark:border-slate-800">
                <h2 class="text-3xl font-black text-slate-800 dark:text-white uppercase tracking-tighter mb-4 italic">${t('getReady')}</h2>
                <p class="text-slate-500 text-sm dark:text-slate-400 mb-8 font-medium">${t('getReadySub')}</p>
                <div class="w-36 h-36 rounded-full bg-amber-50 dark:bg-amber-950/30 border-4 border-amber-500 flex items-center justify-center mx-auto mb-6 shadow-inner">
                    <span id="countdown-digits" class="text-7xl font-extrabold text-amber-500 dark:text-amber-400 TransitionDuration transition-all duration-300 transform inline-block">${countdownVal}</span>
                </div>
                <p class="text-[10px] font-black uppercase text-slate-400 tracking-widest">${t('timerActive')}</p>
            </div>
        </div>
    `;
  
            } else if (targetView === 'test') {
                
    const q = quizSet[currentIdx];
    const qIsAr = isArabicText(q.question) || (currentLang === 'ar' && !/[A-Za-z]/.test(q.question || ''));
    const cardAnimClass = animateQuestionTransition ? 'animate-question-quick' : '';
    
    // Check if any option has an image
    const hasOptionsImages = !!(q.optionsImages && q.optionsImages.some(img => img && img.trim() !== ""));

    const optionsHtml = q.options.map((opt, i) => {
        const optImage = (q.optionsImages && q.optionsImages[i]) || '';
        const optIsAr = isArabicText(opt);
        const optHasLatin = /[A-Za-z]/.test(opt || '');
        const btnIsRtl = optIsAr || qIsAr || (currentLang === 'ar' && !optHasLatin);
        const textAlignment = btnIsRtl ? 'text-right' : 'text-left';
        const btnDir = btnIsRtl ? 'rtl' : 'ltr';
        const spanDir = optIsAr ? 'rtl' : (optHasLatin ? 'ltr' : (btnIsRtl ? 'rtl' : 'ltr'));

        if (hasOptionsImages) {
            let imgPart = '';
            if (optImage) {
                imgPart = `
                    <div data-opt-img-box="true" class="relative w-full h-32 bg-slate-100 dark:bg-slate-900 rounded-xl overflow-hidden mb-3 border border-slate-200/50 dark:border-slate-700/50 flex items-center justify-center shrink-0">
                        <img src="${optImage}" class="w-full h-full object-cover" referrerpolicy="no-referrer" decoding="async" loading="lazy" />
                        <div onclick="event.stopPropagation(); zoomImg('${optImage}')" class="absolute top-2 right-2 px-2 py-1 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white shadow transition pointer-events-auto flex items-center gap-1 scale-90" title="Agrandir">
                            <svg class="w-3 h-3" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v6m3-3H7"></path></svg>
                            <span class="text-[9px] font-black uppercase">Zoom</span>
                        </div>
                    </div>
                `;
            } else {
                imgPart = `
                    <div class="w-full h-8 flex items-center justify-center bg-slate-100/50 dark:bg-slate-800/10 border border-dashed border-slate-200/50 dark:border-slate-700/50 rounded-xl mb-3 shrink-0">
                        <span class="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Pas d'image</span>
                    </div>
                `;
            }
            return '<button data-quiz-option="' + i + '" data-test-opt="' + i + '" dir="' + btnDir + '" onclick="handleTestAnswer(' + i + ', event)" class="w-full p-4 ' + textAlignment + ' bg-white/80 dark:bg-slate-800/80 border-2 border-slate-200 dark:border-slate-700 hover:border-amber-500 dark:hover:border-amber-400 hover:bg-slate-50 dark:hover:bg-slate-900 transition-all font-bold rounded-[1.5rem] shadow-sm flex flex-col justify-between hover:scale-[1.02] transform duration-300">' + imgPart + '<div class="w-full mt-auto"><span data-opt-text="true" dir="' + spanDir + '" class="text-sm md:text-base leading-snug block w-full ' + textAlignment + '">' + renderTextWithFractions(opt) + '</span></div></button>';
        }

        return '<button data-quiz-option="' + i + '" data-test-opt="' + i + '" dir="' + btnDir + '" onclick="handleTestAnswer(' + i + ', event)" class="w-full p-5 ' + textAlignment + ' bg-white/80 dark:bg-slate-800/80 border-2 border-slate-200 dark:border-slate-700 hover:border-amber-500 dark:hover:border-amber-400 hover:bg-slate-50 dark:hover:bg-slate-900 transition-all font-bold text-lg rounded-2xl shadow-sm"><span data-opt-text="true" dir="' + spanDir + '" class="block w-full ' + textAlignment + '">' + renderTextWithFractions(opt) + '</span></button>';
    }).join('');

    // Question image
    let questionImgHtml = '';
    if (q.questionImage) {
        questionImgHtml = `
            <div class="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8 animate-fadeIn">
                <div class="relative overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm max-h-64 bg-white dark:bg-slate-900 flex items-center justify-center">
                    <img data-question-img="true" src="${q.questionImage}" class="max-h-64 object-contain rounded-2xl" referrerpolicy="no-referrer" decoding="async" />
                </div>
                <button onclick="zoomImg('${q.questionImage}')" class="flex items-center gap-1.5 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-full text-xs font-bold shadow-md hover:scale-105 transition-all duration-200 shrink-0">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v6m3-3H7"></path></svg>
                    <span>Agrandir</span>
                </button>
            </div>
        `;
    }

    const gridClass = hasOptionsImages ? "grid grid-cols-1 sm:grid-cols-2 gap-4" : "grid gap-3";
    const badgeMargin = qIsAr ? 'ml-2' : 'mr-2';

    const questionTextHtml = (q.question && q.question.trim() !== '') ? `<h2 data-quiz-question="true" dir="${qIsAr ? 'rtl' : 'ltr'}" class="text-xl md:text-2xl font-black text-slate-800 dark:text-white mb-8 leading-tight ${qIsAr ? 'text-right' : 'text-left'}"><span dir="ltr" class="inline-block text-[11px] font-bold text-slate-400 dark:text-slate-500 ${badgeMargin} border border-slate-200/65 dark:border-slate-800/85 px-1.5 py-0.5 rounded-lg select-none">${currentIdx + 1}/${quizSet.length}</span>${renderTextWithFractions(q.question)}</h2>` : '';

    main.innerHTML = `
        <!-- Institution Name / Timer at top for Test Chrono -->
        ${data.institutionLogo ? `
            <div class="fixed top-4 left-4 rtl:left-auto rtl:right-4 z-[9999] animate-fadeIn">
                <img src="${data.institutionLogo}" alt="Logo" class="h-10 w-10 object-contain rounded-lg bg-white dark:bg-slate-900 p-1 border border-slate-200/50 dark:border-slate-800/50 shadow-sm" />
            </div>
        ` : ''}
        
        <div class="flex flex-col items-center gap-2 mb-6 shrink-0">
            ${data.institutionName ? `<span class="text-[10px] font-black uppercase tracking-[0.25em] text-slate-200 dark:text-slate-300 font-sans text-center drop-shadow-sm">${data.institutionName}</span>` : ''}
            <!-- Timer at the center (just below school name) -->
            <div class="text-center font-mono text-xs font-black bg-slate-100 dark:bg-slate-950 text-slate-700 dark:text-slate-300 px-4 py-1.5 rounded-full border border-slate-200 dark:border-slate-800 shadow-sm inline-block mx-auto" id="test-timer">
                ${elapsedTimeStr}
            </div>
        </div>

        <div id="test-question-card" class="bg-white/95 dark:bg-slate-900/95 backdrop-blur-md p-8 md:p-12 rounded-[3rem] shadow-2xl border border-white/20 dark:border-slate-800 ${cardAnimClass} flex-grow my-auto max-w-2xl mx-auto w-full">
            ${questionTextHtml}
            ${questionImgHtml}
            <div data-quiz-options="true" class="${gridClass}">${optionsHtml}</div>
        </div>
        <!-- Serie Title & Test Chrono Label at bottom -->
        <div class="mt-6 text-center shrink-0 flex items-center justify-center gap-3">
             <span class="text-[10px] font-black tracking-widest text-slate-300 hover:text-white uppercase cursor-pointer transition-colors" onclick="setView('selection')">
                 &larr; ${data.title}
             </span>
             <span class="w-1.5 h-1.5 rounded-full bg-slate-500"></span>
             <span class="text-[10px] font-black tracking-widest text-amber-400 uppercase">
                 ${t('testChrono')}
             </span>
        </div>
    `;
    fitQuizToViewport('test-question-card', 'test-' + currentIdx, false);
  
                animateQuestionTransition = false;
            } else if (targetView === 'summary') {
                
    document.body.style.backgroundColor = isDark ? '#020617' : '#f8fafc';
    const perc = Math.round((score / quizSet.length) * 100);
    const hasErrors = score < quizSet.length;
    
    // Play celebration sound when feedback is displayed
    if (typeof playCelebration === 'function') {
        setTimeout(() => {
            playCelebration(perc >= 50);
        }, 150);
    }

    // Determine professional/motivating messages based on accuracy percentage
    let feedbackTitle = '';
    let feedbackMessage = '';
    if (perc >= 80) {
        feedbackTitle = t('performanceRemarquable');
        feedbackMessage = t('remarquableMsg');
    } else if (perc >= 50) {
        feedbackTitle = t('tresProche');
        feedbackMessage = t('tresProcheMsg');
    } else if (perc >= 30) {
        feedbackTitle = t('poursuivezEfforts');
        feedbackMessage = t('poursuivezEffortsMsg');
    } else {
        feedbackTitle = t('continuezEtudier');
        feedbackMessage = t('continuezEtudierMsg');
    }

    // Add time taken info if in test mode
    let timeTakenHtml = '';
    if (quizMode === 'test') {
        timeTakenHtml = `
            <div class="p-8 bg-blue-50 dark:bg-blue-950/20 rounded-[2rem] border border-blue-100 dark:border-blue-800/30 group hover:scale-[1.03] transition-transform">
                <p class="text-blue-600 dark:text-blue-400 font-extrabold text-5xl mb-2">${elapsedTimeStr}</p>
                <p class="text-blue-500 font-black uppercase text-[10px] tracking-widest">${t('elapsedTime')}</p>
            </div>
        `;
    }

    const statusBubblesHtml = quizSet.map((q, idx) => {
        const isCorrect = answers[idx] === q.correctAnswerIndex;
        const circleClasses = isCorrect
            ? 'bg-emerald-500 ring-2 ring-emerald-200 dark:ring-emerald-900/60'
            : 'bg-rose-500 ring-2 ring-rose-200 dark:ring-rose-900/60';
        const statusTitle = t('question') + ' ' + (idx + 1) + ' : ' + (isCorrect ? t('correct') : t('incorrect'));
        return '<span class="inline-block w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full shadow-sm transition-transform hover:scale-125 ' + circleClasses + '" title="' + statusTitle + '"></span>';
    }).join('');

    const recapHtml = quizSet.map((q, idx) => {
        const correct = answers[idx] === q.correctAnswerIndex;
        const qIsAr = isArabicText(q.question) || (currentLang === 'ar' && !/[A-Za-z]/.test(q.question || ''));
        const ansText = q.options[q.correctAnswerIndex] || '';
        const ansIsAr = isArabicText(ansText) || ((qIsAr || currentLang === 'ar') && !/[A-Za-z]/.test(ansText));

        return '<div class="p-6 rounded-3xl border-2 ' + (correct ? 'bg-emerald-50/20 border-emerald-100 dark:border-emerald-900/10 dark:bg-emerald-950/5' : 'bg-rose-50/20 border-rose-100 dark:border-rose-900/10 dark:bg-rose-950/5') + '">' +
            '<h4 dir="' + (qIsAr ? 'rtl' : 'ltr') + '" class="font-black text-slate-800 dark:text-white mb-2 text-lg ' + (qIsAr ? 'text-right' : 'text-left') + '">' + renderTextWithFractions(q.question) + '</h4>' +
            '<p class="text-sm ' + (correct ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400') + ' font-black uppercase tracking-wider">' + (correct ? t('correct') : t('incorrect')) + '</p>' +
            '<div dir="' + (ansIsAr ? 'rtl' : 'ltr') + '" class="mt-2 text-xs font-bold text-slate-400 ' + (ansIsAr ? 'text-right' : 'text-left') + '">' + t('correctAnswer') + ' ' + renderTextWithFractions(ansText) + '</div>' +
            '<div class="text-xs text-slate-500 dark:text-slate-400 mt-2 italic font-medium leading-relaxed space-y-1">' + renderExplanationWithBidi(q.explanation, qIsAr || currentLang === 'ar') + '</div>' +
            '</div>';
    }).join('');

    main.innerHTML = `
        <div class="space-y-10 animate-fadeIn py-8 max-w-2xl mx-auto w-full">
            <div class="text-center bg-white dark:bg-slate-900 p-10 md:p-12 rounded-[3rem] shadow-2xl border border-slate-100 dark:border-slate-800">
                <div class="text-6xl mb-6">${perc >= 80 ? '🏆' : '🔥'}</div>
                <h2 class="text-4xl font-black text-slate-800 dark:text-white mb-2 tracking-tighter">${t('score')} ${score} / ${quizSet.length}</h2>
                <p class="text-slate-400 font-bold uppercase tracking-widest text-xs mb-4">${perc}% ${t('successRate')}</p>
                
                <h3 class="text-xl font-black text-slate-800 dark:text-white mb-2">${feedbackTitle}</h3>
                <p class="text-slate-500 dark:text-slate-400 text-sm mb-6 leading-relaxed max-w-md mx-auto font-medium">${feedbackMessage}</p>

                <div class="flex flex-wrap items-center justify-center gap-2 mb-6 max-w-lg mx-auto" aria-label="${t('questionStatus')}">
                    ${statusBubblesHtml}
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10 max-w-lg mx-auto">
                    <div class="p-8 bg-emerald-50 dark:bg-emerald-950/20 rounded-[2rem] border border-emerald-100 dark:border-emerald-800/30 group hover:scale-[1.03] transition-transform">
                        <p class="text-emerald-600 dark:text-emerald-400 font-extrabold text-5xl mb-2">${score}</p>
                        <p class="text-emerald-500 font-black uppercase text-[10px] tracking-widest">${t('correctAnswers')}</p>
                    </div>
                    ${timeTakenHtml || `
                        <div class="p-8 bg-slate-50 dark:bg-slate-800/50 rounded-[2rem] border border-slate-100 dark:border-slate-700/50 group hover:scale-[1.03] transition-transform">
                            <p class="text-slate-800 dark:text-white font-extrabold text-5xl mb-2">${perc}%</p>
                            <p class="text-slate-400 font-black uppercase text-[10px] tracking-widest">${t('accuracyObtained')}</p>
                        </div>
                    `}
                </div>
                
                <div class="flex flex-col gap-3 max-w-xs mx-auto text-center" dir="ltr">
                    ${hasErrors && quizMode !== 'test' ? '<button onclick="reviewErrors()" class="w-full bg-amber-500 hover:bg-amber-600 text-white p-4 rounded-xl font-black text-sm tracking-widest shadow-lg transform hover:scale-[1.02] transition-all">' + t('reviewErrors') + '</button>' : ''}
                    <button onclick="restartCurrentMode()" class="w-full bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white p-4 rounded-xl font-black text-sm tracking-widest shadow-lg transform hover:scale-[1.02] transition-all">
                        ${quizMode === 'test' ? t('restartTest') : t('restartQuiz')}
                    </button>
                    <button onclick="exportFeedbackAsImage()" class="w-full bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white p-4 rounded-xl font-black text-sm tracking-widest shadow-lg transform hover:scale-[1.02] transition-colors">${t('exportFeedback')}</button>
                    <button onclick="setView('selection')" class="w-full bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 text-slate-800 dark:text-white p-4 rounded-xl font-black text-sm tracking-widest shadow-lg transform hover:scale-[1.02] transition-all">${t('mainMenu')}</button>
                    <button onclick="location.reload()" class="w-full bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 p-3 rounded-lg font-bold hover:bg-slate-200 transition-all text-xs">${t('restart')}</button>
                </div>
            </div>

            <div class="space-y-4">
                <h3 class="text-center text-slate-400 font-black uppercase text-[10px] tracking-widest">${t('sessionRecap')}</h3>
                <div class="space-y-4">${recapHtml}</div>
            </div>
        </div>
    `;
  
            }
        }

        const preloadImages = () => {
            const urls = new Set();
            if (data && data.institutionLogo) urls.add(data.institutionLogo);
            if (data && data.institutionMapImage) urls.add(data.institutionMapImage);
            
            if (data && Array.isArray(data.quiz)) {
                data.quiz.forEach(q => {
                    if (q.questionImage) urls.add(q.questionImage);
                    if (Array.isArray(q.optionsImages)) {
                        q.optionsImages.forEach(img => { if (img) urls.add(img); });
                    }
                    if (Array.isArray(q.explanationImages)) {
                        q.explanationImages.forEach(img => { if (img) urls.add(img); });
                    }
                });
            }
            
            if (data && Array.isArray(data.flashcards)) {
                data.flashcards.forEach(c => {
                    if (c.frontImage) urls.add(c.frontImage);
                    if (c.backImage) urls.add(c.backImage);
                });
            }
            
            window.activePreloadedImages = [];
            setTimeout(() => {
                urls.forEach(url => {
                    if (typeof url === 'string' && url.trim().length > 0) {
                        const img = new Image();
                        img.decoding = 'async';
                        img.src = url.trim();
                        window.activePreloadedImages.push(img);
                    }
                });
            }, 200);
        };

        render();
        preloadImages();
    
