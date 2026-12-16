import gsap from "gsap";
import { SceneManager } from "./3d/SceneManager.js";

// 1. Initialize 3D Scene
const canvas = document.querySelector("#webgl-canvas");
const sceneManager = new SceneManager(canvas);

// 2. Hero Entrance Animation (GSAP)
gsap.from(".hero-content > *", {
  y: 30,
  opacity: 0,
  duration: 1,
  stagger: 0.2,
  ease: "power3.out",
});

// 3. Button Click Interaction Test
const startBtn = document.querySelector("#start-btn");
startBtn.addEventListener("click", () => {
  gsap.to(sceneManager.camera.position, {
    z: 2.5,
    duration: 1.5,
    ease: "power2.inOut",
  });
});

// 4. Animation Loop
function animate() {
  requestAnimationFrame(animate);
  sceneManager.update();
}
animate();
