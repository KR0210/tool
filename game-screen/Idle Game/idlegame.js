// ==========================================
// Canvas 初期化・リサイズ対応
// ==========================================
const Scanvas = document.getElementById("status");
const Sctx = Scanvas.getContext("2d");

const Pcanvas = document.getElementById("play");
const Pctx = Pcanvas.getContext("2d");

const playLayout = document.getElementById("play-layout");
const upgradeListEl = document.getElementById("upgrade-list");
const relicCardsGridEl = document.getElementById("relic-cards-grid");

const btnReincarnate = document.getElementById("btn-reincarnate");
const reincarnationCountLabel = document.getElementById("reincarnation-count-label");
const stardustLabel = document.getElementById("stardust-label");

const screenRelics = document.getElementById("screen-relics");
const screenStats = document.getElementById("screen-stats");
const screenSettings = document.getElementById("screen-settings");

const sideMenu = document.getElementById("side-menu");
const menuToggleBtn = document.getElementById("menu-toggle-btn");

const sideBtnPlay = document.getElementById("side-btn-play");
const sideBtnRelics = document.getElementById("side-btn-relics");
const sideBtnStats = document.getElementById("side-btn-stats");
const sideBtnSettings = document.getElementById("side-btn-settings");

const backFromRelicsBtn = document.getElementById("back-from-relics");
const backFromStatsBtn = document.getElementById("back-from-stats");
const backFromSettingsBtn = document.getElementById("back-from-settings");

const offlineModal = document.getElementById("offline-modal");
const offlineTimeText = document.getElementById("offline-time-text");
const offlineRewardText = document.getElementById("offline-reward-text");
const claimOfflineBtn = document.getElementById("btn-claim-offline");

let currentMainScreen = "play";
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

function setMainScreen(screenName) {
    currentMainScreen = screenName;

    playLayout.classList.toggle("hidden", screenName !== "play");
    screenRelics.classList.toggle("active", screenName === "relics");
    screenStats.classList.toggle("active", screenName === "stats");
    screenSettings.classList.toggle("active", screenName === "settings");

    sideBtnPlay.classList.toggle("active", screenName === "play");
    sideBtnRelics.classList.toggle("active", screenName === "relics");
    sideBtnStats.classList.toggle("active", screenName === "stats");
    sideBtnSettings.classList.toggle("active", screenName === "settings");

    if (screenName === "play") {
        resizeCanvases();
        updateUpgradePanel();
    } else if (screenName === "relics") {
        updateRelicScreen();
    } else if (screenName === "stats") {
        updateStatsScreen();
    }
}

function toggleSideMenu() {
    isMenuOpen = !isMenuOpen;
    sideMenu.classList.toggle("open", isMenuOpen);
    menuToggleBtn.classList.toggle("active", isMenuOpen);
    resizeCanvases();
}

sideBtnPlay.addEventListener("click", () => setMainScreen("play"));
sideBtnRelics.addEventListener("click", () => setMainScreen("relics"));
sideBtnStats.addEventListener("click", () => setMainScreen("stats"));
sideBtnSettings.addEventListener("click", () => setMainScreen("settings"));

backFromRelicsBtn.addEventListener("click", () => setMainScreen("play"));
backFromStatsBtn.addEventListener("click", () => setMainScreen("play"));
backFromSettingsBtn.addEventListener("click", () => setMainScreen("play"));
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
// ゲーム状態 & セーブ機能
// ==========================================
const REINCARNATE_MIN_EARNED = 150000;
const REINCARNATE_REQUIRED_FLOOR_KEY = "rubyMineOpen";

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
    reincarnationCount: 0,
    stardust: 0,
    relicUpgrades: {
        clickLv: 0,
        idleLv: 0,
        startMoneyLv: 0
    },
    lastSaveTime: Date.now(),
    settings: {
        offlineEnabled: true,
        shortNumbers: false,
        saveIntervalSec: 5
    }
};

const savedRaw = JSON.parse(localStorage.getItem("mine_idle_save"));
let state = {
    ...defaultState,
    ...(savedRaw || {}),
    relicUpgrades: {
        ...defaultState.relicUpgrades,
        ...((savedRaw && savedRaw.relicUpgrades) || {})
    },
    settings: {
        ...defaultState.settings,
        ...((savedRaw && savedRaw.settings) || {})
    }
};

