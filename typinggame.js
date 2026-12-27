// レベル別設定（制限時間と問題リスト）
const LEVEL_CONFIGS = {
    easy: {
        label: '初級',
        time: 40,
        questions: [
            { jp: 'ねこ', kana: 'ねこ' },
            { jp: 'りんご', kana: 'りんご' },
            { jp: 'みず', kana: 'みず' },
            { jp: 'そら', kana: 'そら' },
            { jp: 'あさごはん', kana: 'あさごはん' },
            { jp: 'ありがとう', kana: 'ありがとう' },
            { jp: 'おはよう', kana: 'おはよう' },
            { jp: 'たのしい', kana: 'たのしい' },
            { jp: 'でんしゃ', kana: 'でんしゃ' },
            { jp: 'つくえ', kana: 'つくえ' },
        ]
    },
    normal: {
        label: '中級',
        time: 30,
        questions: [
            { jp: 'おはようございます', kana: 'おはようございます' },
            { jp: '今日はいい天気ですね', kana: 'きょうはいいてんきですね' },
            { jp: 'プログラミングを学ぶ', kana: 'ぷろぐらみんぐをまなぶ' },
            { jp: 'キーボードでタイピング', kana: 'きーぼーどでたいぴんぐ' },
            { jp: 'おいしいコーヒーを飲む', kana: 'おいしいこーひーをのむ' },
            { jp: '新しいアイデアを形にする', kana: 'あたらしいあいであをかたちにする' },
            { jp: '音楽を聴きながら休憩', kana: 'おんがくをききながらきゅうけい' },
            { jp: '少しずつ毎日続ける', kana: 'すこしずつまいにつづける' },
            { jp: 'パソコンの画面を見る', kana: 'ぱそこんのがめんをみる' },
            { jp: '楽しくゲームを作る', kana: 'たのしくげーむをつくる' }
        ]
    },
    hard: {
        label: '上級',
        time: 25,
        questions: [
            { jp: '効率的なアルゴリズムを考える', kana: 'こうりつてきなあるごりずむをかんがえる' },
            { jp: '集中力を切らさずに最後までやり抜く', kana: 'しゅうちゅうりょくをきらさずにさいごまでやりぬく' },
            { jp: '季節の変わり目は体調管理に気をつける', kana: 'きせつのかわりめはたいちょうかんりにきをつける' },
            { jp: '複雑な仕様をわかりやすく整理する', kana: 'ふくざつなしようをわかりやすくせいりする' },
            { jp: '週末は図書館で静かに読書をする', kana: 'しゅうまつはとしょかんでしずかにどくしょをする' },
            { jp: '正確なタッチタイピングで素早く入力する', kana: 'せいかくなたちたいぴんぐですばやくにゅうりょくする' },
            { jp: '小さな改善を積み重ねて品質を高める', kana: 'ちいさなか改善をつみかさねてひんしつをたかめる' },
            { jp: '未知の課題にも挑戦して成長につなげる', kana: 'みちのかだいにもちょうせんしてせいちょうにつなげる' }
        ].map((item) => ({
            ...item,
            kana: item.kana.replace('か改善', 'かいぜん')
        }))
    }
};

