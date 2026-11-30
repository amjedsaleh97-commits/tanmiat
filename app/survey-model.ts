import {
  AmbientLight, BoxGeometry, Color, CylinderGeometry, DirectionalLight, Group, Mesh,
  MeshStandardMaterial, PerspectiveCamera, Scene, SRGBColorSpace, Vector3, WebGLRenderer
} from 'three';

export function mountInstrument(host: HTMLDivElement) {
  const renderer = new WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' });
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.5));
  host.append(renderer.domElement);
  const scene = new Scene();
  const camera = new PerspectiveCamera(34, 1, .1, 40);
  const pivot = new Group();
  scene.add(pivot);
  const amber = new MeshStandardMaterial({ color: '#d69532', roughness: .36 });
  const rubber = new MeshStandardMaterial({ color: '#202a27', roughness: .7 });
  const alloy = new MeshStandardMaterial({ color: '#a4aba0', metalness: .62, roughness: .32 });
  const glass = new MeshStandardMaterial({ color: '#669c92', metalness: .45, roughness: .2 });
  const materials = [amber,rubber,alloy,glass];
  const geometries: (BoxGeometry|CylinderGeometry)[] = [];
  function part(geometry: BoxGeometry|CylinderGeometry, material: MeshStandardMaterial, x: number, y: number, z: number) {
    geometries.push(geometry);
    const mesh = new Mesh(geometry,material);
    mesh.position.set(x,y,z);
    pivot.add(mesh);
    return mesh;
  }
  function rod(a: Vector3, b: Vector3, radius: number, material: MeshStandardMaterial) {
    const center = a.clone().add(b).multiplyScalar(.5);
    const leg = part(new CylinderGeometry(radius,radius,a.distanceTo(b),12),material,center.x,center.y,center.z);
    leg.quaternion.setFromUnitVectors(new Vector3(0,1,0),b.clone().sub(a).normalize());
  }
  for (let i=0;i<3;i++) {
    const angle = i*Math.PI*2/3;
    const x = Math.cos(angle), z = Math.sin(angle);
    rod(new Vector3(x*.22,1.39,z*.22),new Vector3(x*.64,.42,z*.64),.055,amber);
    rod(new Vector3(x*.61,.48,z*.61),new Vector3(x*.82,.03,z*.82),.032,alloy);
  }
  part(new CylinderGeometry(.3,.31,.1,24),rubber,0,1.43,0);
  part(new CylinderGeometry(.23,.23,.17,24),alloy,0,1.55,0);
  part(new BoxGeometry(.53,.54,.38),amber,0,1.89,0);
  part(new BoxGeometry(.32,.13,.405),rubber,0,1.72,0);
  part(new BoxGeometry(.22,.067,.016),glass,0,1.735,.207);
  part(new BoxGeometry(.35,.075,.19),rubber,0,2.24,0);
  for (const side of [-1,1]) part(new BoxGeometry(.053,.13,.16),rubber,side*.147,2.17,0);
  const eyepiece = part(new CylinderGeometry(.147,.147,.29,32),rubber,0,1.99,.1);
  eyepiece.rotation.x = Math.PI/2;
  const lens = part(new CylinderGeometry(.102,.102,.014,32),glass,0,1.99,.252);
  lens.rotation.x = Math.PI/2;
  scene.add(new AmbientLight(0xe4eadb,1.75));
  const key = new DirectionalLight(new Color('#ffe6b0'),2.75);
  key.position.set(-3,6,4);
  scene.add(key);
  const rim = new DirectionalLight(new Color('#accfc2'),1.1);
  rim.position.set(4,2,-3);
  scene.add(rim);
  let angle = 0;
  function draw() {
    const width = host.clientWidth;
    const height = host.clientHeight;
    if (!width || !height) return;
    camera.aspect = width/height;
    camera.updateProjectionMatrix();
    const radians = (angle+24)*Math.PI/180;
    camera.position.set(4.6*Math.sin(radians),2.6,4.6*Math.cos(radians));
    camera.lookAt(0,1.08,0);
    renderer.setSize(width,height,false);
    renderer.render(scene,camera);
  }
  const observer = new ResizeObserver(draw);
  observer.observe(host);
  draw();
  return {
    setAngle(degrees: number) { angle = degrees; draw(); },
    dispose() { observer.disconnect(); geometries.forEach(g=>g.dispose()); materials.forEach(m=>m.dispose()); renderer.dispose(); renderer.domElement.remove(); }
  };
}
