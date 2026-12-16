import * as THREE from "three";

export class SceneManager {
  constructor(canvas) {
    this.canvas = canvas;
    this.scene = new THREE.Scene();

    // Camera Setup
    this.camera = new THREE.PerspectiveCamera(
      45,
      window.innerWidth / window.innerHeight,
      0.1,
      100,
    );
    this.camera.position.set(0, 0, 6);

    // Renderer Setup (alpha: true ဖြစ်မှ အနောက်က 2D layer မြင်ရမည်)
    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      alpha: true,
      antialias: true,
    });
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    this.setupLights();
    this.createPlaceholderLogo();
    this.handleResize();
  }

  setupLights() {
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
    this.scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0x60a5fa, 2.5);
    dirLight.position.set(5, 5, 5);
    this.scene.add(dirLight);
  }

  createPlaceholderLogo() {
    // Blender မှ logo.glb မရသေးခင် အစမ်းပြမည့် 3D Object
    const geometry = new THREE.BoxGeometry(1.5, 1.5, 1.5);
    const material = new THREE.MeshStandardMaterial({
      color: 0x3b82f6,
      metalness: 0.7,
      roughness: 0.2,
    });
    this.placeholderMesh = new THREE.Mesh(geometry, material);
    this.placeholderMesh.position.set(1.2, 0, 0); // ညာဘက်ခြမ်းတွင် ထားရန်
    this.scene.add(this.placeholderMesh);
  }

  handleResize() {
    window.addEventListener("resize", () => {
      this.camera.aspect = window.innerWidth / window.innerHeight;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(window.innerWidth, window.innerHeight);
    });
  }

  update() {
    if (this.placeholderMesh) {
      this.placeholderMesh.rotation.y += 0.008;
      this.placeholderMesh.rotation.x += 0.003;
    }
    this.renderer.render(this.scene, this.camera);
  }
}