// ひらがな（1〜2文字）に対応するローマ字候補
const ROMAJI_MAP = {
    'あ': ['a'], 'い': ['i', 'yi'], 'う': ['u', 'wu', 'whu'], 'え': ['e'], 'お': ['o'],
    'か': ['ka', 'ca'], 'き': ['ki'], 'く': ['ku', 'cu', 'qu'], 'け': ['ke'], 'こ': ['ko', 'co'],
    'さ': ['sa'], 'し': ['shi', 'si', 'ci'], 'す': ['su'], 'せ': ['se', 'ce'], 'そ': ['so'],
    'た': ['ta'], 'ち': ['chi', 'ti'], 'つ': ['tsu', 'tu'], 'て': ['te'], 'と': ['to'],
    'な': ['na'], 'に': ['ni'], 'ぬ': ['nu'], 'ね': ['ne'], 'の': ['no'],
    'は': ['ha'], 'ひ': ['hi'], 'ふ': ['fu', 'hu'], 'へ': ['he'], 'ほ': ['ho'],
    'ま': ['ma'], 'み': ['mi'], 'む': ['mu'], 'め': ['me'], 'も': ['mo'],
    'や': ['ya'], 'ゆ': ['yu'], 'よ': ['yo'],
    'ら': ['ra'], 'り': ['ri'], 'る': ['ru'], 'れ': ['re'], 'ろ': ['ro'],
    'わ': ['wa'], 'ゐ': ['wi'], 'ゑ': ['we'], 'を': ['wo'], 'ん': ['nn', 'n\'', 'xn'],
    'が': ['ga'], 'ぎ': ['gi'], 'ぐ': ['gu'], 'げ': ['ge'], 'ご': ['go'],
    'ざ': ['za'], 'じ': ['ji', 'zi'], 'ず': ['zu'], 'ぜ': ['ze'], 'ぞ': ['zo'],
    'だ': ['da'], 'ぢ': ['di'], 'づ': ['du'], 'で': ['de'], 'ど': ['do'],
    'ば': ['ba'], 'び': ['bi'], 'ぶ': ['bu'], 'べ': ['be'], 'ぼ': ['bo'],
    'ぱ': ['pa'], 'ぴ': ['pi'], 'ぷ': ['pu'], 'ぺ': ['pe'], 'ぽ': ['po'],
    'ゔ': ['vu'],

    // 拗音（きゃ・しゃ・ちゃ など）
    'きゃ': ['kya'], 'きぃ': ['kyi'], 'きゅ': ['kyu'], 'きぇ': ['kye'], 'きょ': ['kyo'],
    'しゃ': ['sha', 'sya'], 'しぃ': ['syi'], 'しゅ': ['shu', 'syu'], 'しぇ': ['she', 'sye'], 'しょ': ['sho', 'syo'],
    'ちゃ': ['cha', 'tya', 'cya'], 'ちぃ': ['tyi', 'cyi'], 'ちゅ': ['chu', 'tyu', 'cyu'], 'ちぇ': ['che', 'tye', 'cye'], 'ちょ': ['cho', 'tyo', 'cyo'],
    'にゃ': ['nya'], 'にぃ': ['nyi'], 'にゅ': ['nyu'], 'にぇ': ['nye'], 'にょ': ['nyo'],
    'ひゃ': ['hya'], 'ひぃ': ['hyi'], 'ひゅ': ['hyu'], 'ひぇ': ['hye'], 'ひょ': ['hyo'],
    'みゃ': ['mya'], 'みぃ': ['myi'], 'みゅ': ['myu'], 'みぇ': ['mye'], 'みょ': ['myo'],
    'りゃ': ['rya'], 'りぃ': ['ryi'], 'りゅ': ['ryu'], 'りぇ': ['rye'], 'りょ': ['ryo'],
    'ぎゃ': ['gya'], 'ぎぃ': ['gyi'], 'ぎゅ': ['gyu'], 'ぎぇ': ['gye'], 'ぎょ': ['gyo'],
    'じゃ': ['ja', 'jya', 'zya'], 'じぃ': ['jyi', 'zyi'], 'じゅ': ['ju', 'jyu', 'zyu'], 'じぇ': ['je', 'jye', 'zye'], 'じょ': ['jo', 'jyo', 'zyo'],
    'ぢゃ': ['dya'], 'ぢぃ': ['dyi'], 'ぢゅ': ['dyu'], 'ぢぇ': ['dye'], 'ぢょ': ['dyo'],
    'びゃ': ['bya'], 'びぃ': ['byi'], 'びゅ': ['byu'], 'びぇ': ['bye'], 'びょ': ['byo'],
    'ぴゃ': ['pya'], 'ぴぃ': ['pyi'], 'ぴゅ': ['pyu'], 'ぴぇ': ['pye'], 'ぴょ': ['pyo'],

    // 外来音など
    'ふぁ': ['fa', 'fwa'], 'ふぃ': ['fi', 'fwi'], 'ふぇ': ['fe', 'fwe'], 'ふぉ': ['fo', 'fwo'],
    'てぃ': ['thi'], 'でぃ': ['dhi'], 'とぅ': ['twu'], 'どぅ': ['dwu'],
    'うぃ': ['wi'], 'うぇ': ['we'], 'うぉ': ['who'],
    'ヴぁ': ['va'], 'ヴぃ': ['vi'], 'ヴぇ': ['ve'], 'ヴぉ': ['vo'], 'ヴゅ': ['vyu'],

    // 記号・伸ばし棒・スペース
    'ー': ['-'],
    '、': [','],
    '。': ['.'],
    '！': ['!'],
    '？': ['?'],
    ' ': [' ']
};

