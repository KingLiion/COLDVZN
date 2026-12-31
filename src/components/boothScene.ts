import {
  Box3, DirectionalLight, Group, HemisphereLight, Mesh, MeshBasicMaterial,
  MeshStandardMaterial, PerspectiveCamera, Scene, Texture, Vector3, WebGLRenderer,
} from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

export async function createBooth(canvas: HTMLCanvasElement, signal: AbortSignal) {
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true });
  const scene = new Scene();
  const camera = new PerspectiveCamera(25, 1, 0.1, 30);
  const pivot = new Group();
  const wire = new MeshBasicMaterial({ color: 0x7ddaff, wireframe: true });
  const materials = new Map<Mesh, MeshStandardMaterial>();

  function dispose() {
    for (const [mesh, material] of materials) {
      mesh.geometry.dispose();
      for (const value of Object.values(material)) {
        if (value instanceof Texture) value.dispose();
      }
      material.dispose();
    }
    wire.dispose();
    renderer.dispose();
  }

  try {
    const response = await fetch('/assets/Telefonzelle.glb', { signal });
    if (!response.ok) throw new Error('Telefonzelle.glb konnte nicht geladen werden.');
    const gltf = await new GLTFLoader().parseAsync(await response.arrayBuffer(), '');
    const model = gltf.scene;
    model.traverse(child => {
      if (child instanceof Mesh) materials.set(child, child.material);
    });
    signal.throwIfAborted();

    // The exported mesh has its origin at the base. Center it before rotating.
    const bounds = new Box3().setFromObject(model);
    model.position.sub(bounds.getCenter(new Vector3()));
    pivot.add(model);
    scene.add(pivot, new HemisphereLight(0xe6f4ff, 0x97a4b8, 1.75));
    const key = new DirectionalLight(0xfff1de, 2.25);
    const rim = new DirectionalLight(0x87dfff, 4.5);
    const fill = new DirectionalLight(0xc5efff, 0.8);
    key.position.set(-4, 6, 3);
    rim.position.set(3, 3, -4);
    fill.position.set(4, 1, 2);
    scene.add(key, rim, fill);

    let height = 0;
    let scale = 1;
    function resize() {
      const { clientWidth: width, clientHeight } = canvas;
      height = canvas.parentElement!.clientHeight;
      if (!width || !height) return;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(width, clientHeight, false);
      scale = Math.min(1, width / height / 0.58);
      camera.position.set(0, 0.32, 6.4 / scale);
      camera.setViewOffset(width, height, 0, 0, width, clientHeight);
      camera.lookAt(0, 0, 0);
    }

    function draw(angle: number, wireframe: boolean, zoom: number) {
      if (!camera.view || !height) return;
      // Extend the view above the booth and keep its feet on the ring during a small zoom.
      camera.zoom = zoom;
      camera.view.offsetY = canvas.offsetTop + height * (.42 * (Math.min(zoom, 1.15) * scale - 1));
      camera.updateProjectionMatrix();
      pivot.rotation.y = angle;
      for (const [mesh, material] of materials) mesh.material = wireframe ? wire : material;
      renderer.render(scene, camera);
    }

    return { resize, draw, dispose };
  } catch (error) {
    dispose();
    throw error;
  }
}
