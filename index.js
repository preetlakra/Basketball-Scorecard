const scoreEls = {
    home: document.getElementById("home-score"),
    guest: document.getElementById("guest-score")
}
const scores = { home: 0, guest: 0 }

function render() {
    scoreEls.home.innerText = scores.home
    scoreEls.guest.innerText = scores.guest
}

document.querySelectorAll("button[data-team]").forEach(function (button) {
    button.addEventListener("click", function () {
        scores[button.dataset.team] += Number(button.dataset.points)
        render()
    })
})

document.getElementById("new-game").addEventListener("click", function () {
    scores.home = 0
    scores.guest = 0
    render()
})