// HTML要素の取得
const levelBtns = document.querySelectorAll('.level-btn');
const timerEl = document.getElementById('timer');
const scoreEl = document.getElementById('score');
const missEl = document.getElementById('miss');
const japaneseEl = document.getElementById('japanese-display');
const kanaEl = document.getElementById('kana-display');
const typedEl = document.getElementById('typed');
const untypedEl = document.getElementById('untyped');
const wordDisplayEl = document.getElementById('word-display');
const messageEl = document.getElementById('message');
const startBtn = document.getElementById('start-btn');

// ゲーム状態
let currentLevel = 'normal';
let timeLeft = LEVEL_CONFIGS[currentLevel].time;
let score = 0;
let miss = 0;
let isPlaying = false;
let timerId = null;

let currentKana = '';
let kanaIndex = 0;
let currentPrefix = '';
let typedRomaji = '';

// レベルボタンの有効/無効切り替え
function setLevelButtonsDisabled(disabled) {
    levelBtns.forEach((btn) => {
        btn.disabled = disabled;
    });
}

// レベル選択時の処理
function selectLevel(level) {
    if (isPlaying || !LEVEL_CONFIGS[level]) return;

    currentLevel = level;
    const config = LEVEL_CONFIGS[currentLevel];

    levelBtns.forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.level === currentLevel);
    });

    timeLeft = config.time;
    timerEl.textContent = timeLeft;
    score = 0;
    miss = 0;
    scoreEl.textContent = score;
    missEl.textContent = miss;

    japaneseEl.textContent = 'レベルを選んでスタートを押してください';
    kanaEl.textContent = '';
    typedEl.textContent = '';
    untypedEl.textContent = '';
    messageEl.textContent = `現在のレベル: ${config.label}（制限時間 ${config.time}秒）`;
}

// 次のひらがなユニットのローマ字候補を取得
function getNextOptions() {
    if (kanaIndex >= currentKana.length) return [];

    if (currentKana[kanaIndex] === 'っ') {
        const nextKanaInfo = peekKanaUnit(kanaIndex + 1);
        if (nextKanaInfo) {
            const options = [];
            nextKanaInfo.romajiList.forEach((r) => {
                const firstChar = r[0];
                if (!'aiueon'.includes(firstChar)) {
                    options.push({
                        romaji: firstChar,
                        consumeKana: 1,
                        nextPrefix: ''
                    });
                }
            });
            ['ltu', 'xtu'].forEach((sokuon) => {
                options.push({
                    romaji: sokuon,
                    consumeKana: 1,
                    nextPrefix: ''
                });
            });
            return options;
        }
        return [
            { romaji: 'ltu', consumeKana: 1, nextPrefix: '' },
            { romaji: 'xtu', consumeKana: 1, nextPrefix: '' }
        ];
    }

    if (currentKana[kanaIndex] === 'ん') {
        const nextChar = currentKana[kanaIndex + 1] || '';
        const options = [
            { romaji: 'nn', consumeKana: 1, nextPrefix: '' },
            { romaji: 'n\'', consumeKana: 1, nextPrefix: '' },
            { romaji: 'xn', consumeKana: 1, nextPrefix: '' }
        ];
        const blockedNext = ['あ', 'い', 'う', 'え', 'お', 'な', 'に', 'ぬ', 'ね', 'の', 'や', 'ゆ', 'よ', 'ん', ''];
        if (!blockedNext.includes(nextChar)) {
            options.push({ romaji: 'n', consumeKana: 1, nextPrefix: '' });
        }
        return options;
    }

    const unit = peekKanaUnit(kanaIndex);
    return unit.romajiList.map((r) => ({
        romaji: r,
        consumeKana: unit.length,
        nextPrefix: ''
    }));
}

function peekKanaUnit(index) {
    if (index >= currentKana.length) return null;
    const twoChars = currentKana.slice(index, index + 2);
    if (ROMAJI_MAP[twoChars]) {
        return { length: 2, romajiList: ROMAJI_MAP[twoChars] };
    }
    const oneChar = currentKana[index];
    if (ROMAJI_MAP[oneChar]) {
        return { length: 1, romajiList: ROMAJI_MAP[oneChar] };
    }
    return { length: 1, romajiList: [oneChar] };
}

