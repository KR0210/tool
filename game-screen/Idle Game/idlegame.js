// ==========================================
// Canvas 初期化・リサイズ対応
// ==========================================
const Scanvas = document.getElementById("status");
const Sctx = Scanvas.getContext("2d");

const Pcanvas = document.getElementById("play");
const Pctx = Pcanvas.getContext("2d");

const playLayout = document.getElementById("play-layout");
const upgradeListEl = document.getElementById("upgrade-list");
const treeCanvasWrapEl = document.getElementById("tree-canvas-wrap");
const treeLinesSvgEl = document.getElementById("tree-lines-svg");

const inspectorTitleEl = document.getElementById("inspector-title");
const inspectorDescEl = document.getElementById("inspector-desc");
const inspectorActionBtn = document.getElementById("inspector-action-btn");

const relicTabTree = document.getElementById("relic-tab-tree");
const relicTabCore = document.getElementById("relic-tab-core");
const relicPanelTree = document.getElementById("relic-panel-tree");
const relicPanelCore = document.getElementById("relic-panel-core");
const btnCoreUpgrade = document.getElementById("btn-core-upgrade");

const btnProspect = document.getElementById("btn-prospect");
const btnReincarnate = document.getElementById("btn-reincarnate");
const reincarnationCountLabel = document.getElementById("reincarnation-count-label");
const stardustLabel = document.getElementById("stardust-label");

const screenRelics = document.getElementById("screen-relics");
const screenManager = document.getElementById("screen-manager");
const screenMinerals = document.getElementById("screen-minerals");
const screenStats = document.getElementById("screen-stats");
const screenSettings = document.getElementById("screen-settings");
const screenHelp = document.getElementById("screen-help");

const helpTabMining = document.getElementById("help-tab-mining");
const helpTabReincarnate = document.getElementById("help-tab-reincarnate");
const helpPanelMining = document.getElementById("help-panel-mining");
const helpPanelReincarnate = document.getElementById("help-panel-reincarnate");

const sideMenu = document.getElementById("side-menu");
const menuToggleBtn = document.getElementById("menu-toggle-btn");

const sideBtnPlay = document.getElementById("side-btn-play");
const sideBtnRelics = document.getElementById("side-btn-relics");
const sideBtnManager = document.getElementById("side-btn-manager");
const sideBtnMinerals = document.getElementById("side-btn-minerals");
const sideBtnStats = document.getElementById("side-btn-stats");
const sideBtnSettings = document.getElementById("side-btn-settings");
const sideBtnHelp = document.getElementById("side-btn-help");

const backFromRelicsBtn = document.getElementById("back-from-relics");
const backFromManagerBtn = document.getElementById("back-from-manager");
const backFromMineralsBtn = document.getElementById("back-from-minerals");
const backFromStatsBtn = document.getElementById("back-from-stats");
const backFromSettingsBtn = document.getElementById("back-from-settings");
const backFromHelpBtn = document.getElementById("back-from-help");

const offlineModal = document.getElementById("offline-modal");
const offlineTimeText = document.getElementById("offline-time-text");
const offlineRewardText = document.getElementById("offline-reward-text");
const claimOfflineBtn = document.getElementById("btn-claim-offline");

let currentMainScreen = "play";
let currentRelicTab = "tree";
let isMenuOpen = true;

function resizeCanvases() {
    Scanvas.width = Scanvas.clientWidth;
    Scanvas.height = Scanvas.clientHeight;
    if (Pcanvas.clientWidth > 0 && Pcanvas.clientHeight > 0) {
        Pcanvas.width = Pcanvas.clientWidth;
        Pcanvas.height = Pcanvas.clientHeight;
    }
}
window.addEventListener("resize", resizeCanvases);
resizeCanvases();

function isRelicMenuUnlocked() {
    return state.reincarnationCount >= 1;
}

function isCoreTabUnlocked() {
    return Boolean(state.unlockedRelicNodes["n_30_0"]);
}

function isAutoProspectUnlocked() {
    return state.reincarnationCount >= 1;
}

function isAutoBuyUnlocked() {
    return Boolean(state.unlockedRelicNodes["auto_buy_22"]);
}

function isAutoForgeUnlocked() {
    return Boolean(state.unlockedRelicNodes["auto_forge_24"]);
}

function isAutoReincarnateUnlocked() {
    return Boolean(state.unlockedRelicNodes["auto_reinc_27"]);
}

function isAnyManagerUnlocked() {
    return (
        isAutoProspectUnlocked() ||
        isAutoBuyUnlocked() ||
        isAutoForgeUnlocked() ||
        isAutoReincarnateUnlocked()
    );
}

function syncMenuLockState() {
    const relicUnlocked = isRelicMenuUnlocked();
    sideBtnRelics.disabled = !relicUnlocked;
    sideBtnRelics.textContent = relicUnlocked ? "✦ 星屑強化" : "🔒 星屑強化（ロック中）";
    if (!relicUnlocked && currentMainScreen === "relics") {
        setMainScreen("play");
    }

    const mgrUnlocked = isAnyManagerUnlocked();
    sideBtnManager.disabled = !mgrUnlocked;
    sideBtnManager.textContent = mgrUnlocked ? "🤖 マネージャー" : "🔒 マネージャー（ロック中）";
    if (!mgrUnlocked && currentMainScreen === "manager") {
        setMainScreen("play");
    }

    const coreUnlocked = isCoreTabUnlocked();
    relicTabCore.disabled = !coreUnlocked;
    relicTabCore.textContent = coreUnlocked ? "🌌 星界の炉心" : "🔒 星界の炉心（ロック中）";
    if (!coreUnlocked && currentRelicTab === "core") {
        setRelicTab("tree");
    }
}

function setRelicTab(tabName) {
    if (tabName === "core" && !isCoreTabUnlocked()) return;
    currentRelicTab = tabName;
    relicTabTree.classList.toggle("active", tabName === "tree");
    relicTabCore.classList.toggle("active", tabName === "core");
    relicPanelTree.classList.toggle("active", tabName === "tree");
    relicPanelCore.classList.toggle("active", tabName === "core");
    updateRelicScreen();
}

relicTabTree.addEventListener("click", () => setRelicTab("tree"));
relicTabCore.addEventListener("click", () => setRelicTab("core"));

function setMainScreen(screenName) {
    if (screenName === "relics" && !isRelicMenuUnlocked()) return;
    if (screenName === "manager" && !isAnyManagerUnlocked()) return;

    currentMainScreen = screenName;

    playLayout.classList.toggle("hidden", screenName !== "play");
    screenRelics.classList.toggle("active", screenName === "relics");
    screenManager.classList.toggle("active", screenName === "manager");
    screenMinerals.classList.toggle("active", screenName === "minerals");
    screenStats.classList.toggle("active", screenName === "stats");
    screenSettings.classList.toggle("active", screenName === "settings");
    screenHelp.classList.toggle("active", screenName === "help");

    sideBtnPlay.classList.toggle("active", screenName === "play");
    sideBtnRelics.classList.toggle("active", screenName === "relics");
    sideBtnManager.classList.toggle("active", screenName === "manager");
    sideBtnMinerals.classList.toggle("active", screenName === "minerals");
    sideBtnStats.classList.toggle("active", screenName === "stats");
    sideBtnSettings.classList.toggle("active", screenName === "settings");
    sideBtnHelp.classList.toggle("active", screenName === "help");

    if (screenName === "play") {
        resizeCanvases();
        updateUpgradePanel();
    } else if (screenName === "relics") {
        updateRelicScreen();
    } else if (screenName === "manager") {
        updateManagerScreen();
    } else if (screenName === "minerals") {
        updateMineralsScreen();
    } else if (screenName === "stats") {
        updateStatsScreen();
    }
}

