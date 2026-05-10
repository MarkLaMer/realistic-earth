import * as THREE from "three";

const innerVertexShader = `
varying vec2 vUv;

void main() {
    vUv = uv;
    vec4 mvPosition = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0);
    mvPosition.xy += position.xy * 30.0;
    gl_Position = projectionMatrix * mvPosition;
}
`;

const outerVertexShader = `
varying vec2 vUv;

void main() {
    vUv = uv;
    vec4 mvPosition = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0);
    mvPosition.xy += position.xy * 70.0;
    gl_Position = projectionMatrix * mvPosition;
}
`;

const innerFragmentShader = `
uniform float time;
varying vec2 vUv;

void main() {
    vec2 uv = vUv - 0.5;
    float dist = length(uv);

    float core = smoothstep(0.08, 0.0, dist);
    float halo = pow(max(0.0, 1.0 - dist * 3.5), 4.0);

    float angle = atan(uv.y, uv.x);
    float rays = pow(abs(sin(angle * 6.0 + time * 0.3)), 8.0);
    rays += pow(abs(sin(angle * 11.0 - time * 0.2)), 14.0) * 0.5;
    float rayFalloff = pow(max(0.0, 1.0 - dist * 2.5), 3.0);
    rays *= rayFalloff * 0.6;

    float brightness = core + halo + rays;

    vec3 coreColor = vec3(1.0, 1.0, 1.0);
    vec3 outerColor = vec3(0.702, 0.682, 0.647);
    vec3 color = mix(outerColor, coreColor, core);

    gl_FragColor = vec4(color * brightness, brightness);
}
`;

const outerFragmentShader = `
uniform float time;
varying vec2 vUv;

void main() {
    vec2 uv = vUv - 0.5;
    float dist = length(uv);

    // Wider, softer halo
    float halo = pow(max(0.0, 1.0 - dist * 2.2), 5.0);

    // Longer rays that reach further out
    float angle = atan(uv.y, uv.x);
    float rays = pow(abs(sin(angle * 5.0 + time * 0.15)), 10.0);
    rays += pow(abs(sin(angle * 8.0 - time * 0.1)), 16.0) * 0.4;
    float rayFalloff = pow(max(0.0, 1.0 - dist * 1.4), 2.0);
    rays *= rayFalloff * 0.5;

    float brightness = (halo + rays) * 0.25;

    vec3 color = vec3(0.702, 0.682, 0.647);

    gl_FragColor = vec4(color * brightness, brightness);
}
`;

function makeMesh(vertexShader, fragmentShader) {
    const geo = new THREE.PlaneGeometry(1, 1);
    const mat = new THREE.ShaderMaterial({
        uniforms: { time: { value: 0 } },
        vertexShader,
        fragmentShader,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
    });
    return new THREE.Mesh(geo, mat);
}

export function createSun() {
    const group = new THREE.Group();
    const inner = makeMesh(innerVertexShader, innerFragmentShader);
    const outer = makeMesh(outerVertexShader, outerFragmentShader);
    group.add(inner, outer);
    group.tick = () => {
        inner.material.uniforms.time.value += 0.01;
        outer.material.uniforms.time.value += 0.01;
    };
    return group;
}
