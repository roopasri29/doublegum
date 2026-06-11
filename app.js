/**
 * EcoPulse — Complete Application Logic
 * Features: Onboarding wizard, Living Avatar, Realistic leaf engine,
 * Habit logging, Actions engine, Community map, Theme toggle,
 * Simulated auth & profile settings, Background particles.
 */

'use strict';

/* ====================================================
   STATE
   ==================================================== */
const APP = {
    onboardStep: 0,   // 0=welcome, 1-7=questions, 8=done
    answers: {},
    carbonScore: 12.8,
    earthsNeeded: 3.2,
    health: 80,       // ecosystem vitality 0-100
    loggedToday: [],
    stackedHabits: [],
    streak: 3,
    weeklyKg: 24.5,
    bathtubs: 85,
    trees: 4,
    theme: 'dark',    // 'dark' | 'light'
    user: { auth: false, name: '', zip: '', household: '2', focus: 'all' }
};

/* ====================================================
   LEAF ANCHOR COORDINATES  (36 points on branches)
   ==================================================== */
const LEAF_ANCHORS = [
    // Left cluster
    { x:128,y:192,a:-62,s:.8 }, { x:118,y:178,a:-45,s:.9 },
    { x:134,y:173,a:-75,s:1  }, { x:144,y:202,a:-30,s:.7 },
    { x:150,y:183,a:-50,s:1.1}, { x:156,y:168,a:-80,s:.9 },
    { x:160,y:158,a:-65,s:1  }, { x:166,y:178,a:-40,s:.8 },
    { x:172,y:193,a:-35,s:.7 }, { x:176,y:174,a:-55,s:1  },
    { x:151,y:198,a:-44,s:.9 }, { x:140,y:180,a:-60,s:.8 },
    // Right cluster
    { x:272,y:178,a:45 ,s:1  }, { x:262,y:188,a:30 ,s:.8 },
    { x:256,y:163,a:60 ,s:1.1}, { x:246,y:193,a:35 ,s:.7 },
    { x:241,y:173,a:50 ,s:.9 }, { x:236,y:158,a:75 ,s:1  },
    { x:231,y:148,a:80 ,s:.8 }, { x:226,y:168,a:55 ,s:.9 },
    { x:221,y:183,a:40 ,s:.8 }, { x:239,y:188,a:45 ,s:1  },
    { x:263,y:170,a:65 ,s:.9 }, { x:251,y:158,a:50 ,s:.7 },
    // Top cluster
    { x:200,y:113,a:-10,s:1.1}, { x:211,y:123,a:15 ,s:.8 },
    { x:206,y:98 ,a:5  ,s:1  }, { x:196,y:93 ,a:-15,s:.9 },
    { x:191,y:118,a:-25,s:.7 }, { x:181,y:108,a:-30,s:1  },
    { x:176,y:98 ,a:-45,s:.8 }, { x:171,y:123,a:-35,s:.9 },
    { x:186,y:128,a:-20,s:1.1}, { x:216,y:108,a:20 ,s:.8 },
    { x:221,y:123,a:30 ,s:.9 }, { x:191,y:136,a:-5 ,s:1  }
];

/* ====================================================
   ONBOARDING DATA
   ==================================================== */
const QUESTIONS = [
    {
        id:'diet', title:'What does your daily diet look like?',
        opts:[
            { v:2.8, label:'Meat Lover (Daily)',     desc:'Frequent beef, pork, or poultry.' },
            { v:1.8, label:'Balanced Omnivore',       desc:'Moderate meat, plenty of veg.' },
            { v:1.1, label:'Vegetarian',              desc:'No meat; dairy & eggs included.' },
            { v:0.5, label:'Plant-Based / Vegan',     desc:'Strictly plant-derived meals.' }
        ]
    },
    {
        id:'commute', title:'How do you primarily get around?',
        opts:[
            { v:3.6, label:'SUV / Large Car',         desc:'Gasoline or diesel vehicle.' },
            { v:2.2, label:'Sedan / Hatchback',        desc:'Standard petrol commuter.' },
            { v:0.8, label:'Electric / Hybrid',        desc:'Low-emission vehicle.' },
            { v:0.4, label:'Public Transit',           desc:'Bus, rail, or metro.' },
            { v:0.0, label:'Cycle / Walk / Remote',    desc:'Zero-emission or at-home.' }
        ]
    },
    {
        id:'commute_dist', title:'How far do you travel weekly for work / errands?',
        opts:[
            { v:1.5, label:'Long (>150 miles)',   desc:'Heavy highway commuting.' },
            { v:1.0, label:'Average (50–150 mi)',  desc:'Suburban-to-city route.' },
            { v:0.5, label:'Short (<50 miles)',    desc:'Mostly local trips.' },
            { v:0.0, label:'None (remote/walk)',   desc:'Barely drive.' }
        ]
    },
    {
        id:'home', title:'What type of home do you live in?',
        opts:[
            { v:3.2, label:'Large Detached House', desc:'High energy load & space.' },
            { v:1.9, label:'Average Family Home',  desc:'Standard suburban dwelling.' },
            { v:1.0, label:'Apartment / Condo',    desc:'Shared structure, efficient.' },
            { v:0.4, label:'Tiny / Co-living',     desc:'Minimal footprint.' }
        ]
    },
    {
        id:'energy', title:'What powers your home utilities?',
        opts:[
            { v:2.6, label:'Coal / Natural Gas',   desc:'Traditional fossil-fuel boiler.' },
            { v:1.6, label:'Mixed Grid Electric',   desc:'Standard utility electricity.' },
            { v:0.3, label:'Renewables / Heat Pump',desc:'Solar, wind, or geothermal.' }
        ]
    },
    {
        id:'flights', title:'How often do you fly per year?',
        opts:[
            { v:4.5, label:'Frequent (6+ flights)', desc:'Heavy business travel.' },
            { v:2.0, label:'Occasional (2–5)',       desc:'Annual hols + short hops.' },
            { v:0.6, label:'Rarely (1 flight)',       desc:'Single round-trip.' },
            { v:0.0, label:'Never fly',               desc:'Train, car, or stay local.' }
        ]
    },
    {
        id:'shopping', title:'How would you describe your shopping habits?',
        opts:[
            { v:2.4, label:'Trend / Fast Fashion',  desc:'Regular online hauls, new tech.' },
            { v:1.2, label:'Mindful Buyer',          desc:'Quality over quantity.' },
            { v:0.4, label:'Circular Minimalist',    desc:'Second-hand & zero-waste.' }
        ]
    }
];