function formatMoney(num) {
    const n = Math.floor(num);
    if (!state.settings.shortNumbers) {
        return `$${n.toLocaleString()}`;
    }
    if (n >= 1e9) return `$${(n / 1e9).toFixed(2)}B`;
    if (n >= 1e6) return `$${(n / 1e6).toFixed(2)}M`;
    if (n >= 1e3) return `$${(n / 1e3).toFixed(1)}K`;
    return `$${n.toLocaleString()}`;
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
            relicUpgrades: { ...defaultState.relicUpgrades },
            settings: { ...defaultState.settings }
        };
        syncSettingsUI();
        saveGame();
        updateUpgradePanel();
        updateRelicScreen();
    }
}

function toggleSetting(key) {
    state.settings[key] = !state.settings[key];
    syncSettingsUI();
    saveGame();
    updateUpgradePanel();
    updateRelicScreen();
}

function changeSaveInterval(val) {
    state.settings.saveIntervalSec = Number(val) || 5;
    saveGame();
}

function syncSettingsUI() {
    const offBtn = document.getElementById("toggle-offline");
    offBtn.textContent = state.settings.offlineEnabled ? "ON" : "OFF";
    offBtn.classList.toggle("on", state.settings.offlineEnabled);

    const shortBtn = document.getElementById("toggle-short-num");
    shortBtn.textContent = state.settings.shortNumbers ? "ON" : "OFF";
    shortBtn.classList.toggle("on", state.settings.shortNumbers);

    document.getElementById("select-save-interval").value = String(state.settings.saveIntervalSec);
}

document.getElementById("toggle-offline").addEventListener("click", () => toggleSetting("offlineEnabled"));
document.getElementById("toggle-short-num").addEventListener("click", () => toggleSetting("shortNumbers"));
document.getElementById("select-save-interval").addEventListener("change", (e) => changeSaveInterval(e.target.value));
document.getElementById("btn-manual-save").addEventListener("click", manualSave);
document.getElementById("btn-reset-game").addEventListener("click", resetGame);

window.addEventListener("beforeunload", saveGame);

let popups = [];
let floorShakes = FLOORS.map(() => 0);
let animTime = 0;

// ==========================================
// 転生＆星屑倍率計算
// ==========================================
function getClickMultiplierFromRelics() {
    return 1 + state.relicUpgrades.clickLv * 0.35;
}

function getIdleMultiplierFromRelics() {
    return 1 + state.relicUpgrades.idleLv * 0.35;
}

function getStartingMoneyFromRelics() {
    return 150 + state.relicUpgrades.startMoneyLv * 500;
}

function canReincarnate() {
    return (
        state.totalEarned >= REINCARNATE_MIN_EARNED &&
        Boolean(state[REINCARNATE_REQUIRED_FLOOR_KEY])
    );
}

function getReincarnationReward() {
    if (!canReincarnate()) return 0;

    let highestFloorBonus = 0;
    FLOORS.forEach((f, idx) => {
        if (state[f.openKey]) highestFloorBonus = idx + 1;
    });

    const excessEarned = Math.max(0, state.totalEarned - REINCARNATE_MIN_EARNED);
    const earnedPart = Math.floor(Math.sqrt(excessEarned / 120000));
    return Math.max(1, earnedPart + highestFloorBonus);
}

function performReincarnate() {
    const gain = getReincarnationReward();
    if (!canReincarnate() || gain <= 0) return;

    const ok = confirm(
        `転生を実行しますか？\n現在の進行度と所持金をリセットし、星屑 +${gain} を獲得します（星屑強化は維持されます）。`
    );
    if (!ok) return;

    state.stardust += gain;
    state.reincarnationCount += 1;

    state.money = getStartingMoneyFromRelics();
    state.stoneMineOpen = false;
    state.ironMineOpen = false;
    state.goldMineOpen = false;
    state.diamondMineOpen = false;
    state.rubyMineOpen = false;
    state.mythrilMineOpen = false;
    state.clickPower = 5;
    state.kushaCount = 0;
    state.ironKushaCount = 0;
    state.goldKushaCount = 0;
    state.diamondKushaCount = 0;
    state.rubyKushaCount = 0;
    state.mythrilKushaCount = 0;
    state.pickaxeLevel = 1;

    saveGame();
    updateUpgradePanel();
    updateRelicScreen();
}

btnReincarnate.addEventListener("click", performReincarnate);

