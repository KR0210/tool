// メニューの枠とゲーム本体を作る

const Pcanvas = document.getElementById("play");
const Pctx = Pcanvas.getContext("2d");

const Ucanvas = document.getElementById("upgrade");
const Uctx = Ucanvas.getContext("2d");

const Scanvas = document.getElementById("status");
const Sctx = Scanvas.getContext("2d")

// 石
let stone_canopen = true

const stone_color = {
  0: null,
  1: "#ffffff",
  2: "#8d96a5",
  3: "#646e7d",
  4: "#434c59",
  5: "#252c37",
  6: "#000000"
};
const stone = [
  [0,0,0,0,0,0,0,0,0,0,0,0],
  [0,0,0,6,6,6,6,6,6,6,0,0],
  [0,0,6,1,1,2,2,3,3,5,6,0],
  [0,6,1,2,2,2,2,3,3,3,4,6],
  [6,1,2,2,2,2,3,3,3,3,4,6],
  [6,3,2,2,3,3,3,3,3,3,4,6],
  [6,3,3,3,3,3,3,3,3,4,5,6],
  [6,4,3,3,3,3,3,3,4,4,5,6],
  [0,6,4,4,3,3,3,4,4,5,5,6],
  [0,0,6,5,5,5,5,5,5,5,6,0],
  [0,0,0,6,6,6,6,6,6,6,0,0],
  [0,0,0,0,0,0,0,0,0,0,0,0],
];
//

// クーシャ（採掘者）
const Kusha_color = {
  0: null,      // 透明
  1: "#ffeb3b", // ヘルメット（黄色）
  2: "#fff9c4", // ライト（薄黄色）
  3: "#ffccbc", // 肌（薄ピンク）
  4: "#bf360c", // 体（濃オレンジ）
  5: "#795548", // ツルハシ柄（茶色）
  6: "#757575", // ツルハシ刃（グレー）
  7: "#000000"  // 目
};

const Kusha = [
  [0,0,1,1,1,1,0,0],
  [0,1,1,2,2,1,1,0],
  [0,1,1,1,1,1,1,0],
  [0,3,7,3,3,7,3,0],
  [6,6,3,3,3,3,3,6],
  [0,5,4,4,4,4,5,0],
  [0,5,4,4,4,4,5,0],
  [0,0,4,0,0,4,0,0],
];
//

function dpa(ctx, picture, color, size, x, y) {
    for (let row = 0; row < picture.length; row++) {
        for (let col = 0; col < picture[row].length; col++) {
            const c = color[picture[row][col]];
            if (c) {
                ctx.fillStyle = c;
                ctx.fillRect(
                    x + col * size,
                    y + row * size,
                    size, size
                );
            };
        };
    };
};

function dra(ctx, color, x, y, width, height, radius) {
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(x, y, width, height, radius);
    ctx.fillStyle = color;
    ctx.fill();
    ctx.restore();
};

function word(ctx, text, color, x, y, size, aline = "left", baseline = "top") {
    ctx.textAlign = aline;
    ctx.textBaseline = baseline;
    ctx.fillStyle = color;
    ctx.font = `${size}px "Zen Maru Gothic", sans-serif`;
    ctx.fillText(text, x, y);
};

function UpgradeButton(ctx, canvas, text, costtext, textcolor, size, color, x, offsetx, y, offsety, width, height, id) {
    dra(ctx, color, x, y, width, height, 10);
    
    const offSetX = offsetx;
    const offSetY = offsety;
    const costOffSetY = 18

    word(ctx, text, textcolor, x + offSetX, y + offSetY, size, "center", "middle")
    word(ctx, `$${costtext}`, textcolor, x + offSetX, y + offSetY + costOffSetY, size + 5, "center", "middle")

    
    canvas.addEventListener("pointerdown", (e) => {
        const rect = canvas.getBoundingClientRect();

        const point_x = e.clientX - rect.left;
        const point_y = e.clientY - rect.top;

        if (point_x >= x && point_y >= y &&
            point_x <= x + width && point_y <= y + height
        ) {
            Mine(id)
            };
        }
    );
};

function Mine(set) {
    const rect = Pcanvas.getBoundingClientRect();

    if (stone_canopen) {
        Pctx.save()
        Pctx.strokeStyle = "#ffffff"; // 線の色
        Pctx.lineWidth = 5;

        const offset = set * 10

        Pctx.beginPath();
        Pctx.moveTo(rect.left * 0.99, 80 + offset);
        Pctx.lineTo(rect.right, 80 + offset);
        Pctx.stroke();
        
        for (let i=0; i<=2; i++) {
            dpa(Pctx, stone, stone_color, 5, rect.right - 700 + i*20, offset+20)
        };
        stone_canopen = false
    };
};

function MenuRendering() {
    word(Uctx, "buy/upgrade", "#5dc3ff", 30, 10, 20);
    UpgradeButton(Uctx, Ucanvas, `石の鉱山`, 10, "#ffffff", 15, "#959595", 20, 90, 50, 10, 180, 40, 0);
};

function StatusRendering() {
    word(Sctx, `$ 100`, "#ececec", 20, 7, 20)
};



MenuRendering();
StatusRendering();