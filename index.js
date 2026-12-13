let homeScoreEl = document.getElementById("home-score")
let guestScoreEl = document.getElementById("guest-score")
let homeScore = 0 
let guestScore = 0

function addHome1(){
    homeScore += 1
    homeScoreEl.innerText = homeScore
}
function addHome2(){
  homeScore += 2
  homeScoreEl.innerText = homeScore
  
}
function addHome3(){
  homeScore += 3
  homeScoreEl.innerText = homeScore
  
}

function addGuest1(){
  guestScore += 1
  guestScoreEl.innerText = guestScore
}

function addGuest2(){
  guestScore += 2
  guestScoreEl.innerText = guestScore
  
}
function addGuest3(){
  guestScore += 3
  guestScoreEl.innerText = guestScore
  
}

function newGame(){
  homeScoreEl.innerText = 0
  guestScoreEl.innerText = 0  
}