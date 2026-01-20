import Player from "./Player";
// import Platform from "./Platform";
// import DePlatform from "./DePlatform";
import { worldWidth , platforms , death } from "./World";
import { createCamera } from "./Camera";

export function startGame(ctx, canvas) {
  const gravity = 0.5;
  const player = new Player();
  const camera = createCamera(canvas , worldWidth)

  const keys = {};

  window.addEventListener("keydown", e => (keys[e.code] = true));
  window.addEventListener("keyup", e => (keys[e.code] = false));

  function update() {
    player.velocityX = 0;

    if (keys["ArrowRight"]) player.velocityX = player.speed;
    if (keys["ArrowLeft"]) player.velocityX = -player.speed;
    if (keys["ShiftLeft"] && keys["ArrowRight"])  {
      player.velocityX = + player.dash;
    }
    if (player.onGround) {
      player.jumpCount = 0;
    }

    if (keys["ShiftLeft"] && keys["ArrowLeft"])  {
      player.velocityX = - player.dash;
    }
    if (keys["Space"] && !player.jumpPressed && player.jumpCount < player.maxJumps) {
      player.velocityY = -player.jumpForce;
      player.jumpCount++;
      player.jumpPressed = true;
    }
    if (!keys["Space"]) {
      player.jumpPressed = false;
    }

    player.update(gravity, platforms,death);
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    platforms.forEach(p => p.draw(ctx,camera.x));
    death.forEach(d =>d.draw(ctx,camera.x));
    player.draw(ctx,camera.x);
  }

  function gameLoop() {
    update();
    draw();
    requestAnimationFrame(gameLoop);
  }

  gameLoop();
}