function setHelpTab(tabName) {
    const isMining = tabName === "mining";
    helpTabMining.classList.toggle("active", isMining);
    helpTabReincarnate.classList.toggle("active", !isMining);
    helpPanelMining.classList.toggle("active", isMining);
    helpPanelReincarnate.classList.toggle("active", !isMining);
}

helpTabMining.addEventListener("click", () => setHelpTab("mining"));
helpTabReincarnate.addEventListener("click", () => setHelpTab("reincarnate"));

function toggleSideMenu() {
    isMenuOpen = !isMenuOpen;
    sideMenu.classList.toggle("open", isMenuOpen);
    menuToggleBtn.classList.toggle("active", isMenuOpen);
    resizeCanvases();
}

sideBtnPlay.addEventListener("click", () => setMainScreen("play"));
sideBtnRelics.addEventListener("click", () => setMainScreen("relics"));
sideBtnManager.addEventListener("click", () => setMainScreen("manager"));
sideBtnMinerals.addEventListener("click", () => setMainScreen("minerals"));
sideBtnStats.addEventListener("click", () => setMainScreen("stats"));
sideBtnSettings.addEventListener("click", () => setMainScreen("settings"));
sideBtnHelp.addEventListener("click", () => setMainScreen("help"));

backFromRelicsBtn.addEventListener("click", () => setMainScreen("play"));
backFromManagerBtn.addEventListener("click", () => setMainScreen("play"));
backFromMineralsBtn.addEventListener("click", () => setMainScreen("play"));
backFromStatsBtn.addEventListener("click", () => setMainScreen("play"));
backFromSettingsBtn.addEventListener("click", () => setMainScreen("play"));
backFromHelpBtn.addEventListener("click", () => setMainScreen("play"));
menuToggleBtn.addEventListener("click", toggleSideMenu);

window.addEventListener("keydown", (e) => {
    if (e.key === "m" || e.key === "M") {
        toggleSideMenu();
    }
});

// ==========================================
// ドット絵データ
// ==========================================
const stone_color = {
    0: null,
    1: "#eceff1",
    2: "#90a4ae",
    3: "#607d8b",
    4: "#37474f",
    5: "#102027"
};
const stoneSprite = [
    [0,0,0,5,5,5,5,0,0,0,0,0],
    [0,0,5,1,1,2,2,5,5,0,0,0],
    [0,5,1,2,2,2,3,3,2,5,0,0],
    [5,1,2,2,3,3,3,3,3,3,5,0],
    [5,2,2,3,3,3,4,3,3,4,5,5],
    [5,2,3,3,3,4,4,4,4,4,3,5],
    [5,3,3,4,4,4,4,4,4,4,4,5],
    [0,5,4,4,4,4,4,4,4,4,5,0],
    [0,0,5,5,5,5,5,5,5,5,0,0],
];

const iron_color = {
    0: null,
    1: "#cfd8dc",
    2: "#78909c",
    3: "#455a64",
    4: "#3e2723",
    5: "#1a1210"
};
const ironSprite = [
    [0,0,0,5,5,5,5,0,0,0,0,0],
    [0,0,5,4,1,1,4,5,5,0,0,0],
    [0,5,4,1,2,2,4,1,2,5,0,0],
    [5,4,4,2,4,4,2,2,1,4,5,0],
    [5,1,2,4,4,4,1,4,4,4,5,5],
    [5,2,1,4,1,2,4,4,2,1,4,5],
    [5,4,4,4,2,1,4,4,1,2,4,5],
    [0,5,4,4,4,4,4,4,4,4,5,0],
    [0,0,5,5,5,5,5,5,5,5,0,0],
];

const gold_color = {
    0: null,
    1: "#fff9c4",
    2: "#ffd54f",
    3: "#ffa000",
    4: "#5d4037",
    5: "#211510"
};
const goldSprite = [
    [0,0,0,5,5,5,5,0,0,0,0,0],
    [0,0,5,4,1,2,4,5,5,0,0,0],
    [0,5,4,2,2,3,4,1,2,5,0,0],
    [5,4,4,3,4,4,2,2,3,4,5,0],
    [5,1,2,4,4,4,3,4,4,4,5,5],
    [5,2,3,4,1,2,4,4,1,2,4,5],
    [5,4,4,4,2,3,4,4,2,3,4,5],
    [0,5,4,4,4,4,4,4,4,4,5,0],
    [0,0,5,5,5,5,5,5,5,5,0,0],
];

const kusha_color = {
    0: null,
    1: "#ffca28",
    2: "#fff59d",
    3: "#ffccbc",
    4: "#5d4037",
    5: "#1e88e5",
    6: "#78909c",
    7: "#8d6e63",
    8: "#000000"
};
const kushaSprite = [
    [0,0,1,1,1,1,0,0,0,0],
    [0,1,1,2,2,1,1,0,0,6],
    [0,1,1,1,1,1,1,0,6,6],
    [0,3,8,3,3,8,3,0,7,0],
    [0,3,4,4,4,4,3,7,0,0],
    [0,5,5,5,5,5,7,0,0,0],
    [0,5,5,5,5,5,0,0,0,0],
    [0,0,4,0,0,4,0,0,0,0],
];

const cart_color = {
    0: null,
    1: "#78909c",
    2: "#455a64",
    3: "#263238",
    4: "#ffd54f"
};
const cartSprite = [
    [0,0,4,4,4,4,0,0],
    [0,1,1,1,1,1,1,0],
    [1,2,2,2,2,2,2,1],
    [0,2,2,2,2,2,2,0],
    [0,3,0,0,0,0,3,0],
];

