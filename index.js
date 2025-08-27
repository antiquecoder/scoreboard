let homeCount = document.getElementById("home-score")

let homecount = 0
function homeadd1point(){
    homecount += 1
    homeCount.textContent =  homecount
}

function homeadd2point(){
    homecount += 2
    homeCount.textContent =  homecount
}


function homeadd3point(){
    homecount += 3
   homeCount.textContent =  homecount
}
let guestCount =  document.getElementById("guest-score")
let guestcount = 0

function guestadd1point(){
    guestcount += 1
    guestCount.textContent =  guestcount
}

function guestadd2point(){
    guestcount += 2
    guestCount.textContent =  guestcount
}


function guestadd3point(){
    guestcount += 3
    guestCount.textContent =  guestcount
}