/* ====================================================
   QUICK-LOG WINS
   ==================================================== */
const WINS = [
    { id:'w1', label:'Plant-Based Meal',      icon:'🥗', kg:1.5, hp:2,   reward:'Saved enough water to fill 15 bathtubs!' },
    { id:'w2', label:'Walked / Cycled',        icon:'🚴', kg:3.2, hp:3.5, reward:'Your virtual forest inhaled fresh air.' },
    { id:'w3', label:'Unplugged Idle Devices', icon:'🔌', kg:0.5, hp:1,   reward:'A squirrel saved its acorn of energy!' },
    { id:'w4', label:'5-Minute Shower',        icon:'🚿', kg:1.2, hp:1.5, reward:'Conserved thermal energy beautifully.' },
    { id:'w5', label:'Turned Off AC/Heat',     icon:'🌡️', kg:2.8, hp:3,   reward:'Eased the strain on the local grid.' },
    { id:'w6', label:'Composted Food Scraps',  icon:'🍎', kg:0.8, hp:1.5, reward:'Diverted landfill methane emissions.' }
];

/* ====================================================
   HABITS (Action Engine)
   ==================================================== */
const HABITS = [
    { id:'h1', tier:'micro',  title:'Power Down Nightly',    desc:'Unplug all electronics before bed — eliminate standby drain.',       kg:'45 kg/yr',    hp:5,  reward:'Your avatar grows a soft moss layer.' },
    { id:'h2', tier:'medium', title:'Beef-Free Weeks',       desc:'Swap three weekly beef dinners with plant-based alternatives.',        kg:'480 kg/yr',   hp:12, reward:'Enough water saved to sustain a frog pond.' },
    { id:'h3', tier:'macro',  title:'Switch to Renewables',  desc:'Move your home energy contract to a certified green provider.',       kg:'1,800 kg/yr', hp:25, reward:'Your forest emerges from the danger zone!' },
    { id:'h4', tier:'medium', title:'Zero Fast Fashion',     desc:'Buy only second-hand or ethically certified clothing for 6 months.',  kg:'180 kg/yr',   hp:8,  reward:'Toxic dye runoff diverted from local rivers.' },
    { id:'h5', tier:'macro',  title:'Car-Free Commuting',    desc:'Use public transit or an e-bike for your regular weekday commute.',  kg:'2,200 kg/yr', hp:30, reward:'Birds return to nest in your canopy!' },
    { id:'h6', tier:'micro',  title:'No Single-Use Bags',    desc:'Keep reusable bags handy and refuse plastic bags entirely.',          kg:'12 kg/yr',    hp:4,  reward:'Microplastics kept out of the river.' }
];

/* ====================================================
   MAP HOTSPOTS
   ==================================================== */
const HOTSPOTS = [
    { x:100, y:110, r:24, name:'Northgate Eco-Pods',       users:384,  offset:2.1, cr:24, cd:1   },
    { x:270, y:75,  r:30, name:'Downtown Resonance Hub',   users:1420, offset:8.4, cr:30, cd:1.2 },
    { x:180, y:215, r:26, name:'Waterfront Pod #4',         users:780,  offset:5.6, cr:26, cd:.8  },
    { x:340, y:230, r:22, name:'Eastside Suburbs Alliance', users:940,  offset:4.8, cr:22, cd:1.1 }
];

/* ====================================================
   PODS DATA
   ==================================================== */
const PODS = [
    { name:'Greenpoint Commuters', status:'Active',         desc:'Swap car commutes for cycling or walking — 5 days straight.', goal:'500 kg CO₂',   pct:84, members:'👥 👥 👥 +12' },
    { name:'Plant-Based Warriors', status:'Starts Tomorrow', desc:'Cut all meat for 7 days across the pod.',                     goal:'1,200 kg CO₂', pct:0,  members:'👥 👥 +32' },
    { name:'Vanguard Zero Waste',  status:'Active',         desc:'Eliminate all non-compostable waste from office bins.',        goal:'300 kg CO₂',   pct:62, members:'👥 👥 👥 👥 +6' }
];

/* ====================================================
   DOM REFERENCES
   ==================================================== */
const $ = id => document.getElementById(id);
const $$ = sel => document.querySelectorAll(sel);

// Onboarding
const elWelcome    = $('card-welcome');
const elQuestions  = $('card-questions');
const elResults    = $('card-results');
const elProgressBar= $('progress-bar');
const elStepNum    = $('step-num');
const elQArea      = $('question-area');
const elBtnBack    = $('btn-back');
const elBtnNext    = $('btn-next');
const elResEarths  = $('res-earths');
const elResCo2     = $('res-co2');
const elHookTitle  = $('hook-title');
const elHookBody   = $('hook-body');
const elResultNote = $('results-note');
const elBtnEnter   = $('btn-enter-dashboard');

// Sections
const sections = {
    onboarding: $('section-onboarding'),
    dashboard:  $('section-dashboard'),
    actions:    $('section-actions'),
    community:  $('section-community')
};

// Dashboard
const elEcoStatus  = $('eco-status-badge');
const elLivingSVG  = $('living-svg');
const elFoliage    = $('foliage-group');
const elParticles  = $('avatar-particles');
const elFlowers    = $('flowers-group');
const elWildlife   = $('wildlife-group');
const elHazeClouds = $('haze-clouds');
const elSkyTop     = $('sky-top');
const elSkyBot     = $('sky-bot');
const elSkyOrb     = $('sky-orb');
const elSvgRiver   = $('svg-river');
const elSvgGrass   = $('svg-grass');
const elSvgTrunk   = $('tree-trunk');
const elSvgBranch  = $('tree-branches');
const elSoilCracks = $('soil-cracks');
const elStars      = $('stars-group');
const elVbFill     = $('vb-fill');
const elVbPctTxt   = $('vb-pct-text');
const elHudCo2     = $('hud-co2');
const elHudVit     = $('hud-vitality');
const elHdrVit     = $('hdr-vitality');
const elVDot       = document.querySelector('.vitality-dot');