function getRemainingRomajiGuide() {
    let guide = '';
    let idx = kanaIndex;
    let prefix = currentPrefix;

    while (idx < currentKana.length) {
        if (currentKana[idx] === 'っ') {
            const nextUnit = peekKanaUnit(idx + 1);
            const fallback = nextUnit && nextUnit.romajiList[0] && !'aiueon'.includes(nextUnit.romajiList[0][0])
                ? nextUnit.romajiList[0][0]
                : 'ltu';
            guide += fallback.startsWith(prefix) ? fallback.slice(prefix.length) : fallback;
            prefix = '';
            idx += 1;
            continue;
        }

        if (currentKana[idx] === 'ん') {
            const nextChar = currentKana[idx + 1] || '';
            const blockedNext = ['あ', 'い', 'う', 'え', 'お', 'な', 'に', 'ぬ', 'ね', 'の', 'や', 'ゆ', 'よ', 'ん', ''];
            const target = !blockedNext.includes(nextChar) ? 'n' : 'nn';
            guide += target.startsWith(prefix) ? target.slice(prefix.length) : target;
            prefix = '';
            idx += 1;
            continue;
        }

        const unit = peekKanaUnit(idx);
        const primary = unit.romajiList[0];
        if (prefix && primary.startsWith(prefix)) {
            guide += primary.slice(prefix.length);
        } else {
            guide += primary;
        }
        prefix = '';
        idx += unit.length;
    }

    return guide;
}

function updateDisplay() {
    typedEl.textContent = typedRomaji;
    untypedEl.textContent = getRemainingRomajiGuide();
}

function setNextQuestion() {
    const questions = LEVEL_CONFIGS[currentLevel].questions;
    const randomIndex = Math.floor(Math.random() * questions.length);
    const q = questions[randomIndex];

    japaneseEl.textContent = q.jp;
    kanaEl.textContent = q.kana;
    currentKana = q.kana;
    kanaIndex = 0;
    currentPrefix = '';
    typedRomaji = '';

    updateDisplay();
}

function startGame() {
    const config = LEVEL_CONFIGS[currentLevel];
    isPlaying = true;
    timeLeft = config.time;
    score = 0;
    miss = 0;

    setLevelButtonsDisabled(true);
    timerEl.textContent = timeLeft;
    scoreEl.textContent = score;
    missEl.textContent = miss;
    messageEl.textContent = `【${config.label}】表示された日本語をローマ字で入力してください！`;
    startBtn.classList.add('hidden');

    setNextQuestion();

    timerId = setInterval(() => {
        timeLeft--;
        timerEl.textContent = timeLeft;

        if (timeLeft <= 0) {
            endGame();
        }
    }, 1000);
}

function endGame() {
    const config = LEVEL_CONFIGS[currentLevel];
    isPlaying = false;
    clearInterval(timerId);
    setLevelButtonsDisabled(false);

    japaneseEl.textContent = 'おつかれさまでした！';
    kanaEl.textContent = '';
    typedEl.textContent = '';
    untypedEl.textContent = 'Finish!';
    messageEl.textContent = `【${config.label}】終了！ スコア: ${score}問クリア / ミス: ${miss}回`;
    startBtn.textContent = 'もう一度プレイ';
    startBtn.classList.remove('hidden');
}

window.addEventListener('keydown', (e) => {
    if (!isPlaying) return;
    if (e.key.length !== 1) return;

    const inputChar = e.key.toLowerCase();
    const candidateInput = currentPrefix + inputChar;
    const options = getNextOptions();

    const matchingOptions = options.filter((opt) => opt.romaji.startsWith(candidateInput));

    if (matchingOptions.length > 0) {
        typedRomaji += inputChar;

        const exactMatch = matchingOptions.find((opt) => opt.romaji === candidateInput);

        if (exactMatch) {
            kanaIndex += exactMatch.consumeKana;
            currentPrefix = '';

            if (kanaIndex >= currentKana.length) {
                score++;
                scoreEl.textContent = score;
                setNextQuestion();
                return;
            }
        } else {
            currentPrefix = candidateInput;
        }

        updateDisplay();
    } else {
        miss++;
        missEl.textContent = miss;

        wordDisplayEl.classList.remove('flash-miss');
        void wordDisplayEl.offsetWidth;
        wordDisplayEl.classList.add('flash-miss');
    }
});

levelBtns.forEach((btn) => {
    btn.addEventListener('click', () => selectLevel(btn.dataset.level));
});

startBtn.addEventListener('click', startGame);
selectLevel(currentLevel);