// ==========================================
// 鉱山フロア定義（B1F石 / B2F鉄 / B3F金 / B4Fダイヤ / B5Fルビー / B6F神話）
// ==========================================
const FLOORS = [
    {
        id: "stone",
        label: "B1F 石の鉱山",
        shortName: "石",
        openKey: "stoneMineOpen",
        kushaKey: "kushaCount",
        openCost: 10,
        kushaBaseCost: 25,
        kushaGrowth: 1.25,
        kushaRate: 3,
        clickMult: 1,
        bgTop: "#243044",
        bgBottom: "#18202c",
        titleColor: "#cfd8dc",
        lockedColor: "#78909c",
        sprite: stoneSprite,
        palette: stone_color,
        badge: null
    },
    {
        id: "iron",
        label: "B2F 鉄の鉱山",
        shortName: "鉄",
        openKey: "ironMineOpen",
        kushaKey: "ironKushaCount",
        openCost: 120,
        kushaBaseCost: 90,
        kushaGrowth: 1.26,
        kushaRate: 10,
        clickMult: 2,
        bgTop: "#28353c",
        bgBottom: "#161f24",
        titleColor: "#b0bec5",
        lockedColor: "#546e7a",
        sprite: ironSprite,
        palette: iron_color,
        badge: { text: "IRON", color: "#cfd8dc" }
    },
    {
        id: "gold",
        label: "B3F 金の鉱山",
        shortName: "金",
        openKey: "goldMineOpen",
        kushaKey: "goldKushaCount",
        openCost: 500,
        kushaBaseCost: 280,
        kushaGrowth: 1.28,
        kushaRate: 28,
        clickMult: 4,
        bgTop: "#33261a",
        bgBottom: "#1a120b",
        titleColor: "#ffd54f",
        lockedColor: "#795548",
        sprite: goldSprite,
        palette: gold_color,
        badge: { text: "GOLD", color: "#ffeb3b" }
    },
    {
        id: "diamond",
        label: "B4F ダイヤの鉱山",
        shortName: "ダイヤ",
        openKey: "diamondMineOpen",
        kushaKey: "diamondKushaCount",
        openCost: 2500,
        kushaBaseCost: 1200,
        kushaGrowth: 1.3,
        kushaRate: 90,
        clickMult: 8,
        bgTop: "#173142",
        bgBottom: "#0b1822",
        titleColor: "#4dd0e1",
        lockedColor: "#375a6b",
        sprite: goldSprite,
        palette: { 0: null, 1: "#e0f7fa", 2: "#4dd0e1", 3: "#0097a7", 4: "#263238", 5: "#0d161c" },
        badge: { text: "◆", color: "#80deea" }
    },
    {
        id: "ruby",
        label: "B5F ルビーの鉱山",
        shortName: "ルビー",
        openKey: "rubyMineOpen",
        kushaKey: "rubyKushaCount",
        openCost: 12000,
        kushaBaseCost: 5500,
        kushaGrowth: 1.32,
        kushaRate: 300,
        clickMult: 16,
        bgTop: "#3b1725",
        bgBottom: "#1c0911",
        titleColor: "#f48fb1",
        lockedColor: "#6e3248",
        sprite: goldSprite,
        palette: { 0: null, 1: "#fce4ec", 2: "#f06292", 3: "#c2185b", 4: "#311b92", 5: "#160810" },
        badge: { text: "♦", color: "#ff80ab" }
    },
    {
        id: "mythril",
        label: "B6F 神話鉱石の鉱山",
        shortName: "神話",
        openKey: "mythrilMineOpen",
        kushaKey: "mythrilKushaCount",
        openCost: 60000,
        kushaBaseCost: 25000,
        kushaGrowth: 1.35,
        kushaRate: 1000,
        clickMult: 32,
        bgTop: "#271b3d",
        bgBottom: "#110b1d",
        titleColor: "#ce93d8",
        lockedColor: "#4a386b",
        sprite: goldSprite,
        palette: { 0: null, 1: "#f3e5f5", 2: "#ba68c8", 3: "#7b1fa2", 4: "#1a237e", 5: "#090514" },
        badge: { text: "★", color: "#ea80fc" }
    }
];

// ==========================================
// 30階層 星屑ツリー定義（後半22・24・27階層に自動化解放ノードを配置）
// ==========================================
function build30TierRelicTree() {
    const patterns = {
        1: [270],
        2: [165, 375],
        3: [110, 270, 430]
    };
    const tierCounts = [
        1, 2, 1, 3, 2,
        1, 3, 2, 1, 2,
        3, 1, 2, 3, 1,
        2, 3, 2, 1, 3,
        2, 1, 3, 2, 1,
        3, 2, 3, 2, 1
    ];

    const nodes = [];
    const yStep = 82;
    const yStart = 55;

    for (let t = 1; t <= 30; t++) {
        const count = tierCounts[t - 1];
        const xs = patterns[count];
        const y = yStart + (t - 1) * yStep;

        for (let c = 0; c < count; c++) {
            let id = `n_${t}_${c}`;
            const x = xs[c];

            let parents = [];
            if (t > 1) {
                const prevNodes = nodes.filter((n) => n.tier === t - 1);
                if (prevNodes.length === 1) {
                    parents = [prevNodes[0].id];
                } else if (count === 1) {
                    parents = prevNodes.map((n) => n.id);
                } else {
                    const mappedIdx = Math.min(prevNodes.length - 1, Math.floor((c / count) * prevNodes.length));
                    parents = [prevNodes[mappedIdx].id];
                }
            }

            let icon = "⛏";
            let name = `採掘共鳴 ${t}-${c + 1}`;
            let desc = "クリック収入を +25% 強化します。";
            let kind = "click";
            let cost = 1 + Math.floor(t / 6);
            let grantStardust = 0;
            let isCore = false;

            if (t === 30) {
                id = "n_30_0";
                icon = "🌌";
                name = "星界の炉心ノード";
                desc = "解放すると「星屑強化」の「星界の炉心」タブが使えるようになります。";
                kind = "core_unlock";
                cost = 3;
                isCore = true;
            } else if (t === 22 && c === 0) {
                id = "auto_buy_22";
                icon = "🏗";
                name = "自動購入プロトコル";
                desc = "マネージャーで「鉱山・クーシャ自動購入」を解放します。";
                kind = "auto_buy";
                cost = 3;
            } else if (t === 24 && c === 0) {
                id = "auto_forge_24";
                icon = "🔨";
                name = "自動精錬プロトコル";
                desc = "マネージャーで「自動鉱物精錬」を解放します。";
                kind = "auto_forge";
                cost = 3;
            } else if (t === 27 && c === 0) {
                id = "auto_reinc_27";
                icon = "♻️";
                name = "自動転生プロトコル";
                desc = "マネージャーで「自動転生」を解放します。";
                kind = "auto_reinc";
                cost = 4;
            } else if (t === 4 && c === 1) {
                icon = "✦";
                name = "星屑の種（+1）";
                desc = "途中の星屑ノード。解放時に星屑を 1個 獲得します。";
                kind = "grant";
                cost = 1;
                grantStardust = 1;
            } else if (t === 8 && c === 0) {
                icon = "💫";
                name = "星屑の群れ（+3）";
                desc = "途中の星屑ノード。解放時に星屑を 3個 まとめて獲得します。";
                kind = "grant";
                cost = 2;
                grantStardust = 3;
            } else if (t === 14 && c === 1) {
                icon = "🌟";
                name = "星屑の奔流（+5）";
                desc = "途中の星屑ノード。解放時に星屑を 5個 まとめて獲得します。";
                kind = "grant";
                cost = 3;
                grantStardust = 5;
            } else if (t === 21 && c === 0) {
                icon = "☄️";
                name = "流星コア（+4）";
                desc = "途中の星屑ノード。解放時に星屑を 4個 まとめて獲得します。";
                kind = "grant";
                cost = 4;
                grantStardust = 4;
            } else if (t === 26 && c === 1) {
                icon = "🔆";
                name = "超新星の残滓（+6）";
                desc = "途中の星屑ノード。解放時に星屑を 6個 まとめて獲得します。";
                kind = "grant";
                cost = 5;
                grantStardust = 6;
            } else if ((t + c) % 2 === 1) {
                icon = "⚙️";
                name = `導管増幅 ${t}-${c + 1}`;
                desc = "全階層の放置収入を +25% 強化します。";
                kind = "idle";
            }

            nodes.push({
                id,
                tier: t,
                x,
                y,
                icon,
                name,
                desc,
                kind,
                cost,
                grantStardust,
                isCore,
                parents
            });
        }
    }

    return nodes;
}

const RELIC_NODES = build30TierRelicTree();
const RELIC_NODE_MAP = Object.fromEntries(RELIC_NODES.map((n) => [n.id, n]));

// ==========================================
// ゲーム状態 & セーブ機能
// ==========================================
const REINCARNATE_MIN_EARNED = 150000;
const REINCARNATE_REQUIRED_FLOOR_KEY = "rubyMineOpen";
const PROSPECT_COOLDOWN_SEC = 20;

