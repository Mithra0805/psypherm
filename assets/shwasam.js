// SHWASAM Product Page Interactions
// PSYPHERM Embedded Intelligence & Air purification Showcase

document.addEventListener('DOMContentLoaded', () => {
    initHeroParticles();
    initProduct3DTilt();
    initAirflowSimulation();
    initFilterExplodedStack();
    initMobileAppDashboard();
    initInteractiveRemoves();
});

/* ==========================================
   1. HERO PARTICLES (CANVAS)
   ========================================== */
function initHeroParticles() {
    const canvas = document.getElementById('hero-particles-canvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let particles = [];
    const particleCount = 60;
    let width = canvas.width = canvas.parentElement.offsetWidth;
    let height = canvas.height = canvas.parentElement.offsetHeight;

    let mouse = { x: -1000, y: -1000, radius: 150 };

    window.addEventListener('resize', () => {
        if (!canvas.parentElement) return;
        width = canvas.width = canvas.parentElement.offsetWidth;
        height = canvas.height = canvas.parentElement.offsetHeight;
    });

    canvas.parentElement.addEventListener('mousemove', (e) => {
        const rect = canvas.getBoundingClientRect();
        mouse.x = e.clientX - rect.left;
        mouse.y = e.clientY - rect.top;
    });

    canvas.parentElement.addEventListener('mouseleave', () => {
        mouse.x = -1000;
        mouse.y = -1000;
    });

    class Particle {
        constructor() {
            this.reset();
            this.y = Math.random() * height;
        }

        reset() {
            this.x = Math.random() * width;
            this.y = height + Math.random() * 20;
            this.size = Math.random() * 3 + 1;
            this.speedY = -(Math.random() * 1.5 + 0.5);
            this.speedX = Math.random() * 0.6 - 0.3;
            this.alpha = Math.random() * 0.5 + 0.1;
            this.baseAlpha = this.alpha;
            this.color = '0, 209, 255'; // Pulse Blue primary
            if (Math.random() > 0.6) {
                this.color = '212, 141, 59'; // Accent Gold
            }
        }

        update() {
            this.y += this.speedY;
            this.x += this.speedX + Math.sin(this.y * 0.01) * 0.2; // gentle wave

            // Mouse interaction (repel)
            const dx = this.x - mouse.x;
            const dy = this.y - mouse.y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < mouse.radius) {
                const force = (mouse.radius - distance) / mouse.radius;
                const angle = Math.atan2(dy, dx);
                this.x += Math.cos(angle) * force * 5;
                this.y += Math.sin(angle) * force * 5;
                this.alpha = Math.min(0.9, this.baseAlpha + force * 0.4);
            } else {
                if (this.alpha > this.baseAlpha) {
                    this.alpha -= 0.01;
                }
            }

            if (this.y < 0 || this.x < 0 || this.x > width) {
                this.reset();
            }
        }

        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(${this.color}, ${this.alpha})`;
            ctx.shadowColor = `rgba(${this.color}, 0.5)`;
            ctx.shadowBlur = this.size * 2;
            ctx.fill();
            ctx.shadowBlur = 0; // reset
        }
    }

    // Initialize particles
    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }

    function animate() {
        ctx.clearRect(0, 0, width, height);
        particles.forEach(p => {
            p.update();
            p.draw();
        });
        requestAnimationFrame(animate);
    }
    animate();
}

/* ==========================================
   2. PRODUCT SHOWCASE 3D CARD TILT
   ========================================== */
function initProduct3DTilt() {
    const card = document.querySelector('.showcase-3d-card');
    const container = document.querySelector('.showcase-3d-container');
    if (!card || !container) return;

    container.addEventListener('mousemove', (e) => {
        const rect = container.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        // Calculate rotation degrees based on mouse position relative to center
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = -(y - centerY) / 15;
        const rotateY = (x - centerX) / 15;

        card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.03)`;
        
        // Dynamic glare effect based on position
        const glare = card.querySelector('.card-glare');
        if (glare) {
            const angle = Math.atan2(y - centerY, x - centerX) * (180 / Math.PI);
            glare.style.background = `linear-gradient(${angle}deg, rgba(255,255,255,0.1) 0%, transparent 60%)`;
        }
    });

    container.addEventListener('mouseleave', () => {
        card.style.transform = 'rotateX(0deg) rotateY(0deg) scale(1)';
        const glare = card.querySelector('.card-glare');
        if (glare) {
            glare.style.background = 'transparent';
        }
    });

    // Color Swatches Selection
    const swatches = document.querySelectorAll('.swatch');
    const deviceImg = document.getElementById('showcase-device-image');
    const deviceHueOverlay = document.getElementById('device-hue-overlay');

    swatches.forEach(swatch => {
        swatch.addEventListener('click', () => {
            swatches.forEach(s => s.classList.remove('active'));
            swatch.classList.add('active');

            const color = swatch.getAttribute('data-color');
            
            // Apply overlay filter tints to mock physical models
            if (color === 'white') {
                deviceImg.style.filter = 'brightness(1.5) contrast(0.9) grayscale(1)';
                deviceHueOverlay.style.background = 'rgba(255, 255, 255, 0.1)';
            } else if (color === 'black') {
                deviceImg.style.filter = 'none';
                deviceHueOverlay.style.background = 'rgba(0,0,0,0)';
            } else if (color === 'silver') {
                deviceImg.style.filter = 'brightness(1.2) contrast(1.1) grayscale(0.8)';
                deviceHueOverlay.style.background = 'linear-gradient(135deg, rgba(224, 224, 224, 0.15) 0%, transparent 80%)';
            }
        });
    });
}

