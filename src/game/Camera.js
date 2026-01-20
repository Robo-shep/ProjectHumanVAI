export function createCamera(canvas, worldWidth) {
  return {
    x: 0,
    y: 0,
    width: canvas.width,
    height: canvas.height,

    follow(player) {
      this.x = player.x + this.width / 2 + player.width / 2;

      // LEFT boundary only
      if (this.x < 0) this.x = 0;


    }
  };
}