// Quick Log
const elQLGrid     = $('quick-log-grid');
const elWinsList   = $('wins-list');
const elWinsKg     = $('wins-kg');

// Stats
const elStatTrees   = $('stat-trees');
const elStatStreak  = $('stat-streak');
const elStatBaths   = $('stat-bathtubs');
const elStatWeekly  = $('stat-weekly');

// Actions
const elActionsGrid = $('actions-grid');

// Community
const elMapCanvas   = $('map-canvas');

// Header
const elHdrVBadge  = $('hdr-vitality');
const elProfileDot = $('profile-dot');

// Toasts
const elToasts = $('toast-container');

// Modal
const elModalBackdrop= $('modal-backdrop');
const elAuthStatus   = $('auth-status-val');
const elAuthForm     = $('auth-form');
const elAuthUser     = $('auth-user');
const elAuthPass     = $('auth-pass');
const elAuthSubmit   = $('auth-submit');
const elAuthLogout   = $('auth-logout');
const elPrefZip      = $('pref-zip');
const elPrefHouse    = $('pref-household');
const elPrefFocus    = $('pref-focus');
const elSavePrefs    = $('save-prefs');

/* ====================================================
   STORAGE
   ==================================================== */
function saveState() {
    try { localStorage.setItem('ep_state', JSON.stringify(APP)); } catch(e) {}
}

function loadState() {
    try {
        const s = localStorage.getItem('ep_state');
        if (s) Object.assign(APP, JSON.parse(s));
    } catch(e) {}
}

/* ====================================================
   TOAST NOTIFICATIONS
   ==================================================== */
function toast(title, body, green = true) {
    const el = document.createElement('div');
    el.className = `toast${green ? ' t-green' : ''}`;
    el.innerHTML = `
        <div class="toast-head">
            <strong class="toast-title">${title}</strong>
            <button class="toast-close">&times;</button>
        </div>
        <div class="toast-body">${body}</div>`;
    elToasts.appendChild(el);
    el.querySelector('.toast-close').addEventListener('click', () => dismissToast(el));
    setTimeout(() => dismissToast(el), 4800);
}

function dismissToast(el) {
    if (!el.parentNode) return;
    el.style.opacity = '0';
    el.style.transform = 'translateX(90px)';
    setTimeout(() => el.remove(), 280);
}

/* ====================================================
   SECTION ROUTING
   ==================================================== */
function showSection(name) {
    Object.values(sections).forEach(s => {
        if (s) { s.style.display = 'none'; s.classList.remove('active-section'); }
    });
    if (sections[name]) {
        sections[name].style.display = '';
        sections[name].classList.add('active-section');
    }
    // Sync nav active state
    $$('.nav-btn').forEach(b => b.classList.remove('active'));
    const nb = document.querySelector(`.nav-btn[data-section="${name}"]`);
    if (nb) nb.classList.add('active');

    APP.currentSection = name;

    if (name === 'community') initMap();
}

/* ====================================================
   NAVIGATION LISTENERS
   ==================================================== */
document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        if (APP.onboardStep >= 8) showSection(btn.dataset.section);
    });
});

$('logo-btn').addEventListener('click', () => {
    if (APP.onboardStep >= 8) showSection('dashboard');
});

$('reset-btn').addEventListener('click', () => {
    // Show inline confirmation toast with undo
    const toastEl = document.createElement('div');
    toastEl.className = 'toast';
    toastEl.style.borderLeftColor = 'var(--c-degrad)';
    toastEl.innerHTML = `
        <div class="toast-head">
            <strong class="toast-title">⚠️ Reset Everything?</strong>
        </div>
        <div class="toast-body" style="margin-bottom:.7rem">This will clear all your eco-data and restart onboarding.</div>
        <div style="display:flex;gap:.5rem;justify-content:flex-end">
            <button id="reset-cancel-btn" class="btn-secondary btn-sm">Cancel</button>
            <button id="reset-confirm-btn" class="btn-primary btn-sm" style="background:linear-gradient(135deg,#ff5e62,#ff9966)">Yes, Reset</button>
        </div>`;
    elToasts.appendChild(toastEl);

    document.getElementById('reset-cancel-btn').addEventListener('click', () => toastEl.remove());

    document.getElementById('reset-confirm-btn').addEventListener('click', () => {
        toastEl.remove();
        doFullReset();
    });

    // Auto-dismiss after 8s
    setTimeout(() => { if (toastEl.parentNode) toastEl.remove(); }, 8000);
});

function doFullReset() {
    // 1. Clear storage
    try { localStorage.clear(); } catch(e) {}

    // 2. Reset state
    APP.onboardStep = 0;
    APP.answers     = {};
    APP.carbonScore = 12.8;
    APP.earthsNeeded= 3.2;
    APP.health      = 80;
    APP.loggedToday = [];
    APP.stackedHabits = [];
    APP.streak      = 0;
    APP.weeklyKg    = 0;
    APP.bathtubs    = 0;
    APP.trees       = 0;
    APP.user        = { auth:false, name:'', zip:'', household:'2', focus:'all' };

    // 3. Clear all dynamic DOM elements
    if (elFoliage)    elFoliage.innerHTML    = '';
    if (elParticles)  elParticles.innerHTML  = '';
    if (elQLGrid)     elQLGrid.innerHTML     = '';
    if (elWinsList)   elWinsList.innerHTML   = '<li class="empty-notice">No wins logged yet. Tap a habit above!</li>';
    if (elWinsKg)     elWinsKg.textContent   = '0.0';
    if (elActionsGrid) elActionsGrid.innerHTML = '';

    // 4. Update profile dot to guest
    updateProfileUI();

    // 5. Switch to onboarding welcome
    showSection('onboarding');
    renderWelcome();

    // 6. Update stats display
    updateStats();

    // 7. Confirm toast
    toast('✅ Data Reset', 'All eco-data cleared. Start your new EcoPulse journey!', false);
}

