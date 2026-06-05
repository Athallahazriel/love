// ==========================
// MEMBUAT HATI DARI TULISAN
// ==========================

const heart =
document.getElementById("heart");

const text =
"I LOVE YOU ACEL";

for(let t=0;t<Math.PI*2;t+=0.04){

    const x =
    16*Math.pow(Math.sin(t),3);

    const y =
    13*Math.cos(t)
    -5*Math.cos(2*t)
    -2*Math.cos(3*t)
    -Math.cos(4*t);

    const span =
    document.createElement("span");

    span.className =
    "love";

    span.innerText =
    text;

    span.style.left =
    `${x*18+350}px`;

    span.style.top =
    `${-y*18+320}px`;

    span.style.animationDelay =
    `${Math.random()*2}s`;

    heart.appendChild(span);
}


// ==========================
// BACKGROUND BINTANG
// ==========================

const canvas =
document.getElementById("stars");

const ctx =
canvas.getContext("2d");

canvas.width =
window.innerWidth;

canvas.height =
window.innerHeight;

let stars = [];

for(let i=0;i<300;i++){

    stars.push({

        x:Math.random()*canvas.width,
        y:Math.random()*canvas.height,

        size:Math.random()*2,

        speed:
        0.2 + Math.random()*0.6

    });

}

function animateStars(){

    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );

    ctx.fillStyle = "white";

    stars.forEach(star=>{

        ctx.beginPath();

        ctx.arc(
            star.x,
            star.y,
            star.size,
            0,
            Math.PI*2
        );

        ctx.fill();

        star.y += star.speed;

        if(star.y > canvas.height){

            star.y = 0;
            star.x = Math.random()*canvas.width;

        }

    });

    requestAnimationFrame(
        animateStars
    );

}

animateStars();

window.addEventListener(
"resize",
()=>{

    canvas.width =
    window.innerWidth;

    canvas.height =
    window.innerHeight;

});