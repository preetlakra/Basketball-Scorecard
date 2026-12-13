const teams = ["home", "guest"]
const scores = loadScores()
const history = []
const undoBtn = document.getElementById("undo")

function loadScores() {
    try {
        const saved = JSON.parse(localStorage.getItem("scores"))
        if (saved && Number.isFinite(saved.home) && Number.isFinite(saved.guest)) {
            return saved
        }
    } catch (error) {}
    return { home: 0, guest: 0 }
}

function saveScores() {
    try {
        localStorage.setItem("scores", JSON.stringify(scores))
    } catch (error) {}
}

function buzz() {
    if (navigator.vibrate) navigator.vibrate(15)
}

// Restart a CSS animation, even if it is already running
function replay(el, className) {
    el.classList.remove(className)
    void el.offsetWidth
    el.classList.add(className)
}

// Show a "+2" that floats up out of the score panel
function floatPoints(team, points) {
    const box = document.querySelector(`#${team} .score-box`)
    if (!box) return
    const tag = document.createElement("span")
    tag.className = "float"
    tag.textContent = "+" + points
    box.append(tag)
    tag.addEventListener("animationend", function () {
        tag.remove()
    })
}

function render() {
    teams.forEach(function (team) {
        document.getElementById(team + "-score").textContent = scores[team]
        const other = team === "home" ? "guest" : "home"
        const panel = document.getElementById(team)
        if (panel) panel.classList.toggle("leading", scores[team] > scores[other])
    })
    if (undoBtn) undoBtn.disabled = history.length === 0
    saveScores()
}

function remember() {
    history.push({ home: scores.home, guest: scores.guest })
}

document.querySelectorAll("button[data-team]").forEach(function (button) {
    button.addEventListener("click", function () {
        const team = button.dataset.team
        const points = Number(button.dataset.points)
        remember()
        scores[team] += points
        render()
        replay(document.getElementById(team + "-score"), "bump")
        floatPoints(team, points)
        buzz()
    })
})

undoBtn?.addEventListener("click", function () {
    const last = history.pop()
    if (!last) return
    teams.forEach(function (team) {
        if (scores[team] !== last[team]) {
            scores[team] = last[team]
            replay(document.getElementById(team + "-score"), "drop")
        }
    })
    render()
    buzz()
})

document.getElementById("new-game").addEventListener("click", function () {
    if (scores.home === 0 && scores.guest === 0) return
    remember()
    scores.home = 0
    scores.guest = 0
    render()
    teams.forEach(function (team) {
        replay(document.getElementById(team + "-score"), "drop")
    })
    buzz()
})

render()