const defaultState = {
    money: 150,
    totalEarned: 0,
    clickEarned: 0,
    idleEarned: 0,
    totalClicks: 0,
    stoneMineOpen: false,
    ironMineOpen: false,
    goldMineOpen: false,
    diamondMineOpen: false,
    rubyMineOpen: false,
    mythrilMineOpen: false,
    clickPower: 5,
    kushaCount: 0,
    ironKushaCount: 0,
    goldKushaCount: 0,
    diamondKushaCount: 0,
    rubyKushaCount: 0,
    mythrilKushaCount: 0,
    pickaxeLevel: 1,
    minerals: {
        stone: 0,
        iron: 0,
        gold: 0,
        diamond: 0,
        ruby: 0,
        mythril: 0
    },
    forgeLevels: {
        pickaxeMod: 0,
        kushaGear: 0
    },
    prospectCooldown: 0,
    reincarnationCount: 0,
    stardust: 0,
    unlockedRelicNodes: {},
    coreRank: 0,
    autoSettings: {
        prospect: false,
        buy: false,
        forge: false,
        reincarnate: false,
        reincarnateMinReward: 1
    },
    lastSaveTime: Date.now(),
    settings: {
        offlineEnabled: true,
        saveIntervalSec: 5
    }
};

const savedRaw = JSON.parse(localStorage.getItem("mine_idle_save"));
let state = {
    ...defaultState,
    ...(savedRaw || {}),
    minerals: {
        ...defaultState.minerals,
        ...((savedRaw && savedRaw.minerals) || {})
    },
    forgeLevels: {
        ...defaultState.forgeLevels,
        ...((savedRaw && savedRaw.forgeLevels) || {})
    },
    unlockedRelicNodes: {
        ...defaultState.unlockedRelicNodes,
        ...((savedRaw && savedRaw.unlockedRelicNodes) || {})
    },
    autoSettings: {
        ...defaultState.autoSettings,
        ...((savedRaw && savedRaw.autoSettings) || {})
    },
    settings: {
        ...defaultState.settings,
        ...((savedRaw && savedRaw.settings) || {})
    }
};

let selectedRelicNodeId = "n_1_0";

function formatMoney(num) {
    const n = Math.max(0, Math.floor(num));
    if (n <= 999999999) {
        return `$${n.toLocaleString()}`;
    }
    const exp = Math.floor(Math.log10(n));
    const mantissa = n / Math.pow(10, exp);
    const mantissaStr = Number(mantissa.toFixed(2)).toString();
    return `$${mantissaStr}e${exp}`;
}

function saveGame() {
    state.lastSaveTime = Date.now();
    localStorage.setItem("mine_idle_save", JSON.stringify(state));
}

function manualSave() {
    saveGame();
    const btn = document.getElementById("btn-manual-save");
    const prevText = btn.textContent;
    btn.textContent = "セーブしました！";
    setTimeout(() => {
        btn.textContent = prevText;
    }, 1000);
}

function resetGame() {
    if (confirm("セーブデータを完全にリセットしますか？（転生データも消えます）")) {
        state = {
            ...defaultState,
            lastSaveTime: Date.now(),
            minerals: { ...defaultState.minerals },
            forgeLevels: { ...defaultState.forgeLevels },
            unlockedRelicNodes: {},
            autoSettings: { ...defaultState.autoSettings },
            settings: { ...defaultState.settings }
        };
        selectedRelicNodeId = "n_1_0";
        currentRelicTab = "tree";
        syncSettingsUI();
        syncMenuLockState();
        saveGame();
        updateUpgradePanel();
        updateRelicScreen();
        updateManagerScreen();
        updateMineralsScreen();
    }
}

function toggleSetting(key) {
    state.settings[key] = !state.settings[key];
    syncSettingsUI();
    saveGame();
    updateUpgradePanel();
}

function changeSaveInterval(val) {
    state.settings.saveIntervalSec = Number(val) || 5;
    saveGame();
}

function syncSettingsUI() {
    const offBtn = document.getElementById("toggle-offline");
    offBtn.textContent = state.settings.offlineEnabled ? "ON" : "OFF";
    offBtn.classList.toggle("on", state.settings.offlineEnabled);

    document.getElementById("select-save-interval").value = String(state.settings.saveIntervalSec);
}

document.getElementById("toggle-offline").addEventListener("click", () => toggleSetting("offlineEnabled"));
document.getElementById("select-save-interval").addEventListener("change", (e) => changeSaveInterval(e.target.value));
document.getElementById("btn-manual-save").addEventListener("click", manualSave);
document.getElementById("btn-reset-game").addEventListener("click", resetGame);

window.addEventListener("beforeunload", saveGame);

let popups = [];
let floorShakes = FLOORS.map(() => 0);
let animTime = 0;

// ==========================================
// 鉱脈発掘（お金を増やす手段）
// ==========================================
function getProspectReward() {
    const base = Math.max(80, Math.floor(getIncomePerSec() * 8));
    return Math.floor(base * getClickMultiplierFromRelics());
}

function triggerProspect(silent = false) {
    if (state.prospectCooldown > 0) return false;
    const reward = getProspectReward();
    state.money += reward;
    state.totalEarned += reward;
    state.clickEarned += reward;
    state.prospectCooldown = PROSPECT_COOLDOWN_SEC;
    if (!silent) {
        saveGame();
        updateUpgradePanel();
    }
    return true;
}

btnProspect.addEventListener("click", () => triggerProspect(false));

// ==========================================
// 鉱物＆精錬所
// ==========================================
function addMineralForFloor(floor, amount) {
    state.minerals[floor.id] = (state.minerals[floor.id] || 0) + amount;
}

function getPickaxeModCost() {
    const lv = state.forgeLevels.pickaxeMod || 0;
    return {
        stone: 15 + lv * 15,
        iron: 5 + lv * 8
    };
}

function getKushaGearCost() {
    const lv = state.forgeLevels.kushaGear || 0;
    return {
        iron: 12 + lv * 12,
        gold: 5 + lv * 6
    };
}

function canAffordMineralCost(costObj) {
    return Object.entries(costObj).every(([mId, req]) => (state.minerals[mId] || 0) >= req);
}

function payMineralCost(costObj) {
    Object.entries(costObj).forEach(([mId, req]) => {
        state.minerals[mId] = (state.minerals[mId] || 0) - req;
    });
}

function tryForgePickaxeMod() {
    const cost = getPickaxeModCost();
    if (!canAffordMineralCost(cost)) return false;
    payMineralCost(cost);
    state.forgeLevels.pickaxeMod = (state.forgeLevels.pickaxeMod || 0) + 1;
    state.clickPower += 8;
    return true;
}

function tryForgeKushaGear() {
    const cost = getKushaGearCost();
    if (!canAffordMineralCost(cost)) return false;
    payMineralCost(cost);
    state.forgeLevels.kushaGear = (state.forgeLevels.kushaGear || 0) + 1;
    return true;
}

function initMineralsScreen() {
    const stockGrid = document.getElementById("mineral-stock-grid");
    stockGrid.innerHTML = "";
    FLOORS.forEach((f) => {
        const card = document.createElement("div");
        card.className = "mineral-stock-card";
        card.innerHTML = `
            <div class="mineral-stock-name">${f.shortName}鉱物</div>
            <div class="mineral-stock-val" id="mineral-val-${f.id}">0</div>
        `;
        stockGrid.appendChild(card);
    });

    const forgeGrid = document.getElementById("forge-cards-grid");
    forgeGrid.innerHTML = `
        <div class="forge-card">
            <div>
                <div class="forge-card-title">⛏ ツルハシ鉱物改造</div>
                <div class="forge-card-lv" id="forge-pick-lv">Lv.0</div>
                <div class="forge-card-desc">石と鉄の鉱物を消費し、基礎クリック力を +8 強化します。</div>
            </div>
            <button type="button" class="forge-btn" id="btn-forge-pick"></button>
        </div>
        <div class="forge-card">
            <div>
                <div class="forge-card-title">🦺 クーシャ鉱物装備</div>
                <div class="forge-card-lv" id="forge-kusha-lv">Lv.0</div>
                <div class="forge-card-desc">鉄と金の鉱物を消費し、全クーシャの放置収入を +20% 強化します。</div>
            </div>
            <button type="button" class="forge-btn" id="btn-forge-kusha"></button>
        </div>
    `;

    document.getElementById("btn-forge-pick").addEventListener("click", () => {
        if (tryForgePickaxeMod()) {
            saveGame();
            updateMineralsScreen();
        }
    });

    document.getElementById("btn-forge-kusha").addEventListener("click", () => {
        if (tryForgeKushaGear()) {
            saveGame();
            updateMineralsScreen();
        }
    });
}

