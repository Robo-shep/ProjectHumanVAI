

export default class Camera{
  constructor(){
    this.x = 0
    this.y = 0 
    this.width = 1500
    this.hieght = 1000
    }
    follow(player){
      this.x = player.x - this.width /2 + player.width;

      if (this.x < 0) this.x = 0;
      
      if (this.x >5000) this.x = 5000 
  }
}