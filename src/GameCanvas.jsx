import { useEffect, useRef } from "react";
import { startGame } from "./game/GameLoop";

export default function GameCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    startGame(ctx, canvas);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      width = {1500}
      height={1000}
      style={{ border: "2px solid black", background: "#87CEEB" }}
    />
  );
}