// Global reset trigger — called by inline onclick on the reset button
window.triggerReset = function() {
    // Remove any existing reset toast first
    const existing = document.getElementById('reset-cancel-btn');
    if (existing) { existing.closest('.toast').remove(); }

    const toastEl = document.createElement('div');
    toastEl.className = 'toast';
    toastEl.style.cssText = 'border-left-color:#ffa801;pointer-events:auto;';
    toastEl.innerHTML = `
        <div class="toast-head">
            <strong class="toast-title">⚠️ Reset Everything?</strong>
        </div>
        <div class="toast-body" style="margin-bottom:.7rem">This will clear all your eco-data and restart onboarding.</div>
        <div style="display:flex;gap:.5rem;justify-content:flex-end">
            <button onclick="this.closest('.toast').remove()" class="btn-secondary btn-sm">Cancel</button>
            <button onclick="this.closest('.toast').remove();window.doFullReset()" class="btn-primary btn-sm" style="background:linear-gradient(135deg,#ff5e62,#ff9966)">Yes, Reset</button>
        </div>`;
    document.getElementById('toast-container').appendChild(toastEl);
    setTimeout(() => { if (toastEl.parentNode) toastEl.remove(); }, 8000);
};

// Expose doFullReset globally so onclick can call it
window.doFullReset = doFullReset;

/* ====================================================
   THEME TOGGLE
   ==================================================== */
const elThemeBtn  = $('theme-toggle');
const iconSun     = elThemeBtn.querySelector('.icon-sun');
const iconMoon    = elThemeBtn.querySelector('.icon-moon');

function applyTheme(theme) {
    APP.theme = theme;
    if (theme === 'light') {
        document.body.classList.add('light-theme');
        iconSun.style.display = 'none';
        iconMoon.style.display = '';
    } else {
        document.body.classList.remove('light-theme');
        iconSun.style.display = '';
        iconMoon.style.display = 'none';
    }
}

elThemeBtn.addEventListener('click', () => {
    applyTheme(APP.theme === 'dark' ? 'light' : 'dark');
    saveState();
    toast(
        APP.theme === 'light' ? '☀️ Light Mode' : '🌑 Dark Mode',
        APP.theme === 'light' ? 'Switched to clean daytime view.' : 'Switched to immersive night theme.',
        true
    );
});

/* ====================================================
   BACKGROUND PARTICLES
   ==================================================== */
function spawnParticles() {
    const c = $('bg-particles-container');
    if (!c) return;
    c.innerHTML = '';
    for (let i = 0; i < 24; i++) {
        const p = document.createElement('div');
        p.className = 'bg-particle';
        const sz = Math.random() * 22 + 9;
        p.style.cssText = `
            width:${sz}px; height:${sz}px;
            left:${Math.random() * 100}%;
            --delay:${(Math.random() * 14).toFixed(1)}s;
            --dur:${(Math.random() * 14 + 12).toFixed(1)}s;
        `;
        if (Math.random() > .5) {
            p.style.background = 'linear-gradient(135deg,rgba(0,242,254,.1),rgba(79,172,254,.1))';
        }
        c.appendChild(p);
    }
}

/* ====================================================
   ONBOARDING ENGINE
   ==================================================== */
function renderWelcome() {
    elWelcome.style.display   = '';
    elQuestions.style.display = 'none';
    elResults.style.display   = 'none';
}

$('btn-start-onboard').addEventListener('click', () => {
    APP.onboardStep = 1;
    renderQuestion();
});

elBtnBack.addEventListener('click', () => {
    if (APP.onboardStep > 1) { APP.onboardStep--; renderQuestion(); }
});

elBtnNext.addEventListener('click', () => {
    const q = QUESTIONS[APP.onboardStep - 1];
    if (APP.answers[q.id] === undefined) {
        toast('Selection Required', 'Please choose an option to continue.', false);
        return;
    }
    if (APP.onboardStep < 7) {
        APP.onboardStep++;
        renderQuestion();
    } else {
        computeResults();
    }
});

function renderQuestion() {
    elWelcome.style.display   = 'none';
    elQuestions.style.display = '';
    elResults.style.display   = 'none';

    const q = QUESTIONS[APP.onboardStep - 1];
    const pct = Math.round((APP.onboardStep / 7) * 100);
    elProgressBar.style.width = pct + '%';
    elStepNum.textContent = APP.onboardStep;
    elBtnBack.disabled = APP.onboardStep === 1;

    const selected = APP.answers[q.id];
    elQArea.innerHTML = `
        <p class="q-title">${q.title}</p>
        <div class="options-grid">
            ${q.opts.map(o => `
                <div class="option-card${o.v === selected ? ' selected' : ''}"
                     data-val="${o.v}" onclick="pickOption('${q.id}', ${o.v})">
                    <span class="opt-label">${o.label}</span>
                    <span class="opt-desc">${o.desc}</span>
                </div>`).join('')}
        </div>`;
}

window.pickOption = (qid, val) => {
    APP.answers[qid] = val;
    $$('.option-card').forEach(c => c.classList.toggle('selected', +c.dataset.val === val));
};

function computeResults() {
    const a = APP.answers;
    const totalCO2 = parseFloat((
        (a.diet || 1.8) +
        (a.commute || 2.2) * (a.commute_dist || 1.0) +
        (a.home || 1.9) +
        (a.energy || 1.6) +
        (a.flights || 2.0) +
        (a.shopping || 1.2)
    ).toFixed(1));

    const earths = parseFloat(Math.max(1.0, totalCO2 / 4.4).toFixed(1));
    APP.carbonScore = totalCO2;
    APP.earthsNeeded = earths;

    let health, hookColor, hookTitle, hookBody;
    if (totalCO2 < 5) {
        health = 96; hookColor = '#2ed573';
        hookTitle = '🌿 Vibrant Ecosystem';
        hookBody = `At ${totalCO2} t CO₂/yr you require just ${earths} Earths. Your avatar blazes with emerald leaves, singing birds, and crystal rivers.`;
    } else if (totalCO2 < 10) {
        health = 76; hookColor = '#00d2d3';
        hookTitle = '⚠️ Vulnerable Canopy';
        hookBody = `At ${totalCO2} t CO₂/yr you need ${earths} Earths. Coral bleaching could affect local reefs by 2040. Log wins to restore the canopy.`;
    } else if (totalCO2 < 16) {
        health = 48; hookColor = '#ffa801';
        hookTitle = '🔥 Degraded Habitats';
        hookBody = `At ${totalCO2} t CO₂/yr your lifestyle demands ${earths} Earths. Ice sheets recede, rivers run muddy, and leaves turn amber.`;
    } else {
        health = 18; hookColor = '#ff5e62';
        hookTitle = '💀 Critical Danger Zone';
        hookBody = `At ${totalCO2} t CO₂/yr you require ${earths} Earths. The avatar shows cracked dry soil, toxic skies, and bare skeletal branches.`;
    }

    APP.health = health;
    APP.onboardStep = 8;
    saveState();

    elResEarths.textContent = earths;
    elResCo2.textContent    = totalCO2;
    elHookTitle.style.color = hookColor;
    elHookTitle.textContent = hookTitle;
    elHookBody.textContent  = hookBody;

    const noteSev = health < 50 ? 'critically damaged' : health < 80 ? 'vulnerable' : 'healthy';
    elResultNote.textContent = `Your ecosystem is currently ${noteSev}. Log eco-wins on the dashboard to restore it!`;

    elWelcome.style.display   = 'none';
    elQuestions.style.display = 'none';
    elResults.style.display   = '';

    syncAvatar(health);
}

