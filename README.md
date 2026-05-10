# Realistic Earth - Three.js

An interactive 3D Earth rendered in the browser using Three.js. Built while following a tutorial and extended with custom shaders and effects.

## Features

- **Day/Night shader** - custom GLSL shader blends the day texture on the lit side and city lights on the dark side based on sun direction
- **Cloud layer** - semi-transparent cloud mesh rotating independently
- **Atmospheric glow** - Fresnel shader simulating the blue halo visible from space
- **Starfield** - randomly generated star points surrounding the scene
- **Procedural sun** - two-layer billboard shader with animated rays and halo, no image textures
- **Orbit controls** - drag to rotate, scroll to zoom (zoom clamped)

## Textures

Textures are not included in this repo due to file size. The following maps are required in the `textures/` folder:

| File | Description |
|---|---|
| `00_earthmap.jpg` | Day color map |
| `01_earthbump1k.jpg` | Bump map |
| `02_earthspec1k.jpg` | Specular map |
| `03_earthlights.jpg` | City lights (night side) |
| `04_earthcloudmap.jpg` | Cloud layer |

## Running locally

Open `index.html` with a local server such as VS Code Live Server. No build step required - Three.js is loaded via CDN import map.

## Built with

- [Three.js](https://threejs.org/) r161
- GLSL shaders
- VS Code Live Server
