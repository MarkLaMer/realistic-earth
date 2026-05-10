import * as THREE from "three";
import { OrbitControls } from 'jsm/controls/OrbitControls.js';
import getStarfield from "./src/getStarField.js";
import { getFresnelMat } from "./src/getFresnelMat.js";
import { getEarthMat } from "./src/getEarthMat.js";
import { createSun } from "./src/getSun.js";


const w = window.innerWidth;
const h = window.innerHeight;
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, w / h, 0.1, 1000);
camera.position.z = 5;
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(w, h);
document.body.appendChild(renderer.domElement);

const controls = new OrbitControls(camera, renderer.domElement);
controls.minDistance = 1.5;
controls.maxDistance = 10;

const earthGroup = new THREE.Group();
earthGroup.rotation.z = -23.4 * Math.PI /180; //axial tilt
scene.add(earthGroup);
const loader = new THREE.TextureLoader();
const geometry = new THREE.IcosahedronGeometry(1, 16);

const sunDirection = new THREE.Vector3(-2, 0.5, 2).normalize();
const material = getEarthMat(loader, sunDirection);
const earthMesh = new THREE.Mesh(geometry, material);
earthGroup.add(earthMesh);

const cloudsMat = new THREE.MeshStandardMaterial({
    map: loader.load("./textures/04_earthcloudmap.jpg"),
    transparent: true,
    opacity: 0.8,
    blending: THREE.AdditiveBlending,
});
const cloudsMesh = new THREE.Mesh(geometry, cloudsMat);
cloudsMesh.scale.setScalar(1.003);
earthGroup.add(cloudsMesh);

const fresnelMat = getFresnelMat();
const glowMesh = new THREE.Mesh(geometry, fresnelMat);
glowMesh.scale.setScalar(1.01);
earthGroup.add(glowMesh);

const stars = getStarfield({numStars: 2000});
scene.add(stars);

const sunLight = new THREE.DirectionalLight(0xffffff);
sunLight.position.set(-2, 0.5, 2);
scene.add(sunLight);

const sun = createSun();
sun.position.copy(sunDirection).multiplyScalar(80);
scene.add(sun);


function animate() {
  requestAnimationFrame(animate);

  earthMesh.rotation.y += 0.0002;
  cloudsMesh.rotation.y += 0.00025;
  glowMesh.rotation.y += 0.0002;
  sun.tick();
  renderer.render(scene, camera);
}

animate();