elBtnEnter.addEventListener('click', () => {
    showSection('dashboard');
    renderQuickLog();
    renderWinsList();
    renderActions();
    renderPods();
    updateStats();
    toast('Welcome to EcoPulse 🌿', 'Your living avatar is initialised. Start logging wins!', true);
});

/* ====================================================
   LEAF ENGINE  (realistic sprouting & falling)
   ==================================================== */
function targetLeafCount(health) {
    return Math.floor((Math.max(0, Math.min(100, health)) / 100) * LEAF_ANCHORS.length);
}

function leafColorFor(health) {
    if (health >= 80) return '#2ed573';  // vibrant emerald
    if (health >= 60) return '#26de81';  // bright green
    if (health >= 40) return '#00d2d3';  // cyan-green (stressed)
    if (health >= 20) return '#ffa801';  // amber (withered)
    return '#7f8c8d';                    // grey (dead)
}

function syncLeaves(health) {
    if (!elFoliage) return;
    const target = targetLeafCount(health);
    const color  = leafColorFor(health);

    // All current non-falling leaf groups
    const existing = [...elFoliage.querySelectorAll('g.la')];
    const active   = existing.filter(g => !g.classList.contains('falling'));
    const current  = active.length;

    if (current < target) {
        // ── SPROUT new leaves ──
        const usedIdx = new Set(active.map(g => +g.dataset.i));
        const vacant  = LEAF_ANCHORS
            .map((_,i) => i)
            .filter(i => !usedIdx.has(i))
            .sort(() => Math.random() - .5);

        const toAdd = Math.min(target - current, vacant.length);
        for (let n = 0; n < toAdd; n++) {
            const idx = vacant[n];
            const pt  = LEAF_ANCHORS[idx];
            spawnLeaf(idx, pt, color);
        }
    } else if (current > target) {
        // ── DROP excess leaves ──
        const toDrop = current - target;
        const shuffled = [...active].sort(() => Math.random() - .5);
        for (let n = 0; n < Math.min(toDrop, shuffled.length); n++) {
            dropLeaf(shuffled[n]);
        }
    }

    // Recolour persistent leaves
    elFoliage.querySelectorAll('g.la:not(.falling) path').forEach(p => {
        p.setAttribute('fill', color);
        p.style.opacity = health < 20 ? '.3' : health < 40 ? '.6' : health < 70 ? '.82' : '.92';
    });
}

function spawnLeaf(idx, pt, color) {
    const NS  = 'http://www.w3.org/2000/svg';
    const g   = document.createElementNS(NS, 'g');
    g.classList.add('la');
    g.dataset.i = idx;
    g.setAttribute('transform', `translate(${pt.x},${pt.y}) rotate(${pt.a})`);

    const path = document.createElementNS(NS, 'path');
    // Realistic leaf shape: elongated ellipse-like bezier
    path.setAttribute('d', 'M 0 0 C 7 -11, 19 -11, 26 0 C 19 11, 7 11, 0 0 Z');
    path.setAttribute('transform', `scale(${pt.s})`);
    path.setAttribute('fill', color);
    path.classList.add('dynamic-leaf', 'leaf-sprout');
    // Remove animation class after it completes so it doesn't replay on scroll
    path.addEventListener('animationend', () => path.classList.remove('leaf-sprout'), { once: true });

    g.appendChild(path);
    elFoliage.appendChild(g);
}

function dropLeaf(g) {
    g.classList.add('falling');
    const path = g.querySelector('path');
    if (path) {
        path.setAttribute('fill', '#d35400');  // dry orange as it falls
        path.classList.remove('leaf-sprout');
        path.classList.add('leaf-fall');
    }
    setTimeout(() => { if (g.parentNode) g.remove(); }, 2900);
}

/* ====================================================
   SVG AVATAR VISUALS
   ==================================================== */
const SVG_STATES = {
    thriving: {
        skyTop:'#002030', skyBot:'#001018', orbFill:'#00f2fe', orbOp:.7,
        river:'#0984e3', grass:'#10ac84', crackOp:0, trunkStroke:'#6d4c41',
        hazOp:.05, starsOp:.9, flowersOp:'1', wildOp:.9, particleType:'green'
    },
    vulnerable: {
        skyTop:'#11112a', skyBot:'#070713', orbFill:'#ffbe76', orbOp:.55,
        river:'#2980b9', grass:'#2ecc71', crackOp:0, trunkStroke:'#8d6e63',
        hazOp:.1, starsOp:.6, flowersOp:'0', wildOp:.4, particleType:'none'
    },
    degraded: {
        skyTop:'#2a2110', skyBot:'#0e0e0b', orbFill:'#f39c12', orbOp:.38,
        river:'#c0392b', grass:'#c5c5c5', crackOp:.45, trunkStroke:'#4e342e',
        hazOp:.4, starsOp:.15, flowersOp:'0', wildOp:0, particleType:'amber'
    },
    critical: {
        skyTop:'#2a0f0f', skyBot:'#0c0303', orbFill:'#e74c3c', orbOp:.22,
        river:'#5a5a5a', grass:'#474747', crackOp:1, trunkStroke:'#3e2723',
        hazOp:.75, starsOp:0, flowersOp:'0', wildOp:0, particleType:'red'
    }
};

function stateName(h) {
    if (h >= 80) return 'thriving';
    if (h >= 50) return 'vulnerable';
    if (h >= 25) return 'degraded';
    return 'critical';
}

const BADGE_CLASSES = {
    thriving:'s-thriving', vulnerable:'s-vuln', degraded:'s-degrad', critical:''
};

