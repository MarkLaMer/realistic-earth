import * as THREE from "three";

const vertexShader = `
varying vec2 vUv;
varying vec3 vNormal;

void main() {
    vUv = uv;
    vNormal = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const fragmentShader = `
uniform sampler2D dayTexture;
uniform sampler2D nightTexture;
uniform vec3 sunDirection;

varying vec2 vUv;
varying vec3 vNormal;

void main() {
    vec3 dayColor = texture2D(dayTexture, vUv).rgb;
    vec3 nightColor = texture2D(nightTexture, vUv).rgb;

    float cosAngle = dot(vNormal, sunDirection);
    float blend = smoothstep(-0.1, 0.1, cosAngle);

    gl_FragColor = vec4(mix(nightColor, dayColor, blend), 1.0);
}
`;

export function getEarthMat(loader, sunDirection) {
    return new THREE.ShaderMaterial({
        uniforms: {
            dayTexture: { value: loader.load("./textures/00_earthmap.jpg") },
            nightTexture: { value: loader.load("./textures/03_earthlights.jpg") },
            sunDirection: { value: sunDirection },
        },
        vertexShader,
        fragmentShader,
    });
}