function getRelicUpgradeItems() {
    const clickCost = 2 + state.relicUpgrades.clickLv * 3;
    const idleCost = 2 + state.relicUpgrades.idleLv * 3;
    const startCost = 3 + state.relicUpgrades.startMoneyLv * 4;

    return [
        {
            title: "星辰のツルハシ",
            level: state.relicUpgrades.clickLv,
            desc: `クリック収入を恒久的に +35% 強化（現在 ×${getClickMultiplierFromRelics().toFixed(2)}）`,
            cost: clickCost,
            action: () => {
                if (state.stardust >= clickCost) {
                    state.stardust -= clickCost;
                    state.relicUpgrades.clickLv += 1;
                }
            }
        },
        {
            title: "古代の導管",
            level: state.relicUpgrades.idleLv,
            desc: `全階層の放置収入を恒久的に +35% 強化（現在 ×${getIdleMultiplierFromRelics().toFixed(2)}）`,
            cost: idleCost,
            action: () => {
                if (state.stardust >= idleCost) {
                    state.stardust -= idleCost;
                    state.relicUpgrades.idleLv += 1;
                }
            }
        },
        {
            title: "先駆の資金",
            level: state.relicUpgrades.startMoneyLv,
            desc: `転生直後の所持金を +$500 増加（現在 ${formatMoney(getStartingMoneyFromRelics())}）`,
            cost: startCost,
            action: () => {
                if (state.stardust >= startCost) {
                    state.stardust -= startCost;
                    state.relicUpgrades.startMoneyLv += 1;
                }
            }
        }
    ];
}

let relicCardElements = [];

function initRelicScreen() {
    relicCardsGridEl.innerHTML = "";
    relicCardElements = [];
    const items = getRelicUpgradeItems();

    items.forEach((_, idx) => {
        const card = document.createElement("div");
        card.className = "relic-card";
        card.innerHTML = `
            <div>
                <div class="relic-card-title"></div>
                <div class="relic-card-lv"></div>
                <div class="relic-card-desc"></div>
            </div>
            <button type="button" class="relic-buy-btn"></button>
        `;
        const btn = card.querySelector(".relic-buy-btn");
        btn.addEventListener("click", () => {
            const currentItems = getRelicUpgradeItems();
            if (currentItems[idx]) {
                currentItems[idx].action();
                saveGame();
                updateRelicScreen();
            }
        });
        relicCardsGridEl.appendChild(card);
        relicCardElements.push({ card, btn });
    });
}

function updateRelicScreen() {
    if (currentMainScreen !== "relics") return;

    document.getElementById("relic-stardust-val").textContent = `${state.stardust} ✦`;
    document.getElementById("relic-reincarnation-val").textContent = `${state.reincarnationCount} 回`;
    document.getElementById("relic-click-mult-val").textContent = `×${getClickMultiplierFromRelics().toFixed(2)}`;
    document.getElementById("relic-idle-mult-val").textContent = `×${getIdleMultiplierFromRelics().toFixed(2)}`;

    const items = getRelicUpgradeItems();
    items.forEach((item, idx) => {
        const ref = relicCardElements[idx];
        if (!ref) return;
        const canAfford = state.stardust >= item.cost;

        ref.card.classList.toggle("affordable", canAfford);
        ref.card.querySelector(".relic-card-title").textContent = item.title;
        ref.card.querySelector(".relic-card-lv").textContent = `Lv.${item.level}`;
        ref.card.querySelector(".relic-card-desc").textContent = item.desc;

        ref.btn.disabled = !canAfford;
        ref.btn.classList.toggle("affordable", canAfford);
        ref.btn.textContent = `強化する（${item.cost} 星屑）`;
    });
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
    word(Sctx, `放置 +${formatMoney(getIncomePerSec())}/秒`, "#37f6ad", Math.max(200, Scanvas.width * 0.34), midY, 15, "left", "middle");
    word(Sctx, `クリック +${formatMoney(effectiveClick)}`, "#90caf9", Math.max(355, Scanvas.width * 0.58), midY, 15, "left", "middle");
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
initRelicScreen();
syncSettingsUI();
applyOfflineEarnings();
updateUpgradePanel();

let lastTime = performance.now();
let saveTimer = 0;

function loop(now) {
    const dt = (now - lastTime) / 1000;
    lastTime = now;
    animTime += dt;

    const passive = getIncomePerSec() * dt;
    if (passive > 0) {
        state.money += passive;
        state.totalEarned += passive;
        state.idleEarned += passive;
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
    updateStatsScreen();

    requestAnimationFrame(loop);
}

requestAnimationFrame(loop);