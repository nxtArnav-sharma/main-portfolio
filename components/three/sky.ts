import * as T from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";

const fragmentShader = `
varying vec2 v;
uniform sampler2D clouds,moon,dawn,ice;
uniform float ratio,progress,time;
uniform vec2 mouse;
float noise(vec2 x){return fract(52.982*fract(dot(x,vec2(.06711,.00583))));}
void main(){
  vec2 p=(v-.5)*vec2(ratio,1.);
  float d=length(p);
  float m=distance(p,mouse);
  vec2 uv=p+.012*mouse+.003*sin(70.*m-time*3.)*exp(-7.*m)*(p-mouse)*10.;
  float k=length(uv);
  vec2 sky=uv/max(1.,ratio)*(.84-.16*min(progress,1.))+.5;
  float cloud=texture2D(clouds,sky).g;
  float a=.072+pow(cloud,2.)*.64;
  a*=.38+.62*smoothstep(.04,.46,d);
  vec2 orb=ratio<.86 ? (uv-vec2(0.,.265))/.31 : (uv+vec2(.22*ratio,.0))/min(.54+.16*progress,.42*ratio);
  float r=length(orb);
  vec3 normal=vec3(orb*2.,sqrt(max(0.,1.-4.*r*r)));
  float light=max(0.,dot(normal,normalize(vec3(-.8,.58,.3))));
  float b=.055+.085*cloud+.08*exp(-5.*abs(r-.5));
  vec2 lunar=vec2(atan(normal.x,normal.z)/6.283+.55+.03*progress,asin(clamp(normal.y,-1.,1.))/3.142+.5);
  float rock=texture2D(moon,lunar).g;
  b=mix(b,rock*(.145+light*1.38),1.-smoothstep(.495,.50,r));
  float c=texture2D(dawn,uv/vec2(max(1.,ratio),max(1.,ratio)*2.16)+vec2(.5,.47-.22*(progress-2.))).g*.34;
  vec2 snow=mat2(.72,.31,-.31,.72)*uv+vec2(.46,.16+.09*sin(time*.18));
  float crystal=texture2D(ice,snow).g;
  float e=.044+.27*cloud+.095*crystal*smoothstep(.15,.68,d);
  float f=mix(a,b,1.-smoothstep(-.14,.14,d+ .22-progress*1.55));
  f=mix(f,c,1.-smoothstep(-.18,.18,p.y+.27*p.x+.89-(progress-1.)*1.85));
  f=mix(f,e,1.-smoothstep(-.1,.1,k+.16-(progress-2.)*1.6+.024*sin(47.*k-12.*progress)));
  f*=1.-.68*smoothstep(.23,.78,length(v-.5));
  f+=.043*(noise(gl_FragCoord.xy)-.5);
  gl_FragColor=vec4(vec3(f)*vec3(1.,.995,1.01),1.);
}`;

