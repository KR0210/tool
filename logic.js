const typinggame_btn = document.getElementById("typinggame-btn")
const maininggame_btn = document.getElementById("maininggame-btn")

typinggame_btn.addEventListener("click", () => {
    window.location.href = "game-screen/Typing Game/typing_game.html"
})

maininggame_btn.addEventListener("click", () => {
    window.location.href = "game-screen/Idle Game/idle_game.html"
})