function syncAvatar(health) {
    const h  = Math.max(0, Math.min(100, health));
    const sn = stateName(h);
    const sv = SVG_STATES[sn];

    // ── HUD & health bar ──
    if (elVbFill) {
        elVbFill.style.width = h + '%';
        elVbFill.style.background =
            h < 30 ? 'linear-gradient(135deg,#ff5e62,#ff9966)' :
            h < 75 ? 'linear-gradient(135deg,#ffa801,#ffd32a)' :
                     'linear-gradient(135deg,#10ac84,#2ed573)';
    }
    if (elVbPctTxt)   elVbPctTxt.textContent  = h + '%';
    if (elHudVit)     elHudVit.textContent     = h + '%';
    if (elHudCo2)     elHudCo2.textContent     = APP.carbonScore + 't';
    if (elHdrVBadge)  elHdrVBadge.textContent  = Math.round(h);

    // Colour HUD CO2 value
    if (elHudCo2) {
        elHudCo2.style.color = APP.carbonScore > 12 ? 'var(--c-crit)' : APP.carbonScore > 6 ? 'var(--c-degrad)' : 'var(--c-healthy)';
    }

    // Header vitality dot
    if (elVDot) {
        const dotCol = h < 30 ? 'var(--c-crit)' : h < 75 ? 'var(--c-degrad)' : 'var(--c-healthy)';
        elVDot.style.background  = dotCol;
        elVDot.style.boxShadow   = `0 0 8px ${dotCol}`;
    }

    // ── Status badge ──
    if (elEcoStatus) {
        const labels = { thriving:'Thriving', vulnerable:'Vulnerable', degraded:'Degraded', critical:'Danger Zone' };
        elEcoStatus.textContent = labels[sn];
        elEcoStatus.className   = 'status-badge ' + (BADGE_CLASSES[sn] || '');
    }

    // ── SVG sky ──
    if (elSkyTop) elSkyTop.setAttribute('stop-color', sv.skyTop);
    if (elSkyBot) elSkyBot.setAttribute('stop-color', sv.skyBot);
    if (elSkyOrb) { elSkyOrb.setAttribute('fill', sv.orbFill); elSkyOrb.setAttribute('opacity', sv.orbOp); }

    // ── Ground ──
    if (elSvgRiver) elSvgRiver.setAttribute('fill', sv.river);
    if (elSvgGrass) elSvgGrass.setAttribute('fill', sv.grass);
    if (elSoilCracks) elSoilCracks.setAttribute('opacity', sv.crackOp);

    // ── Tree bark ──
    if (elSvgTrunk)  elSvgTrunk.setAttribute('stroke', sv.trunkStroke);
    if (elSvgBranch) elSvgBranch.setAttribute('stroke', sv.trunkStroke);

    // ── Atmosphere ──
    if (elHazeClouds) elHazeClouds.setAttribute('opacity', sv.hazOp);
    if (elStars)       elStars.setAttribute('opacity', sv.starsOp);

    // ── Flora & fauna ──
    if (elFlowers) elFlowers.setAttribute('opacity', sv.flowersOp);
    if (elWildlife) elWildlife.setAttribute('opacity', sv.wildOp);

    // ── Bloom flowers when thriving ──
    if (elFlowers) {
        elFlowers.querySelectorAll('circle').forEach(c => {
            if (sn === 'thriving') {
                c.style.transform = 'scale(1)';
            } else {
                c.style.transform = 'scale(0)';
            }
        });
    }

    // ── Floating particles ──
    spawnAvatarParticles(sv.particleType);

    // ── Leaf sync (gradual grow / fall) ──
    syncLeaves(h);
}

function spawnAvatarParticles(type) {
    if (!elParticles) return;
    elParticles.innerHTML = '';
    if (type === 'none') return;
    const NS = 'http://www.w3.org/2000/svg';
    const count = type === 'green' ? 14 : 9;
    const color = type === 'green' ? '#10ac84' : type === 'amber' ? '#f39c12' : '#ff7675';
    for (let i = 0; i < count; i++) {
        const cx = Math.random() * 320 + 40;
        const cy = Math.random() * 190 + 70;
        const r  = Math.random() * 3 + 1.5;
        const c  = document.createElementNS(NS, 'circle');
        c.setAttribute('cx', cx); c.setAttribute('cy', cy); c.setAttribute('r', r);
        c.setAttribute('fill', color);
        c.setAttribute('opacity', Math.random() * .5 + .15);

        const aY = document.createElementNS(NS, 'animate');
        aY.setAttribute('attributeName','cy'); aY.setAttribute('from', cy);
        aY.setAttribute('to', cy - (Math.random()*45+20));
        aY.setAttribute('dur', `${(Math.random()*4+4).toFixed(1)}s`);
        aY.setAttribute('repeatCount','indefinite');

        const aO = document.createElementNS(NS, 'animate');
        aO.setAttribute('attributeName','opacity'); aO.setAttribute('values','0;.55;0');
        aO.setAttribute('dur', `${(Math.random()*4+4).toFixed(1)}s`);
        aO.setAttribute('repeatCount','indefinite');

        c.appendChild(aY); c.appendChild(aO);
        elParticles.appendChild(c);
    }
}

/* ====================================================
   QUICK-LOG WINS
   ==================================================== */
function renderQuickLog() {
    elQLGrid.innerHTML = '';
    WINS.forEach(w => {
        const btn = document.createElement('button');
        btn.className = 'ql-btn glass-sm';
        btn.innerHTML = `
            <span class="ql-icon">${w.icon}</span>
            <span>
                <span class="ql-label">${w.label}</span>
                <span class="ql-save">−${w.kg} kg CO₂</span>
            </span>`;
        btn.addEventListener('click', () => logWin(w));
        elQLGrid.appendChild(btn);
    });
}

function logWin(w) {
    const ts = new Date().toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'});
    APP.loggedToday.push({ label: w.label, kg: w.kg, ts });
    APP.health = Math.min(100, APP.health + w.hp);
    APP.weeklyKg = parseFloat((APP.weeklyKg + w.kg).toFixed(1));
    if (w.id === 'w1') APP.bathtubs += 15;
    if (APP.health >= 90) APP.trees = Math.min(12, APP.trees + 1);

    saveState();
    syncAvatar(APP.health);
    renderWinsList();
    updateStats();
    floatEmoji(w.icon);
    toast(`${w.label} Logged! ${w.icon}`, w.reward, true);
}

