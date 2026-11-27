import {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  Group,
  IcosahedronGeometry,
  Line,
  LineBasicMaterial,
  LineSegments,
  PerspectiveCamera,
  Points,
  PointsMaterial,
  Scene,
  WebGLRenderer,
  WireframeGeometry,
} from "three";

export function createEngine(host: HTMLElement, artwork: HTMLElement) {
  let renderer: WebGLRenderer;
  try {
    renderer = new WebGLRenderer({ alpha: true, antialias: false, powerPreference: "low-power" });
  } catch {
    return undefined;
  }
  const lite =
    (navigator.hardwareConcurrency || 4) <= 4 || matchMedia("(max-width: 650px)").matches;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, lite ? 1 : 1.4));
  renderer.domElement.className = "engine-canvas";
  artwork.append(renderer.domElement);
  const scene = new Scene();
  const camera = new PerspectiveCamera(38, 1, 0.1, 30);
  camera.position.z = 8.5;
  const orbits = new Group();
  scene.add(orbits);
  const trails = new LineBasicMaterial({ color: 0x3f8bff, transparent: true, opacity: 0.24 });
  const sparks = new PointsMaterial({
    color: 0x7cabff,
    size: 0.044,
    transparent: true,
    opacity: 0.76,
  });
  const geometries: BufferGeometry[] = [];
  const facets = new IcosahedronGeometry(1.08, lite ? 1 : 2);
  const wireframe = new WireframeGeometry(facets);
  const coreMaterial = new LineBasicMaterial({
    color: 0x398bff,
    transparent: true,
    opacity: 0.13,
    blending: AdditiveBlending,
  });
  const core = new LineSegments(wireframe, coreMaterial);
  facets.dispose();
  geometries.push(wireframe);
  orbits.add(core);
  for (let ring = 0; ring < (lite ? 2 : 3); ring++) {
    const orbit = new Group();
    orbit.rotation.set(0.6 + ring * 0.27, -0.48 + ring * 0.3, 0.68 + ring * 0.86);
    const radius = 2.04 + ring * 0.17;
    const arc = (length: number, offset: number, sweep: number) => {
      const positions: number[] = [];
      for (let i = 0; i < length; i++) {
        const angle = offset + (i * sweep) / (length - 1);
        positions.push(Math.cos(angle) * radius, Math.sin(angle) * radius, 0);
      }
      const geometry = new BufferGeometry().setAttribute(
        "position",
        new BufferAttribute(new Float32Array(positions), 3),
      );
      geometries.push(geometry);
      return geometry;
    };
    orbit.add(new Line(arc(64, ring, Math.PI * 1.66), trails));
    const points = new Points(arc(lite ? 5 : 13, ring, Math.PI * 1.8), sparks);
    orbit.add(points);
    orbits.add(orbit);
  }
  let x = 0,
    y = 0,
    smoothX = 0,
    smoothY = 0;
  let active = false,
    raf = 0,
    lastFrame = 0;
  const point = (event: PointerEvent) => {
    if (event.pointerType === "touch") return;
    const rect = host.getBoundingClientRect();
    x = (event.clientX - rect.left) / rect.width - 0.5;
    y = (event.clientY - rect.top) / rect.height - 0.5;
  };
  const reset = () => {
    x = 0;
    y = 0;
  };
  const size = () => {
    const { clientWidth: width, clientHeight: height } = artwork;
    if (!width || !height) return;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  };
  size();
  const resize = new ResizeObserver(size);
  resize.observe(artwork);
  host.addEventListener("pointermove", point);
  host.addEventListener("pointerleave", reset);
  const frame = (time: number) => {
    raf = requestAnimationFrame(frame);
    const ms = time - lastFrame;
    if (ms < (lite ? 31 : 22)) return;
    lastFrame = time;
    smoothX += (x - smoothX) * 0.1;
    smoothY += (y - smoothY) * 0.1;
    orbits.rotation.y = smoothX * 0.45;
    orbits.rotation.x = -smoothY * 0.4;
    core.rotation.y += Math.min(ms, 50) * 0.00019;
    core.rotation.x += Math.min(ms, 50) * 0.00013;
    orbits.children.slice(1).forEach((orbit, index) => {
      orbit.children[1].rotation.z += Math.min(ms, 50) * (index % 2 ? 0.00022 : -0.00025);
    });
    artwork.style.transform = `perspective(750px) rotateX(${-smoothY * 9}deg) rotateY(${smoothX * 11}deg)`;
    renderer.render(scene, camera);
  };
  const setActive = (next: boolean) => {
    if (active === next) return;
    active = next;
    renderer.domElement.hidden = !active;
    if (active) raf = requestAnimationFrame(frame);
    else {
      cancelAnimationFrame(raf);
      artwork.style.transform = "";
    }
  };
  const lost = () => setActive(false);
  renderer.domElement.addEventListener("webglcontextlost", lost);
  return {
    setActive,
    dispose() {
      setActive(false);
      resize.disconnect();
      host.removeEventListener("pointermove", point);
      host.removeEventListener("pointerleave", reset);
      renderer.domElement.removeEventListener("webglcontextlost", lost);
      geometries.forEach((geometry) => geometry.dispose());
      trails.dispose();
      sparks.dispose();
      coreMaterial.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    },
  };
}