function updateMineralsScreen() {
    if (currentMainScreen !== "minerals") return;

    FLOORS.forEach((f) => {
        const el = document.getElementById(`mineral-val-${f.id}`);
        if (el) el.textContent = String(Math.floor(state.minerals[f.id] || 0));
    });

    const pLv = state.forgeLevels.pickaxeMod || 0;
    const pCost = getPickaxeModCost();
    const pBtn = document.getElementById("btn-forge-pick");
    document.getElementById("forge-pick-lv").textContent = `Lv.${pLv}`;
    pBtn.disabled = !canAffordMineralCost(pCost);
    pBtn.textContent = `精錬（石${pCost.stone} / 鉄${pCost.iron}）`;

    const kLv = state.forgeLevels.kushaGear || 0;
    const kCost = getKushaGearCost();
    const kBtn = document.getElementById("btn-forge-kusha");
    document.getElementById("forge-kusha-lv").textContent = `Lv.${kLv}（×${(1 + kLv * 0.2).toFixed(2)}）`;
    kBtn.disabled = !canAffordMineralCost(kCost);
    kBtn.textContent = `精錬（鉄${kCost.iron} / 金${kCost.gold}）`;
}

// ==========================================
// 転生・30階層星屑ツリー・星界の炉心
// ==========================================
function getCoreMultiplier() {
    return Math.pow(1.5, state.coreRank || 0);
}

function getCoreUpgradeCost() {
    return 3 + (state.coreRank || 0) * 2;
}

function getClickMultiplierFromRelics() {
    let clickBonus = 0;
    RELIC_NODES.forEach((n) => {
        if (n.kind === "click" && state.unlockedRelicNodes[n.id]) {
            clickBonus += 0.25;
        }
    });
    return (1 + clickBonus) * getCoreMultiplier();
}

function getIdleMultiplierFromRelics() {
    let idleBonus = 0;
    RELIC_NODES.forEach((n) => {
        if (n.kind === "idle" && state.unlockedRelicNodes[n.id]) {
            idleBonus += 0.25;
        }
    });
    const gearMult = 1 + (state.forgeLevels.kushaGear || 0) * 0.2;
    return (1 + idleBonus) * gearMult * getCoreMultiplier();
}

function canReincarnate() {
    return (
        state.totalEarned >= REINCARNATE_MIN_EARNED &&
        Boolean(state[REINCARNATE_REQUIRED_FLOOR_KEY])
    );
}

function getReincarnationReward() {
    if (!canReincarnate()) return 0;

    if (state.reincarnationCount === 0) {
        return 1;
    }

    let highestFloorBonus = 0;
    FLOORS.forEach((f, idx) => {
        if (state[f.openKey]) highestFloorBonus = Math.max(0, idx - 2);
    });

    const excessEarned = Math.max(0, state.totalEarned - REINCARNATE_MIN_EARNED);
    const earnedPart = Math.floor(Math.sqrt(excessEarned / 180000));
    return Math.max(1, earnedPart + highestFloorBonus);
}

function performReincarnate(skipConfirm = false) {
    const gain = getReincarnationReward();
    if (!canReincarnate() || gain <= 0) return false;

    if (!skipConfirm) {
        const ok = confirm(
            `転生を実行しますか？\n現在の進行度と所持金をリセットし、星屑 +${gain} を獲得します（星屑ツリー・炉心・鉱物は維持されます）。`
        );
        if (!ok) return false;
    }

    state.stardust += gain;
    state.reincarnationCount += 1;

    if (state.reincarnationCount === 1) {
        state.autoSettings.prospect = true;
    }

    state.money = 150;
    state.stoneMineOpen = false;
    state.ironMineOpen = false;
    state.goldMineOpen = false;
    state.diamondMineOpen = false;
    state.rubyMineOpen = false;
    state.mythrilMineOpen = false;
    state.clickPower = 5 + (state.forgeLevels.pickaxeMod || 0) * 8;
    state.kushaCount = 0;
    state.ironKushaCount = 0;
    state.goldKushaCount = 0;
    state.diamondKushaCount = 0;
    state.rubyKushaCount = 0;
    state.mythrilKushaCount = 0;
    state.pickaxeLevel = 1;

    syncMenuLockState();
    saveGame();
    updateUpgradePanel();
    updateRelicScreen();
    updateManagerScreen();
    return true;
}

btnReincarnate.addEventListener("click", () => performReincarnate(false));

function isRelicNodeAvailable(node) {
    if (node.parents.length === 0) return true;
    return node.parents.some((pid) => Boolean(state.unlockedRelicNodes[pid]));
}

function getRelicNodeCost(node) {
    return node.cost;
}

const relicBtnMap = {};

function initRelicTreeUI() {
    treeCanvasWrapEl.querySelectorAll(".tree-icon-btn").forEach((el) => el.remove());
    treeLinesSvgEl.innerHTML = "";

    RELIC_NODES.forEach((node) => {
        node.parents.forEach((pid) => {
            const pNode = RELIC_NODE_MAP[pid];
            if (!pNode) return;
            const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
            line.setAttribute("x1", String(pNode.x));
            line.setAttribute("y1", String(pNode.y));
            line.setAttribute("x2", String(node.x));
            line.setAttribute("y2", String(node.y));
            line.setAttribute("stroke", "rgba(234, 128, 252, 0.45)");
            line.setAttribute("stroke-width", "3");
            treeLinesSvgEl.appendChild(line);
        });
    });

    RELIC_NODES.forEach((node) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "tree-icon-btn" + (node.isCore ? " core-node" : "");
        btn.style.left = `${node.x}px`;
        btn.style.top = `${node.y}px`;
        btn.textContent = node.icon;
        btn.setAttribute("aria-label", node.name);

        btn.addEventListener("click", () => {
            selectedRelicNodeId = node.id;
            updateRelicScreen();
        });

        treeCanvasWrapEl.appendChild(btn);
        relicBtnMap[node.id] = btn;
    });

    inspectorActionBtn.addEventListener("click", () => {
        const node = RELIC_NODE_MAP[selectedRelicNodeId];
        if (!node || !isRelicNodeAvailable(node)) return;
        if (state.unlockedRelicNodes[node.id]) return;

        const cost = getRelicNodeCost(node);
        if (state.stardust < cost) return;

        state.stardust -= cost;
        state.unlockedRelicNodes[node.id] = true;
        if (node.grantStardust > 0) {
            state.stardust += node.grantStardust;
        }
        if (node.kind === "auto_buy") state.autoSettings.buy = true;
        if (node.kind === "auto_forge") state.autoSettings.forge = true;
        if (node.kind === "auto_reinc") state.autoSettings.reincarnate = true;

        syncMenuLockState();
        saveGame();
        updateRelicScreen();
        updateManagerScreen();
    });

    btnCoreUpgrade.addEventListener("click", () => {
        if (!isCoreTabUnlocked()) return;
        const cost = getCoreUpgradeCost();
        if (state.stardust < cost) return;
        state.stardust -= cost;
        state.coreRank = (state.coreRank || 0) + 1;
        saveGame();
        updateRelicScreen();
    });
}