function renderWinsList() {
    if (APP.loggedToday.length === 0) {
        elWinsList.innerHTML = '<li class="empty-notice">No wins logged yet. Tap a habit above!</li>';
        elWinsKg.textContent = '0.0';
        return;
    }
    let total = 0;
    elWinsList.innerHTML = APP.loggedToday.map(item => {
        total += item.kg;
        return `<li><span><strong>${item.label}</strong> <span style="font-size:.68rem;color:var(--text-3)">${item.ts}</span></span><span class="text-cyan">−${item.kg} kg</span></li>`;
    }).join('');
    elWinsKg.textContent = total.toFixed(1);
}

/* ====================================================
   STATS
   ==================================================== */
function updateStats() {
    if (elStatTrees)  elStatTrees.textContent  = APP.trees;
    if (elStatStreak) elStatStreak.textContent  = APP.streak + ' days';
    if (elStatBaths)  elStatBaths.textContent   = APP.bathtubs;
    if (elStatWeekly) elStatWeekly.textContent  = APP.weeklyKg.toFixed(1) + ' kg';
}

/* ====================================================
   ACTIONS ENGINE
   ==================================================== */
function renderActions(tier = 'all') {
    elActionsGrid.innerHTML = '';
    HABITS
        .filter(h => tier === 'all' || h.tier === tier)
        .forEach(h => {
            const done = APP.stackedHabits.includes(h.id);
            const card = document.createElement('div');
            card.className = `action-card glass-panel${done ? ' done' : ''}`;
            card.innerHTML = `
                <span class="tier-badge tb-${h.tier}">${h.tier}</span>
                <h3 class="action-title">${h.title}</h3>
                <p class="action-desc">${h.desc}</p>
                <div class="reward-box"><strong>Reward:</strong> ${h.reward}</div>
                <div class="action-footer">
                    <span class="impact-pill">−${h.kg} CO₂</span>
                    ${done
                        ? '<button class="btn-secondary btn-sm" disabled>Stacked ✓</button>'
                        : `<button class="btn-primary btn-sm" onclick="stackHabit('${h.id}')">Stack (+${h.hp}%)</button>`
                    }
                </div>`;
            elActionsGrid.appendChild(card);
        });
}

window.stackHabit = id => {
    const h = HABITS.find(x => x.id === id);
    if (!h || APP.stackedHabits.includes(id)) return;
    APP.stackedHabits.push(id);
    APP.health = Math.min(100, APP.health + h.hp);
    APP.streak++;
    APP.trees = Math.min(12, APP.trees + 2);
    saveState();
    syncAvatar(APP.health);
    updateStats();
    floatEmoji('🌳');
    toast('Habit Stacked! 🌿', h.reward, true);
    renderActions($$('.tier-tab.active')[0]?.dataset.tier || 'all');
};

// Tier tabs
$('tier-tabs').addEventListener('click', e => {
    const btn = e.target.closest('.tier-tab');
    if (!btn) return;
    $$('.tier-tab').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderActions(btn.dataset.tier);
});

/* ====================================================
   PODS (Community)
   ==================================================== */
function renderPods() {
    const list = $('pods-list');
    if (!list) return;
    list.innerHTML = PODS.map(p => `
        <div class="pod-card glass-sm">
            <div class="pod-head">
                <h3 class="pod-name">${p.name}</h3>
                <span class="pod-chip${p.pct === 0 ? ' inactive' : ''}">${p.status}</span>
            </div>
            <p class="pod-desc">${p.desc}</p>
            <div class="pod-prog-head">
                <span>Goal: ${p.goal}</span>
                <span>${p.pct}% complete</span>
            </div>
            <div class="pod-prog-track">
                <div class="pod-prog-fill" style="width:${p.pct}%"></div>
            </div>
            <div class="pod-foot">
                <span class="pod-members">${p.members}</span>
                <button class="btn-primary btn-sm" onclick="joinPod('${p.name}')">Join Pod</button>
            </div>
        </div>`).join('');
}

window.joinPod = name => toast(`Joined "${name}"! 🤝`, 'Your collective impact is now boosted 2×.', true);

/* ====================================================
   COMMUNITY MAP  (animated canvas)
   ==================================================== */
let mapCtx = null;
let mapAnimId = null;
let mapReady = false;

function initMap() {
    if (!elMapCanvas) return;
    const wrap = $('map-wrap');
    elMapCanvas.width  = wrap.clientWidth;
    elMapCanvas.height = wrap.clientHeight || 280;
    mapCtx = elMapCanvas.getContext('2d');

    if (!mapReady) {
        elMapCanvas.addEventListener('mousemove', handleMapHover);
        elMapCanvas.addEventListener('mouseleave', () => {
            const info = $('map-info');
            if (info) info.classList.remove('visible');
        });
        mapReady = true;
    }

    if (mapAnimId) cancelAnimationFrame(mapAnimId);
    animateMap();
}

function animateMap() {
    if (!mapCtx) return;
    const W = elMapCanvas.width, H = elMapCanvas.height;
    mapCtx.clearRect(0, 0, W, H);

    // Grid
    const isLight = document.body.classList.contains('light-theme');
    mapCtx.strokeStyle = isLight ? 'rgba(0,0,0,.05)' : 'rgba(255,255,255,.03)';
    mapCtx.lineWidth = 1;
    for (let x = 0; x < W; x += 38) { mapCtx.beginPath(); mapCtx.moveTo(x,0); mapCtx.lineTo(x,H); mapCtx.stroke(); }
    for (let y = 0; y < H; y += 38) { mapCtx.beginPath(); mapCtx.moveTo(0,y); mapCtx.lineTo(W,y); mapCtx.stroke(); }

    // Contour rings
    mapCtx.strokeStyle = 'rgba(0,242,254,.025)';
    mapCtx.lineWidth = 1.5;
    [100,170].forEach(r => { mapCtx.beginPath(); mapCtx.arc(W/2, H/2, r, 0, Math.PI*2); mapCtx.stroke(); });

    // Hotspot ripples
    HOTSPOTS.forEach(n => {
        n.cr += .25 * n.cd;
        if (n.cr > n.r * 1.6 || n.cr < n.r) n.cd *= -1;

        const alpha = .18 * (1 - (n.cr - n.r) / (n.r * .6));
        mapCtx.strokeStyle = `rgba(0,242,254,${Math.max(0,alpha)})`;
        mapCtx.lineWidth = 1.5;
        mapCtx.beginPath(); mapCtx.arc(n.x, n.y, n.cr, 0, Math.PI*2); mapCtx.stroke();

        // Core dot
        mapCtx.fillStyle = 'rgba(0,242,254,.35)';
        mapCtx.beginPath(); mapCtx.arc(n.x, n.y, 9, 0, Math.PI*2); mapCtx.fill();
        mapCtx.fillStyle = '#00f2fe';
        mapCtx.beginPath(); mapCtx.arc(n.x, n.y, 4.5, 0, Math.PI*2); mapCtx.fill();
    });

    mapAnimId = requestAnimationFrame(animateMap);
}

