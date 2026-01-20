import Platform from "./Platform";
import DePlatform from "./DePlatform";

export const worldWidth = 5000;

export const platforms = [
  new Platform(0, 400, 5000, 40),
  new Platform(200, 280, 120, 20),
  new Platform(400, 220, 120, 20),
];

export const death = [
  new DePlatform(0, 440, 1000, 50)
]