function updateRelicScreen() {
    if (currentMainScreen !== "relics") return;

    document.getElementById("relic-stardust-val").textContent = String(state.stardust);
    document.getElementById("relic-reincarnation-val").textContent = String(state.reincarnationCount);

    if (currentRelicTab === "tree") {
        RELIC_NODES.forEach((node) => {
            const btn = relicBtnMap[node.id];
            if (!btn) return;
            const available = isRelicNodeAvailable(node);
            const owned = Boolean(state.unlockedRelicNodes[node.id]);
            const cost = getRelicNodeCost(node);
            const canAfford = available && !owned && state.stardust >= cost;

            btn.classList.toggle("selected", selectedRelicNodeId === node.id);
            btn.classList.toggle("locked", !available);
            btn.classList.toggle("owned", owned);
            btn.classList.toggle("affordable", canAfford);
        });

        const node = RELIC_NODE_MAP[selectedRelicNodeId] || RELIC_NODES[0];
        if (!node) return;

        const available = isRelicNodeAvailable(node);
        const owned = Boolean(state.unlockedRelicNodes[node.id]);
        const cost = getRelicNodeCost(node);

        inspectorTitleEl.textContent = `${node.icon} ${node.name}`;
        inspectorDescEl.textContent = node.desc;

        if (!available) {
            inspectorActionBtn.disabled = true;
            inspectorActionBtn.textContent = "前提ノード未解放";
        } else if (owned) {
            inspectorActionBtn.disabled = true;
            inspectorActionBtn.textContent = "解放済み";
        } else {
            inspectorActionBtn.disabled = state.stardust < cost;
            inspectorActionBtn.textContent = `解放（${cost} 星屑）`;
        }
    } else if (currentRelicTab === "core") {
        const coreCost = getCoreUpgradeCost();
        document.getElementById("core-lv-val").textContent = `Lv.${state.coreRank || 0}`;
        document.getElementById("core-mult-val").textContent = `×${getCoreMultiplier().toFixed(2)}`;
        document.getElementById("core-stardust-val").textContent = String(state.stardust);
        btnCoreUpgrade.disabled = !isCoreTabUnlocked() || state.stardust < coreCost;
        btnCoreUpgrade.textContent = `炉心を強化する（${coreCost} 星屑）`;
    }
}

// ==========================================
// マネージャー（自動化）
// ==========================================
function initManagerUI() {
    const bindToggle = (btnId, key, unlockFn) => {
        const btn = document.getElementById(btnId);
        btn.addEventListener("click", () => {
            if (!unlockFn()) return;
            state.autoSettings[key] = !state.autoSettings[key];
            saveGame();
            updateManagerScreen();
        });
    };

    bindToggle("btn-auto-prospect", "prospect", isAutoProspectUnlocked);
    bindToggle("btn-auto-buy", "buy", isAutoBuyUnlocked);
    bindToggle("btn-auto-forge", "forge", isAutoForgeUnlocked);
    bindToggle("btn-auto-reincarnate", "reincarnate", isAutoReincarnateUnlocked);

    const minInput = document.getElementById("input-auto-reinc-min");
    minInput.value = String(state.autoSettings.reincarnateMinReward || 1);
    minInput.addEventListener("change", (e) => {
        const val = Math.max(1, Math.min(999, Math.floor(Number(e.target.value) || 1)));
        state.autoSettings.reincarnateMinReward = val;
        e.target.value = String(val);
        saveGame();
    });
}

function updateManagerScreen() {
    if (currentMainScreen !== "manager") return;

    const setupCard = (cardId, statusId, btnId, unlocked, active, lockedText, unlockedText) => {
        document.getElementById(cardId).classList.toggle("locked-card", !unlocked);
        document.getElementById(statusId).textContent = unlocked ? unlockedText : lockedText;
        const btn = document.getElementById(btnId);
        btn.disabled = !unlocked;
        btn.textContent = active ? "ON" : "OFF";
        btn.classList.toggle("on", unlocked && active);
    };

    setupCard(
        "mgr-card-prospect",
        "mgr-status-prospect",
        "btn-auto-prospect",
        isAutoProspectUnlocked(),
        Boolean(state.autoSettings.prospect),
        "🔒 1回目転生で解放",
        "解放済"
    );
    setupCard(
        "mgr-card-buy",
        "mgr-status-buy",
        "btn-auto-buy",
        isAutoBuyUnlocked(),
        Boolean(state.autoSettings.buy),
        "🔒 ツリー22階層で解放",
        "解放済"
    );
    setupCard(
        "mgr-card-forge",
        "mgr-status-forge",
        "btn-auto-forge",
        isAutoForgeUnlocked(),
        Boolean(state.autoSettings.forge),
        "🔒 ツリー24階層で解放",
        "解放済"
    );
    setupCard(
        "mgr-card-reincarnate",
        "mgr-status-reincarnate",
        "btn-auto-reincarnate",
        isAutoReincarnateUnlocked(),
        Boolean(state.autoSettings.reincarnate),
        "🔒 ツリー27階層で解放",
        "解放済"
    );
}

function runAutomationTick() {
    let changed = false;

    if (isAutoProspectUnlocked() && state.autoSettings.prospect && state.prospectCooldown <= 0) {
        if (triggerProspect(true)) changed = true;
    }

    if (isAutoBuyUnlocked() && state.autoSettings.buy) {
        for (let idx = 0; idx < FLOORS.length; idx++) {
            const f = FLOORS[idx];
            const prevOpen = idx === 0 ? true : Boolean(state[FLOORS[idx - 1].openKey]);
            if (!state[f.openKey] && prevOpen && state.money >= f.openCost) {
                state.money -= f.openCost;
                state[f.openKey] = true;
                changed = true;
            }
            if (state[f.openKey]) {
                const kCost = getFloorKushaCost(f);
                if (state.money >= kCost) {
                    state.money -= kCost;
                    state[f.kushaKey] += 1;
                    changed = true;
                }
            }
        }
        if (state.stoneMineOpen) {
            const pCost = getPickaxeCost();
            if (state.money >= pCost) {
                state.money -= pCost;
                state.pickaxeLevel += 1;
                state.clickPower += 5;
                changed = true;
            }
        }
    }

    if (isAutoForgeUnlocked() && state.autoSettings.forge) {
        if (tryForgePickaxeMod()) changed = true;
        if (tryForgeKushaGear()) changed = true;
    }

    if (isAutoReincarnateUnlocked() && state.autoSettings.reincarnate && canReincarnate()) {
        const minReq = state.autoSettings.reincarnateMinReward || 1;
        if (getReincarnationReward() >= minReq) {
            if (performReincarnate(true)) changed = true;
        }
    }

    if (changed) {
        updateUpgradePanel();
        updateMineralsScreen();
    }
}

function getFloorRate(index) {
    const f = FLOORS[index];
    if (!state[f.openKey]) return 0;
    return state[f.kushaKey] * f.kushaRate * getIdleMultiplierFromRelics();
}

function getIncomePerSec() {
    let total = 0;
    for (let i = 0; i < FLOORS.length; i++) {
        total += getFloorRate(i);
    }
    return total;
}

function formatDuration(sec) {
    const totalSec = Math.floor(sec);
    const hours = Math.floor(totalSec / 3600);
    const mins = Math.floor((totalSec % 3600) / 60);
    const remSec = totalSec % 60;

    if (hours > 0) return `${hours}時間 ${mins}分`;
    if (mins > 0) return `${mins}分 ${remSec}秒`;
    return `${remSec}秒`;
}

function closeOfflineModal() {
    offlineModal.classList.remove("show");
}
claimOfflineBtn.addEventListener("click", closeOfflineModal);

