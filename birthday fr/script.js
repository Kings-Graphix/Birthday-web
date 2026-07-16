// ==========================
// Background Music Controls
// ==========================
const music = document.getElementById("music");
const playBtn = document.getElementById("playBtn");

playBtn.addEventListener("click", () => {
    if (music.paused) {
        music.play();
        playBtn.innerHTML = "⏸ Pause Music";
    } else {
        music.pause();
        playBtn.innerHTML = "🎵 Play Music";
    }
});

// ==========================
// Floating Hearts
// ==========================
function createHeart() {
    const heart = document.createElement("div");

    heart.innerHTML = "❤️";
    heart.classList.add("heart");

    heart.style.left = Math.random() * window.innerWidth + "px";
    heart.style.fontSize = (20 + Math.random() * 25) + "px";
    heart.style.animationDuration = (5 + Math.random() * 4) + "s";

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 9000);
}

setInterval(createHeart, 600);

// ==========================
// Floating Balloons
// ==========================
const balloons = ["🎈","🎉","🎊"];

function createBalloon(){

    const balloon = document.createElement("div");

    balloon.classList.add("balloon");

    balloon.innerHTML =
        balloons[Math.floor(Math.random()*balloons.length)];

    balloon.style.left =
        Math.random()*window.innerWidth+"px";

    balloon.style.fontSize =
        (30+Math.random()*25)+"px";

    balloon.style.animationDuration =
        (8+Math.random()*4)+"s";

    document.body.appendChild(balloon);

    setTimeout(()=>{
        balloon.remove();
    },12000);

}

setInterval(createBalloon,800);

// ==========================
// Birthday Fireworks
// ==========================

function fireworks(){

    const firework=document.createElement("div");

    firework.classList.add("firework");

    firework.innerHTML="✨";

    firework.style.left=Math.random()*window.innerWidth+"px";
    firework.style.top=Math.random()*window.innerHeight+"px";

    firework.style.fontSize=(40+Math.random()*40)+"px";

    document.body.appendChild(firework);

    setTimeout(()=>{
        firework.remove();
    },1000);

}

setInterval(fireworks,500);

// =============================
// Live Clock
// =============================

function updateClock(){

const today=new Date();

document.getElementById("clock").innerHTML=

today.toLocaleString();

}

setInterval(updateClock,1000);

updateClock();

// =============================
// Gift Surprise
// =============================

const gift=document.getElementById("giftBox");

const message=document.getElementById("giftMessage");

gift.onclick=function(){

gift.innerHTML="❤️";

message.innerHTML=

"Happy Birthday Daddy Mi!<br><br>I love you so much. Thank you for being the best father anyone could ever ask for. May God continue to bless and protect you every day of your life. ❤️";

}