function handleMapHover(e) {
    const rect = elMapCanvas.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;
    const hit = HOTSPOTS.find(n => Math.hypot(mx - n.x, my - n.y) < 26);

    const info = $('map-info');
    if (!info) return;
    if (hit) {
        $('map-info-title').textContent  = hit.name;
        $('map-info-users').textContent  = `${hit.users.toLocaleString()} active users today`;
        $('map-info-offset').innerHTML   = `Offset: <strong style="color:#00f2fe">${hit.offset}</strong> t CO₂`;
        info.classList.add('visible');
        info.style.left = `${hit.x + 14}px`;
        info.style.top  = `${hit.y - 44}px`;
    } else {
        info.classList.remove('visible');
    }
}

window.addEventListener('resize', () => {
    if ($('section-community') && !$('section-community').style.display.includes('none')) {
        initMap();
    }
});

/* ====================================================
   MODAL — Profile Settings & Login
   ==================================================== */
$('profile-btn').addEventListener('click', openModal);
$('modal-close').addEventListener('click', closeModal);
elModalBackdrop.addEventListener('click', e => { if (e.target === elModalBackdrop) closeModal(); });

function openModal() {
    // Populate fields
    elAuthUser.value  = APP.user.name;
    elAuthPass.value  = APP.user.auth ? '••••••••' : '';
    elAuthUser.disabled = APP.user.auth;
    elAuthPass.disabled = APP.user.auth;
    elAuthLogout.style.display = APP.user.auth ? '' : 'none';
    elAuthSubmit.textContent   = APP.user.auth ? 'Switch Account' : 'Login / Register';
    elAuthStatus.textContent   = APP.user.auth ? `${APP.user.name} (Connected)` : 'Guest';
    elAuthStatus.className     = `auth-status-val${APP.user.auth ? ' connected' : ''}`;
    elPrefZip.value   = APP.user.zip;
    elPrefHouse.value = APP.user.household;
    elPrefFocus.value = APP.user.focus;

    // Tab reset
    $$('.mtab').forEach(b => b.classList.remove('active'));
    $$('.mtab-content').forEach(c => c.style.display = 'none');
    document.querySelector('.mtab').classList.add('active');
    $('login-tab').style.display = '';

    elModalBackdrop.classList.add('open');
}

function closeModal() { elModalBackdrop.classList.remove('open'); }

// Modal tabs
$$('.mtab').forEach(btn => {
    btn.addEventListener('click', () => {
        $$('.mtab').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        $$('.mtab-content').forEach(c => c.style.display = 'none');
        $(btn.dataset.mtab).style.display = '';
    });
});

// Auth form
elAuthForm.addEventListener('submit', e => {
    e.preventDefault();
    if (APP.user.auth) { logout(); return; }
    const user = elAuthUser.value.trim();
    const pass = elAuthPass.value.trim();
    if (!user || !pass) { toast('Missing Fields', 'Please enter both username and password.', false); return; }
    APP.user.auth = true;
    APP.user.name = user;
    saveState();
    updateProfileUI();
    toast('Logged In 🌿', `Welcome back, ${user}! Your eco-progress is now tracked.`, true);
    setTimeout(closeModal, 500);
});

elAuthLogout.addEventListener('click', logout);

function logout() {
    APP.user.auth = false;
    APP.user.name = '';
    saveState();
    updateProfileUI();
    toast('Logged Out', 'Switched to anonymous local storage.', false);
    closeModal();
}

function updateProfileUI() {
    if (elProfileDot) {
        elProfileDot.className = `profile-status-dot${APP.user.auth ? ' connected' : ''}`;
        elProfileDot.title = APP.user.auth ? `Logged in as ${APP.user.name}` : 'Guest (local only)';
    }
}

// Save preferences
elSavePrefs.addEventListener('click', () => {
    APP.user.zip       = elPrefZip.value.trim();
    APP.user.household = elPrefHouse.value;
    APP.user.focus     = elPrefFocus.value;
    if (APP.user.zip) {
        HOTSPOTS[0].name = `${APP.user.zip} Local Pod`;
        HOTSPOTS[1].name = `${APP.user.zip} Downtown Hub`;
    }
    saveState();
    toast('Preferences Saved ✅', 'Your eco profile has been updated.', true);
    setTimeout(closeModal, 450);
});

/* ====================================================
   EMOJI FLOAT ANIMATION
   ==================================================== */
function floatEmoji(emoji) {
    const el = document.createElement('div');
    el.textContent = emoji;
    el.style.cssText = `
        position:fixed; left:50%; top:46%; transform:translateX(-50%);
        font-size:3.2rem; z-index:9999; pointer-events:none;
        animation: emojiFloat 1s ease-out forwards;`;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 1020);
}

/* ====================================================
   BOOT
   ==================================================== */
document.addEventListener('DOMContentLoaded', () => {
    loadState();
    applyTheme(APP.theme);
    spawnParticles();
    updateProfileUI();
    // Clear leaf group so fresh syncs from saved health
    if (elFoliage) elFoliage.innerHTML = '';

    if (APP.onboardStep >= 8) {
        showSection('dashboard');
        syncAvatar(APP.health);
        renderQuickLog();
        renderWinsList();
        renderActions();
        renderPods();
        updateStats();
    } else {
        showSection('onboarding');
        if (APP.onboardStep > 0) {
            renderQuestion();
        } else {
            renderWelcome();
        }
    }
});