function applyOfflineEarnings() {
    const now = Date.now();
    const prevTime = savedRaw && savedRaw.lastSaveTime ? savedRaw.lastSaveTime : now;
    const elapsedSec = Math.max(0, (now - prevTime) / 1000);
    const maxSec = 86400;
    const cappedSec = Math.min(elapsedSec, maxSec);
    const rate = getIncomePerSec();

    if (state.settings.offlineEnabled && savedRaw && cappedSec >= 5 && rate > 0) {
        const earned = Math.floor(cappedSec * rate);
        if (earned > 0) {
            state.money += earned;
            state.totalEarned += earned;
            state.idleEarned += earned;

            FLOORS.forEach((f, idx) => {
                if (state[f.openKey] && state[f.kushaKey] > 0) {
                    addMineralForFloor(f, Math.floor(cappedSec * state[f.kushaKey] * 0.2 * (idx + 1)));
                }
            });

            const capNote = elapsedSec > maxSec ? "（上限24時間分を適用）" : "";
            offlineTimeText.textContent = `離れていた時間: ${formatDuration(cappedSec)}${capNote}`;
            offlineRewardText.textContent = `+${formatMoney(earned)}`;
            offlineModal.classList.add("show");
        }
    }

    state.lastSaveTime = now;
    saveGame();
}

// ==========================================
// 描画ヘルパー関数
// ==========================================
function dpa(ctx, picture, color, size, x, y) {
    for (let row = 0; row < picture.length; row++) {
        for (let col = 0; col < picture[row].length; col++) {
            const c = color[picture[row][col]];
            if (c) {
                ctx.fillStyle = c;
                ctx.fillRect(
                    Math.floor(x + col * size),
                    Math.floor(y + row * size),
                    size, size
                );
            }
        }
    }
}

function word(ctx, text, color, x, y, size, align = "left", baseline = "top") {
    ctx.textAlign = align;
    ctx.textBaseline = baseline;
    ctx.fillStyle = color;
    ctx.font = `700 ${size}px "Zen Maru Gothic", sans-serif`;
    ctx.fillText(text, x, y);
}

// ==========================================
// アップグレード定義 & HTMLボタン更新
// ==========================================
function getPickaxeCost() {
    return Math.floor(30 * Math.pow(1.42, state.pickaxeLevel - 1));
}

function getFloorKushaCost(floor) {
    return Math.floor(floor.kushaBaseCost * Math.pow(floor.kushaGrowth, state[floor.kushaKey]));
}

function getUpgradeItems() {
    const pickaxeCost = getPickaxeCost();
    const items = [
        {
            title: `ツルハシ Lv.${state.pickaxeLevel}`,
            sub: formatMoney(pickaxeCost),
            effect: "クリック +$5",
            cost: pickaxeCost,
            disabled: !state.stoneMineOpen,
            color: "#00897b",
            action: () => {
                if (state.stoneMineOpen && state.money >= pickaxeCost) {
                    state.money -= pickaxeCost;
                    state.pickaxeLevel++;
                    state.clickPower += 5;
                }
            }
        }
    ];

    FLOORS.forEach((f, idx) => {
        const isOpen = Boolean(state[f.openKey]);
        const prevOpen = idx === 0 ? true : Boolean(state[FLOORS[idx - 1].openKey]);
        const kushaCount = state[f.kushaKey];
        const kushaCost = getFloorKushaCost(f);

        items.push({
            title: isOpen ? `${f.shortName}鉱山 (済)` : `${f.shortName}鉱山 開放`,
            sub: isOpen ? "稼働中" : formatMoney(f.openCost),
            effect: `クリック${f.clickMult}倍`,
            cost: isOpen ? Infinity : f.openCost,
            disabled: isOpen || !prevOpen,
            color: isOpen ? "#2e7d32" : "#5c6bc0",
            action: () => {
                if (!isOpen && prevOpen && state.money >= f.openCost) {
                    state.money -= f.openCost;
                    state[f.openKey] = true;
                }
            }
        });

        items.push({
            title: `${f.shortName}クーシャ (${kushaCount})`,
            sub: formatMoney(kushaCost),
            effect: `放置 +$${f.kushaRate}/秒`,
            cost: kushaCost,
            disabled: !isOpen,
            color: "#ef6c00",
            action: () => {
                if (isOpen && state.money >= kushaCost) {
                    state.money -= kushaCost;
                    state[f.kushaKey]++;
                }
            }
        });
    });

    return items;
}

let upgradeBtnElements = [];

function initUpgradePanel() {
    upgradeListEl.innerHTML = "";
    upgradeBtnElements = [];
    const items = getUpgradeItems();

    items.forEach((_, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "upg-btn";
        btn.innerHTML = `
            <span class="upg-info">
                <span class="upg-title"></span>
                <span class="upg-sub"></span>
            </span>
            <span class="upg-cost"></span>
        `;
        btn.addEventListener("click", () => {
            const currentItems = getUpgradeItems();
            if (currentItems[idx]) {
                currentItems[idx].action();
                saveGame();
                updateUpgradePanel();
            }
        });
        upgradeListEl.appendChild(btn);
        upgradeBtnElements.push(btn);
    });
}

function updateUpgradePanel() {
    if (state.prospectCooldown > 0) {
        btnProspect.disabled = true;
        btnProspect.textContent = `💎 発掘中 (${Math.ceil(state.prospectCooldown)}s)`;
    } else {
        btnProspect.disabled = false;
        btnProspect.textContent = `💎 鉱脈発掘 (+${formatMoney(getProspectReward())})`;
    }

    if (currentMainScreen !== "play") return;

    reincarnationCountLabel.textContent = String(state.reincarnationCount);
    stardustLabel.textContent = String(state.stardust);

    const eligible = canReincarnate();
    btnReincarnate.classList.toggle("visible", eligible);
    if (eligible) {
        const reward = getReincarnationReward();
        btnReincarnate.textContent = `✨ 転生する（星屑 +${reward}）`;
    }

    const items = getUpgradeItems();
    items.forEach((item, idx) => {
        const btn = upgradeBtnElements[idx];
        if (!btn) return;
        const canAfford = !item.disabled && state.money >= item.cost;

        btn.disabled = item.disabled;
        btn.classList.toggle("affordable", canAfford);
        btn.style.backgroundColor = item.disabled ? "#263238" : (canAfford ? item.color : "#37474f");

        btn.querySelector(".upg-title").textContent = item.title;
        btn.querySelector(".upg-sub").textContent = item.effect;
        btn.querySelector(".upg-cost").textContent = item.sub;
    });
}

Pcanvas.addEventListener("pointerdown", (e) => {
    if (currentMainScreen !== "play") return;
    const rect = Pcanvas.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;

    const layerH = Pcanvas.height / FLOORS.length;
    const floorIdx = Math.min(FLOORS.length - 1, Math.max(0, Math.floor(py / layerH)));
    const f = FLOORS[floorIdx];

    if (!state[f.openKey]) return;

    const gain = Math.floor(state.clickPower * f.clickMult * getClickMultiplierFromRelics());
    state.money += gain;
    state.totalEarned += gain;
    state.clickEarned += gain;
    state.totalClicks += 1;
    addMineralForFloor(f, 1);
    floorShakes[floorIdx] = 7;
    popups.push({
        x: px,
        y: py - 8,
        text: `+${formatMoney(gain)}`,
        color: floorIdx >= 2 ? "#ffeb3b" : "#ffffff",
        life: 1.0
    });
});