/* ==========================================
   3. AIRFLOW PARTICLE SIMULATION (CANVAS)
   ========================================== */
function initAirflowSimulation() {
    const canvas = document.getElementById('airflow-canvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let particles = [];
    let width = canvas.width = canvas.offsetWidth;
    let height = canvas.height = canvas.offsetHeight;

    window.addEventListener('resize', () => {
        width = canvas.width = canvas.offsetWidth;
        height = canvas.height = canvas.offsetHeight;
    });

    // Define vertical boundaries for filter stages
    const preFilterY = height * 0.70;
    const hepaY = height * 0.50;
    const carbonY = height * 0.35;
    const sensorsY = height * 0.20;

    class AirParticle {
        constructor() {
            this.reset();
            // Stagger start positions across height
            this.y = Math.random() * height;
        }

        reset() {
            this.x = Math.random() * (width - 60) + 30;
            this.y = height + Math.random() * 20;
            this.size = Math.random() * 4 + 2;
            this.speedY = -(Math.random() * 1.5 + 1);
            this.state = 'polluted'; // polluted -> prefiltered -> hepaFiltered -> carbonFiltered -> smartClean -> clean
            this.color = '161, 161, 166'; // gray
            this.alpha = Math.random() * 0.6 + 0.3;
        }

        update() {
            this.y += this.speedY;
            this.x += Math.sin(this.y * 0.02) * 0.5;

            // Transition states based on vertical coordinates
            if (this.y < preFilterY && this.state === 'polluted') {
                this.state = 'prefiltered';
                this.color = '120, 110, 120'; // slightly brown/yellow trapped
                this.size = Math.max(1.5, this.size - 1.5); // pre-filter traps large dust
            }
            
            if (this.y < hepaY && this.state === 'prefiltered') {
                this.state = 'hepaFiltered';
                this.color = '100, 150, 180'; // blue-grey
                this.size = Math.max(1, this.size - 1.2); // HEPA traps microparticles
            }

            if (this.y < carbonY && this.state === 'hepaFiltered') {
                this.state = 'carbonFiltered';
                this.color = '0, 209, 255'; // glow blue
                this.alpha = Math.max(0.2, this.alpha - 0.2); // odor particles absorbed/disappearing
            }

            if (this.y < sensorsY && this.state === 'carbonFiltered') {
                this.state = 'smartClean';
                this.color = '0, 255, 180'; // green clean glow
                this.alpha = Math.min(1.0, this.alpha + 0.4);
                this.speedY *= 1.3; // speed up as fan forces it out
            }

            if (this.y < 30) {
                this.reset();
            }
        }

        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(${this.color}, ${this.alpha})`;
            
            // Draw extra glowing shadow for clean particles
            if (this.state === 'smartClean') {
                ctx.shadowColor = `rgba(${this.color}, 0.8)`;
                ctx.shadowBlur = 10;
            }
            
            ctx.fill();
            ctx.shadowBlur = 0; // reset
        }
    }

    // Populate particles
    const particleCount = 90;
    for (let i = 0; i < particleCount; i++) {
        particles.push(new AirParticle());
    }

    function animate() {
        // Draw background graphics
        ctx.clearRect(0, 0, width, height);

        // Draw filter boundaries and text descriptions
        drawFilterGuidelines();

        particles.forEach(p => {
            p.update();
            p.draw();
        });

        requestAnimationFrame(animate);
    }

    function drawFilterGuidelines() {
        ctx.strokeStyle = 'rgba(212, 141, 59, 0.08)';
        ctx.lineWidth = 1;
        ctx.fillStyle = 'rgba(161, 161, 166, 0.4)';
        ctx.font = 'bold 10px Rajdhani';

        const stages = [
            { y: preFilterY, label: 'PRE-FILTER LAYER' },
            { y: hepaY, label: 'HEPA H13 MICRO-FILTRATION' },
            { y: carbonY, label: 'ACTIVATED CARBON ODOR CELL' },
            { y: sensorsY, label: 'INTELLIGENT LASER SENSOR SHIELD' }
        ];

        stages.forEach(stage => {
            ctx.beginPath();
            ctx.moveTo(0, stage.y);
            ctx.lineTo(width, stage.y);
            ctx.stroke();
            
            ctx.fillText(stage.label, 15, stage.y - 8);
        });
    }

    animate();
}

/* ==========================================
   4. INTERACTIVE EXPLODED FILTER STACK
   ========================================== */
function initFilterExplodedStack() {
    // Rely on ScrollTrigger to separate items when in viewport
    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;

    gsap.registerPlugin(ScrollTrigger);

    const stackTrigger = ScrollTrigger.create({
        trigger: '.exploded-view-section',
        start: 'top 60%',
        end: 'bottom 10%',
        scrub: 1.5,
        onUpdate: (self) => {
            const progress = self.progress; // 0 to 1
            const factor = progress * 130; // Max displacement in pixels

            // Translate layers outwards
            const cap = document.querySelector('.exploded-cap');
            const carbon = document.querySelector('.exploded-carbon');
            const hepa = document.querySelector('.exploded-hepa');
            const pre = document.querySelector('.exploded-pre');
            const core = document.querySelector('.exploded-core');

            if (cap) cap.style.transform = `translateY(-${factor * 1.5}px) rotateX(15deg)`;
            if (carbon) carbon.style.transform = `translateY(-${factor * 0.7}px) rotateX(15deg)`;
            if (hepa) hepa.style.transform = `translateY(${factor * 0.1}px) rotateX(15deg)`;
            if (pre) pre.style.transform = `translateY(${factor * 0.8}px) rotateX(15deg)`;
            if (core) core.style.transform = `translateY(${factor * 1.6}px) rotateX(15deg)`;
        }
    });
}

/* ==========================================
   5. MOBILE APP DASHBOARD INTERACTIVES
   ========================================== */
function initMobileAppDashboard() {
    const powerBtn = document.getElementById('phone-power-btn');
    const fanAuto = document.getElementById('phone-fan-auto');
    const fanSpeed = document.getElementById('phone-fan-speed');
    const fanSleep = document.getElementById('phone-fan-sleep');
    
    const phoneScreen = document.getElementById('phone-screen-interface');
    const telemetryAqiVal = document.getElementById('telemetry-aqi-value');
    const telemetryAqiText = document.getElementById('telemetry-aqi-text');
    const telemetryPm25 = document.getElementById('telemetry-pm25');
    const telemetryTemp = document.getElementById('telemetry-temp');
    const telemetryHum = document.getElementById('telemetry-hum');
    const telemetryFilter = document.getElementById('telemetry-filter');

    if (!powerBtn || !telemetryAqiVal) return;

    let appState = {
        power: true,
        mode: 'auto', // auto, manual, sleep
        aqi: 12,
        pm25: 4.8,
        temp: 22.4,
        hum: 45,
        filter: 98.4
    };

    // Telemetry noise simulation
    setInterval(() => {
        if (!appState.power) return;

        // Add minor fluctuation
        const drift = (Math.random() - 0.5) * 0.4;
        
        if (appState.mode === 'auto') {
            appState.aqi = Math.max(4, Math.min(30, appState.aqi + (Math.random() - 0.5) * 2));
            appState.pm25 = Math.max(1.2, Math.min(12.5, appState.pm25 + drift));
        } else if (appState.mode === 'sleep') {
            appState.aqi = Math.max(3, Math.min(15, appState.aqi + (Math.random() - 0.5) * 0.5));
            appState.pm25 = Math.max(0.8, Math.min(5.0, appState.pm25 + drift * 0.3));
        } else { // manual/high
            appState.aqi = Math.max(2, Math.min(10, appState.aqi + (Math.random() - 0.5) * 0.8 - 0.2));
            appState.pm25 = Math.max(0.5, Math.min(3.5, appState.pm25 + drift * 0.5 - 0.1));
        }

        appState.filter = Math.max(0, appState.filter - 0.0001);

        // Update displays
        telemetryAqiVal.textContent = Math.round(appState.aqi);
        telemetryPm25.textContent = appState.pm25.toFixed(1);
        telemetryFilter.textContent = appState.filter.toFixed(2) + '%';

        // Update color indicator circle based on AQI values
        const dial = document.querySelector('.phone-aqi-dial');
        if (dial) {
            if (appState.aqi < 12) {
                dial.style.borderColor = '#00ffc4'; // Pristine Cyan-green
                telemetryAqiText.textContent = 'PRISTINE';
                telemetryAqiText.style.color = '#00ffc4';
            } else if (appState.aqi < 35) {
                dial.style.borderColor = '#00D1FF'; // Pulse Blue
                telemetryAqiText.textContent = 'GOOD';
                telemetryAqiText.style.color = '#00D1FF';
            } else {
                dial.style.borderColor = '#D48D3B'; // Gold Warning
                telemetryAqiText.textContent = 'MODERATE';
                telemetryAqiText.style.color = '#D48D3B';
            }
        }
    }, 2500);

    // Event listeners
    powerBtn.addEventListener('click', () => {
        appState.power = !appState.power;
        powerBtn.classList.toggle('off', !appState.power);
        phoneScreen.classList.toggle('screen-off', !appState.power);

        if (!appState.power) {
            telemetryAqiVal.textContent = '--';
            telemetryAqiText.textContent = 'SYSTEM STANDBY';
            telemetryAqiText.style.color = 'var(--text-secondary)';
            telemetryPm25.textContent = '--';
        } else {
            telemetryAqiVal.textContent = Math.round(appState.aqi);
            telemetryPm25.textContent = appState.pm25.toFixed(1);
            telemetryAqiText.textContent = 'ACTIVE';
            telemetryAqiText.style.color = '#00D1FF';
        }
    });

    const setMode = (mode, activeBtn) => {
        if (!appState.power) return;
        
        appState.mode = mode;
        [fanAuto, fanSpeed, fanSleep].forEach(btn => btn.classList.remove('active'));
        activeBtn.classList.add('active');

        // Immediate visual response
        if (mode === 'sleep') {
            appState.temp = 21.0;
            telemetryTemp.textContent = appState.temp.toFixed(1);
            appState.hum = 50;
            telemetryHum.textContent = appState.hum;
        } else if (mode === 'manual') {
            appState.temp = 23.5;
            telemetryTemp.textContent = appState.temp.toFixed(1);
        } else {
            appState.temp = 22.4;
            telemetryTemp.textContent = appState.temp.toFixed(1);
        }
    };

    fanAuto.addEventListener('click', () => setMode('auto', fanAuto));
    fanSpeed.addEventListener('click', () => setMode('manual', fanSpeed));
    fanSleep.addEventListener('click', () => setMode('sleep', fanSleep));
}

/* ==========================================
   6. INTERACTIVE REMOVES (SHWASAM ELIMINATES)
   ========================================== */
function initInteractiveRemoves() {
    const cards = document.querySelectorAll('.removal-card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            // GSAP pulse effect on icon hover
            const icon = card.querySelector('.removal-icon');
            if (icon && typeof gsap !== 'undefined') {
                gsap.to(icon, {
                    scale: 1.25,
                    duration: 0.3,
                    ease: "power2.out",
                    yoyo: true,
                    repeat: 1
                });
            }
        });
    });
}