export async function mount(canvas: HTMLCanvasElement, signal: AbortSignal) {
  const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
  const textures = new T.TextureLoader();
  const [maps, models] = await Promise.all([
    Promise.all(
      [0, 1, 2, 3].map((i) => textures.loadAsync("/sky/" + i + ".webp")),
    ),
    Promise.all(
      ["goose-vortex", "goose-low", "owl"].map((id) =>
        loader.loadAsync("/sky/" + id + ".glb"),
      ),
    ),
  ]);
  if (signal.aborted) return;
  const renderer = new T.WebGLRenderer({ canvas, antialias: true });
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(50, 1, 0.1, 100);
  camera.position.z = 10;
  const pointer = new T.Vector2(),
    mouse = new T.Vector2();
  maps.forEach((map) => {
    map.wrapS = map.wrapT = T.MirroredRepeatWrapping;
  });
  const time = { value: 0 },
    progress = { value: 0 },
    ratio = { value: 1 };
  const sky = new T.Mesh(
    new T.PlaneGeometry(2, 2),
    new T.ShaderMaterial({
      uniforms: {
        time,
        progress,
        ratio,
        mouse: { value: mouse },
        clouds: { value: maps[0] },
        moon: { value: maps[1] },
        dawn: { value: maps[2] },
        ice: { value: maps[3] },
      },
      depthWrite: false,
      depthTest: false,
      vertexShader:
        "varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",
      fragmentShader,
    }),
  );
  sky.renderOrder = -10;
  scene.add(sky, new T.HemisphereLight(0xffffff, 0xaba8aa, 1.35));
  const sun = new T.DirectionalLight(0xffffff, 2);
  sun.position.set(-5, 8, 3);
  scene.add(sun);
  const mobile = innerWidth < 744;
  const flocks = models.map(({ scene: group }, i) => {
    group.updateMatrixWorld();
    const bird = group.children[0] as T.Mesh<
      T.BufferGeometry,
      T.MeshStandardMaterial
    >;
    const geo = bird.geometry;
    for (const [key, attr] of Object.entries(geo.attributes)) {
      const data = new Float32Array(attr.count * attr.itemSize);
      for (let n = 0; n < data.length; n++)
        data[n] = attr.getComponent(
          Math.floor(n / attr.itemSize),
          n % attr.itemSize,
        );
      geo.setAttribute(key, new T.BufferAttribute(data, attr.itemSize));
    }
    geo.applyMatrix4(bird.matrixWorld);
    if (i === 2) {
      geo.rotateX(Math.PI / 2);
      geo.rotateY(Math.PI / 2);
    }
    geo.center();
    const scale = 1 / geo.boundingBox!.getSize(new T.Vector3()).z;
    geo.scale(scale, scale, scale);
    geo.computeVertexNormals();
    const count = [mobile ? 390 : 940, 12, 3][i];
    const mat = new T.MeshLambertMaterial({
      map: bird.material.map,
      side: T.DoubleSide,
      color: i === 0 ? 0x202022 : 0x555456,
      emissive: 0x0e0d0f,
    });
    mat.onBeforeCompile = (s) => {
      s.uniforms.uTime = time;
      s.vertexShader =
        "uniform float uTime;\n" +
        s.vertexShader.replace(
          "#include <begin_vertex>",
          `
        vec3 transformed=position;
        float phase=float(gl_InstanceID)*13.31;
        float tip=pow(min(1.,abs(position.z)*2.),1.5);
        float flap=sin(uTime*(4.+2.*fract(phase))+phase);
        transformed.y+=.19*tip*flap;
        transformed.z*=1.-.1*tip*abs(flap);
      `,
        );
    };
    const mesh = new T.InstancedMesh(geo, mat, count);
    mesh.frustumCulled = false;
    scene.add(mesh);
    bird.material.dispose();
    return mesh;
  });
  // Seeded polar coordinates keep the initial composition stable across visits.
  let seed = 18;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const orbits = Array.from({ length: flocks[0].count }, () => {
    const angle = random() * Math.PI * 2;
    const radius =
      0.32 +
      random() ** 1.45 * 0.41 +
      0.046 * Math.sin(angle * 4) +
      0.036 * Math.cos(angle * 7);
    return {
      angle,
      radius,
      z: random() * 7 - 4,
      tilt: random() - 0.5,
      size: 0.009 + random() ** 4 * 0.052,
    };
  });
  const object = new T.Object3D();
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const sections = ["home", "about", "works", "contact"].map((id) =>
    document.getElementById(id)!,
  );
  let stops: number[] = [];
  function resize() {
    const w = canvas.clientWidth,
      h = canvas.clientHeight;
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5, 1750 / w));
    renderer.setSize(w, h, false);
    ratio.value = camera.aspect = w / h;
    camera.updateProjectionMatrix();
    stops = sections.map((node) => node.offsetTop);
  }
  const observer = new ResizeObserver(() => {
    resize();
    wake();
  });
  sections.forEach((node) => observer.observe(node));
  observer.observe(canvas);
  resize();
  let frame = 0,
    last = 0;
  function render(now: number) {
    frame = 0;
    const still = motion.matches || canvas.dataset.paused === "true";
    if (!still) frame = requestAnimationFrame(render);
    if (now - last < 32 && last && !still) return;
    time.value += still ? 0 : Math.min(0.08, (now - last) / 1000);
    last = now;
    if (!still) mouse.lerp(pointer, 0.065);
    const t = time.value;
    let scroll = 0;
    for (let i = 1; i < 4; i++) {
      const delta = (scrollY - stops[i]) / canvas.clientHeight;
      scroll += T.MathUtils.smoothstep(delta, -0.94, -0.05);
    }
    progress.value = scroll;
    const aspect = camera.aspect;
    flocks.forEach((mesh, j) => {
      const fade = [
        1 - T.MathUtils.smoothstep(scroll, 0.12, 0.84),
        1 - T.MathUtils.smoothstep(scroll, 2.1, 2.85),
        T.MathUtils.smoothstep(scroll, 2.35, 3),
      ][j];
      mesh.visible = fade > 0;
      if (!mesh.visible) return;
      for (let i = 0; i < mesh.count; i++) {
        let x, y, z, size, angle, tilt;
        if (j === 0) {
          const o = orbits[i];
          angle = o.angle + t * (0.027 + 0.002 * o.z) + 0.54 * scroll;
          const r =
            (o.radius + 0.018 * Math.sin(angle * 8 + t * 0.23)) *
            (1 + 0.59 * scroll);
          x = Math.cos(angle) * r;
          y = Math.sin(angle) * r * 0.92;
          if (aspect < 0.86) {
            y += 0.07 * Math.sign(y);
            x *= 1.28;
          }
          z = o.z;
          size = o.size;
          tilt = o.tilt;
        } else {
          angle = i * 2.4 + 0.16 + t * 0.042 + scroll * 0.74;
          x = 0.422 * Math.cos(angle);
          y = 0.374 * Math.sin(angle);
          z = 4;
          size = j === 2 ? 0.35 : 0.083 + 0.135 * (i % 4 === 0 ? 1 : 0.1);
          tilt = 0.32 * Math.sin(i * 4 + t * 0.36);
        }
        const h = (10 - z) * 0.9326;
        object.position.set(
          (x * aspect + mouse.x * 0.006 * z) * h,
          (y + mouse.y * 0.006 * z) * h,
          z,
        );
        object.rotation.set(
          1.36 + tilt,
          0.32 * Math.sin(i),
          Math.atan2(Math.cos(angle), -Math.sin(angle) * aspect),
          "ZYX",
        );
        object.scale.setScalar(size * h * fade * Math.min(1, aspect + 0.2));
        object.updateMatrix();
        mesh.setMatrixAt(i, object.matrix);
      }
      mesh.instanceMatrix.needsUpdate = true;
    });
    renderer.render(scene, camera);
    canvas.classList.add("ready");
  }
  const move = (e: PointerEvent) => {
    if (!motion.matches && e.pointerType === "mouse")
      pointer.set(
        (e.clientX / innerWidth - 0.5) * camera.aspect,
        0.5 - e.clientY / innerHeight,
      );
  };
  const wake = () => {
    if (!frame) frame = requestAnimationFrame(render);
  };
  window.addEventListener("pointermove", move, { signal });
  window.addEventListener("scroll", wake, { signal });
  window.addEventListener("resize", wake, { signal });
  motion.addEventListener("change", wake, { signal });
  canvas.addEventListener("play", wake, { signal });
  wake();
  signal.addEventListener("abort", () => {
    cancelAnimationFrame(frame);
    observer.disconnect();
    flocks.forEach((m) => {
      m.geometry.dispose();
      m.material.map?.dispose();
      m.material.dispose();
      m.dispose();
    });
    maps.forEach((m) => m.dispose());
    sky.geometry.dispose();
    sky.material.dispose();
    renderer.dispose();
  });
}