// ==========================================
// 描画ループ & 統計更新
// ==========================================
function renderStatus() {
    Sctx.clearRect(0, 0, Scanvas.width, Scanvas.height);
    const midY = Scanvas.height / 2;
    const effectiveClick = Math.floor(state.clickPower * getClickMultiplierFromRelics());
    word(Sctx, `💰 ${formatMoney(state.money)}`, "#ffeb3b", 20, midY, 20, "left", "middle");
    word(Sctx, `放置 +${formatMoney(getIncomePerSec())}/秒`, "#37f6ad", Math.max(195, Scanvas.width * 0.32), midY, 15, "left", "middle");
    word(Sctx, `クリック +${formatMoney(effectiveClick)}`, "#90caf9", Math.max(345, Scanvas.width * 0.56), midY, 15, "left", "middle");
}

function renderPlay(dt) {
    if (currentMainScreen !== "play") return;

    const w = Pcanvas.width;
    const h = Pcanvas.height;
    const layerH = h / FLOORS.length;

    Pctx.clearRect(0, 0, w, h);

    FLOORS.forEach((f, idx) => {
        const y0 = idx * layerH;
        const grad = Pctx.createLinearGradient(0, y0, 0, y0 + layerH);
        grad.addColorStop(0, f.bgTop);
        grad.addColorStop(1, f.bgBottom);
        Pctx.fillStyle = grad;
        Pctx.fillRect(0, y0, w, layerH);

        if (idx > 0) {
            Pctx.fillStyle = "#37474f";
            Pctx.fillRect(0, y0 - 2, w, 4);
        }

        const isOpen = Boolean(state[f.openKey]);
        if (!isOpen) {
            const msg = idx === 0
                ? "右の「石鉱山 開放」を押してスタート！"
                : `${f.label}（ロック中：右から開放）`;
            word(Pctx, msg, f.lockedColor, w / 2, y0 + layerH / 2, 14, "center", "middle");
            return;
        }

        const shakeX = (Math.random() - 0.5) * floorShakes[idx];
        const shakeY = (Math.random() - 0.5) * floorShakes[idx];
        floorShakes[idx] = Math.max(0, floorShakes[idx] - dt * 40);

        word(Pctx, `${f.label}（クリック${f.clickMult}倍）`, f.titleColor, 14, y0 + 10, 13, "left", "top");

        const dir = idx % 2 === 0 ? 1 : -1;
        const rawCartX = ((animTime * (45 + idx * 10)) % (w + 100)) - 50;
        const cartX = dir === 1 ? rawCartX : (w - rawCartX);
        dpa(Pctx, cartSprite, cart_color, 3.5, cartX, y0 + layerH - 20);

        const rockX = w / 2 - 36 + shakeX;
        const rockY = y0 + layerH / 2 - 22 + shakeY;
        dpa(Pctx, f.sprite, f.palette, 6, rockX, rockY);

        if (f.badge) {
            word(Pctx, f.badge.text, f.badge.color, w / 2, y0 + layerH / 2 - 4, 12, "center", "middle");
        }

        const kCount = state[f.kushaKey];
        const showKusha = Math.min(kCount, 4);
        for (let i = 0; i < showKusha; i++) {
            const side = i % 2 === 0 ? -1 : 1;
            const rank = Math.floor(i / 2);
            const kx = w / 2 + side * (82 + rank * 50) - 15;
            const bob = Math.sin(animTime * (8 + idx) + i) * 3;
            dpa(Pctx, kushaSprite, kusha_color, 3.5, kx, y0 + layerH / 2 - 4 + bob);
        }
        if (kCount > 4) {
            word(Pctx, `+${kCount - 4}人`, "#ffeb3b", w - 14, y0 + 11, 12, "right", "top");
        }
    });

    for (let i = popups.length - 1; i >= 0; i--) {
        const p = popups[i];
        p.y -= dt * 45;
        p.life -= dt * 1.4;
        if (p.life <= 0) {
            popups.splice(i, 1);
            continue;
        }
        Pctx.save();
        Pctx.globalAlpha = p.life;
        word(Pctx, p.text, p.color, p.x, p.y, 17, "center", "middle");
        Pctx.restore();
    }
}

function updateStatsScreen() {
    if (currentMainScreen !== "stats") return;

    document.getElementById("stat-total-earned").textContent = formatMoney(state.totalEarned);
    document.getElementById("stat-total-clicks").textContent = `${state.totalClicks.toLocaleString()} 回`;
    document.getElementById("stat-click-earned").textContent = formatMoney(state.clickEarned);
    document.getElementById("stat-idle-earned").textContent = formatMoney(state.idleEarned);
    document.getElementById("stat-reincarnation-count").textContent = `${state.reincarnationCount} 回`;
    document.getElementById("stat-stardust").textContent = `${state.stardust} 星屑`;

    const sumPart = state.clickEarned + state.idleEarned;
    const clickPct = sumPart > 0 ? Math.round((state.clickEarned / sumPart) * 100) : 50;
    const idlePct = 100 - clickPct;

    document.getElementById("ratio-click-label").textContent = `作業 ${clickPct}%`;
    document.getElementById("ratio-idle-label").textContent = `放置 ${idlePct}%`;
    document.getElementById("ratio-click-bar").style.width = `${clickPct}%`;
    document.getElementById("ratio-idle-bar").style.width = `${idlePct}%`;

    for (let i = 0; i < FLOORS.length; i++) {
        document.getElementById(`stat-b${i + 1}-rate`).textContent = `+${formatMoney(getFloorRate(i))}/秒`;
    }
    document.getElementById("stat-pickaxe-lv").textContent = `Lv.${state.pickaxeLevel}`;

    const candidates = [getPickaxeCost()];
    FLOORS.forEach((f, idx) => {
        const prevOpen = idx === 0 ? true : Boolean(state[FLOORS[idx - 1].openKey]);
        if (!state[f.openKey] && prevOpen) candidates.push(f.openCost);
        if (state[f.openKey]) candidates.push(getFloorKushaCost(f));
    });
    const nextTarget = Math.min(...candidates);
    const diff = Math.max(0, Math.ceil(nextTarget - state.money));
    document.getElementById("stat-next-upgrade").textContent = diff === 0 ? "購入可能！" : `あと ${formatMoney(diff)}`;
}

// ==========================================
// メインループ
// ==========================================
initUpgradePanel();
initRelicTreeUI();
initManagerUI();
initMineralsScreen();
syncSettingsUI();
syncMenuLockState();
applyOfflineEarnings();
updateUpgradePanel();

let lastTime = performance.now();
let saveTimer = 0;
let mineralTickTimer = 0;
let autoTickTimer = 0;

function loop(now) {
    const dt = (now - lastTime) / 1000;
    lastTime = now;
    animTime += dt;

    if (state.prospectCooldown > 0) {
        state.prospectCooldown = Math.max(0, state.prospectCooldown - dt);
    }

    const passive = getIncomePerSec() * dt;
    if (passive > 0) {
        state.money += passive;
        state.totalEarned += passive;
        state.idleEarned += passive;
    }

    mineralTickTimer += dt;
    if (mineralTickTimer >= 1) {
        mineralTickTimer -= 1;
        FLOORS.forEach((f, idx) => {
            if (state[f.openKey] && state[f.kushaKey] > 0) {
                addMineralForFloor(f, Math.max(1, Math.floor(state[f.kushaKey] * 0.25)) * (idx + 1 > 3 ? 2 : 1));
            }
        });
    }

    autoTickTimer += dt;
    if (autoTickTimer >= 0.5) {
        autoTickTimer -= 0.5;
        runAutomationTick();
    }

    saveTimer += dt;
    if (saveTimer >= state.settings.saveIntervalSec) {
        saveGame();
        saveTimer = 0;
    }

    renderStatus();
    renderPlay(dt);
    updateUpgradePanel();
    updateRelicScreen();
    updateManagerScreen();
    updateMineralsScreen();
    updateStatsScreen();

    requestAnimationFrame(loop);
}

requestAnimationFrame(loop);