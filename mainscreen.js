const password = ["2","0","1","2","0","2","1","0"]
let pushedword = [];

window.addEventListener("keydown", (k) => {
    if (k.key === "Enter") {
        if (pushedword.join("") === password.join("")) {
            pushedword = []
            window.location.href = "game-screen/GameScreen.html"
        };
        return
    };
    
    if (k.key === "Backspace") {
        pushedword = [];
        return
    };

    pushedword.push(k.key);
})