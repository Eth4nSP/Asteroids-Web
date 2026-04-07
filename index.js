const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

let angulo = 0;
let naveX = canvas.width / 2;
let naveY = canvas.height / 2;

let balas = [];

//movimiento
document.addEventListener("keydown", function(event) {

    if (event.key === "a" || event.key === "A") {
        angulo -= 0.1;
    }

    if (event.key === "d" || event.key === "D") {
        angulo += 0.1;
    }

});

//nave
function dibujarNave(x, y, angulo) {

    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angulo);

    ctx.beginPath();
    ctx.moveTo(0, -20);
    ctx.lineTo(-15, 15);
    ctx.lineTo(15, 15);
    ctx.closePath();

    ctx.strokeStyle = "white";
    ctx.stroke();

    ctx.restore();
}

function loop() {
    ctx.fillStyle = "black";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    dibujarNave(naveX, naveY, angulo);

    requestAnimationFrame(loop);
}

loop();