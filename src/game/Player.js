export default class Player {
  constructor() {
    this.x = 50;
    this.y = 300;
    this.width = 40;
    this.height = 40;
    this.velocityX = 0;
    this.velocityY = 0;
    this.speed = 2;
    this.jumpForce = 12;
    this.onGround = false;
    this.dash = 7;
    this.maxJumps = 2;     // 1 = normal jump, 2 = double jump
    this.jumpCount = 0;
    this.jumpPressed = false;

  }

update(gravity, platforms, death ) {
  /* ---------- HORIZONTAL MOVEMENT ---------- */
  this.x += this.velocityX;
  if(this.x<0){
    this.x = 0;
  }
  platforms.forEach(platform => {
    const verticalOverlap =
      this.y + this.height > platform.y &&
      this.y < platform.y + platform.height;

    // Hit wall from LEFT
    if (
      this.velocityX > 0 &&
      this.x + this.width > platform.x &&
      this.x < platform.x &&
      verticalOverlap
    ) {
      this.x = platform.x - this.width;
    }

    // Hit wall from RIGHT
    if (
      this.velocityX < 0 &&
      this.x < platform.x + platform.width &&
      this.x + this.width > platform.x + platform.width &&
      verticalOverlap
    ) {
      this.x = platform.x + platform.width;
    }
  });

  /* ---------- VERTICAL MOVEMENT ---------- */
  if (!this.onGround) {
    this.velocityY += gravity;
  }

  this.y += this.velocityY;
  this.onGround = false;

  platforms.forEach(platform => {
    const horizontalOverlap =
      this.x + this.width > platform.x &&
      this.x < platform.x + platform.width;

    // LAND on platform
    if (
      horizontalOverlap &&
      this.velocityY >= 0 &&
      this.y + this.height <= platform.y &&
      this.y + this.height + this.velocityY >= platform.y
    ) {
      this.y = platform.y - this.height;
      this.velocityY = 0;
      this.onGround = true;
    }

    // HIT underside (head bump)
    if (
      horizontalOverlap &&
      this.velocityY < 0 &&
      this.y >= platform.y + platform.height &&
      this.y + this.velocityY <= platform.y + platform.height
    ) {
      this.y = platform.y + platform.height;
      this.velocityY = 0;
    }
  });

  death.forEach(death =>{
    if (
      this.y + this.height > death.y &&
      this.y < death.y + death.height &&
      this.x + this.width > death.x &&
      this.x < death.x + death.width
    ){
      this.y = 300;
      this.x = 50;
    }
  });
}

  draw(ctx,camera) {
    ctx.fillStyle = "red";
    ctx.fillRect(this.x - camera, this.y, this.width, this.height);
  }
}
