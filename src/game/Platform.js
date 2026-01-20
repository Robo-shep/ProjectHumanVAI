export default class Platform {
  constructor(x, y, width, height) {
    this.x = x;
    this.y = y;
    this.width = width;
    this.height = height;
  }

  draw(ctx,camera) {
    ctx.fillStyle = "green";
    ctx.fillRect(this.x - camera, this.y , this.width, this.height);
  }
}

