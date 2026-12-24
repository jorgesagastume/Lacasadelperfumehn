import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RectAreaLightUniformsLib } from 'three/addons/lights/RectAreaLightUniformsLib.js';
import { BRAND_LOGO_URL, HERO_IMAGE_URL } from '../data/fragrances';

function detectSoftwareWebGL(): boolean {
  if (typeof document === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) ?? '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

/**
 * Builds a high-contrast dark studio cyclorama with crisp commercial strip
 * softboxes for PMREMGenerator. Produces razor-sharp liquid-metal & crystal
 * reflections on a pure black background (like a luxury perfume TV film).
 */
function createCinemaStudioEnvironment(
  renderer: THREE.WebGLRenderer
): THREE.WebGLRenderTarget {
  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x010102);

  const stripGeo = new THREE.PlaneGeometry(1, 1);
  const createdMaterials: THREE.Material[] = [];

  const addSoftbox = (
    color: number,
    intensity: number,
    pos: [number, number, number],
    scale: [number, number],
    lookAt: [number, number, number] = [0, 0, 0],
    rotZ = 0
  ) => {
    const mat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(color).multiplyScalar(intensity),
      side: THREE.DoubleSide,
      toneMapped: false,
    });
    createdMaterials.push(mat);
    const panel = new THREE.Mesh(stripGeo, mat);
    panel.position.set(pos[0], pos[1], pos[2]);
    panel.scale.set(scale[0], scale[1], 1);
    panel.lookAt(lookAt[0], lookAt[1], lookAt[2]);
    if (rotZ !== 0) panel.rotateZ(rotZ);
    envScene.add(panel);
  };

  // Tall sharp white hero key strip (right front) — sweeps cleanly across bevels
  addSoftbox(0xffffff, 7.5, [6.5, 1.5, 5.2], [1.4, 14.0]);
  // Narrow secondary champagne accent ribbon (right flank)
  addSoftbox(0xffdfab, 9.0, [9.0, 0.8, 1.0], [0.55, 12.0]);
  // Crisp cool-silver vertical rim strip (left rear) — carves metallic silhouette
  addSoftbox(0xe2eeff, 8.2, [-7.2, 1.8, -2.5], [1.1, 14.0]);
  // Fine warm gold hair-light strip (left front)
  addSoftbox(0xffd28a, 5.4, [-6.0, 0.6, 5.8], [0.6, 11.0]);
  // Overhead cinema boom softbox (creates crisp top bevel/cap gleam)
  addSoftbox(0xfffaf2, 4.8, [0.5, 9.5, 1.2], [7.5, 2.2]);
  // Subtle overhead rear kicker for shoulders and gold collar
  addSoftbox(0xf4d299, 6.2, [-1.5, 7.5, -5.5], [8.5, 0.85]);
  // Razor-thin vertical backlit strips to refract through amber liquid
  addSoftbox(0xffb454, 6.5, [2.2, 0.2, -8.5], [1.8, 9.0]);
  addSoftbox(0xffffff, 4.6, [-2.8, 0.4, -8.8], [0.7, 10.5]);
  // Low subtle bounce card so bottom gold band & base plinth shine
  addSoftbox(0xe5b874, 2.1, [0, -5.8, 5.5], [11.0, 2.0]);
  // Dark negative-fill walls ensure dramatic contrast (no muddy gray reflections)
  addSoftbox(0x040508, 1.0, [0, 0, 10.5], [22, 14]);
  addSoftbox(0x020203, 1.0, [11, 0, -2], [18, 14]);

  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();
  const target = pmrem.fromScene(envScene, 0.015);
  pmrem.dispose();
  stripGeo.dispose();
  for (const mat of createdMaterials) mat.dispose();

  return target;
}

/** Creates a chamfered rounded-octagon 2D shape centered at (0, 0). */
function createChamferedRectShape(
  width: number,
  depth: number,
  chamfer: number
): THREE.Shape {
  const hw = width / 2;
  const hd = depth / 2;
  const c = Math.min(chamfer, hw * 0.48, hd * 0.48);

  const shape = new THREE.Shape();
  shape.moveTo(-hw + c, -hd);
  shape.lineTo(hw - c, -hd);
  shape.lineTo(hw, -hd + c);
  shape.lineTo(hw, hd - c);
  shape.lineTo(hw - c, hd);
  shape.lineTo(-hw + c, hd);
  shape.lineTo(-hw, hd - c);
  shape.lineTo(-hw, -hd + c);
  shape.closePath();
  return shape;
}

/** Ultra-crisp obsidian silk & hot-stamped gold foil front label with official brand logo. */
function createFrontLabelTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 1280;
  const ctx = canvas.getContext('2d');

  const paintBaseAndFrame = (c: CanvasRenderingContext2D) => {
    const bg = c.createLinearGradient(0, 0, 1024, 1280);
    bg.addColorStop(0, '#0D0E12');
    bg.addColorStop(0.5, '#07080B');
    bg.addColorStop(1, '#101218');
    c.fillStyle = bg;
    c.fillRect(0, 0, 1024, 1280);

    for (let x = 0; x < 1024; x += 3) {
      const a = x % 9 === 0 ? 0.032 : 0.014;
      c.fillStyle = `rgba(255,244,220,${a})`;
      c.fillRect(x, 0, 1, 1280);
    }

    const foil = c.createLinearGradient(120, 80, 900, 1200);
    foil.addColorStop(0, '#F6E4B9');
    foil.addColorStop(0.35, '#C8A464');
    foil.addColorStop(0.62, '#F7E7BE');
    foil.addColorStop(1, '#9E7B42');

    c.strokeStyle = foil;
    c.lineWidth = 7;
    c.strokeRect(58, 58, 908, 1164);

    c.strokeStyle = 'rgba(214, 182, 124, 0.48)';
    c.lineWidth = 2.5;
    c.strokeRect(84, 84, 856, 1112);

    c.fillStyle = foil;
    c.fillRect(322, 868, 380, 4);

    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillStyle = '#E6CFA0';
    c.font = '600 36px "Plus Jakarta Sans", system-ui, sans-serif';
    c.fillText('EAU DE PARFUM', 512, 956);

    c.fillStyle = 'rgba(242, 229, 198, 0.72)';
    c.font = '500 28px "Plus Jakarta Sans", system-ui, sans-serif';
    c.fillText('COLLECTION PRIVÉE', 512, 1026);

    c.fillStyle = '#C8A464';
    c.font = '600 28px "Plus Jakarta Sans", system-ui, sans-serif';
    c.fillText('HONDURAS', 512, 1118);
  };

  if (ctx) {
    paintBaseAndFrame(ctx);

    // Fallback lettering while official transparent logo PNG loads
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#F2E5C6';
    ctx.font = '600 68px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.fillText('LA CASA DEL', 512, 460);
    ctx.fillStyle = '#D2B47C';
    ctx.font = '700 104px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.fillText('PERFUME', 512, 578);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = maxAnisotropy;
  texture.needsUpdate = true;

  // Stamp the official La Casa del Perfume transparent logo once loaded
  if (typeof Image !== 'undefined') {
    const logoImg = new Image();
    logoImg.crossOrigin = 'anonymous';
    logoImg.onload = () => {
      if (!ctx) return;
      paintBaseAndFrame(ctx);
      const drawW = 810;
      const drawH = drawW * (logoImg.naturalHeight / Math.max(logoImg.naturalWidth, 1));
      const drawX = (1024 - drawW) / 2;
      const drawY = 236;
      ctx.save();
      ctx.shadowColor = 'rgba(242, 214, 156, 0.28)';
      ctx.shadowBlur = 14;
      ctx.drawImage(logoImg, drawX, drawY, drawW, drawH);
      ctx.restore();
      texture.needsUpdate = true;
    };
    logoImg.src = BRAND_LOGO_URL;
  }

  return texture;
}

/** Rear stamped obsidian & gold medallion plaque texture. */
function createBackCrestTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#07080B';
    ctx.fillRect(0, 0, 512, 512);

    const foil = ctx.createLinearGradient(0, 0, 512, 512);
    foil.addColorStop(0, '#F6E4B9');
    foil.addColorStop(0.5, '#C4A060');
    foil.addColorStop(1, '#F6E4B9');

    ctx.strokeStyle = foil;
    ctx.lineWidth = 8;
    ctx.strokeRect(28, 28, 456, 456);

    ctx.strokeStyle = 'rgba(214, 182, 124, 0.42)';
    ctx.lineWidth = 2;
    ctx.strokeRect(46, 46, 420, 420);

    ctx.save();
    ctx.translate(256, 222);
    ctx.strokeStyle = foil;
    ctx.lineWidth = 3.5;
    for (let i = 0; i < 8; i += 1) {
      ctx.save();
      ctx.rotate((Math.PI * 2 * i) / 8);
      ctx.beginPath();
      ctx.ellipse(0, -48, 12, 42, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }
    ctx.beginPath();
    ctx.arc(0, 0, 15, 0, Math.PI * 2);
    ctx.fillStyle = foil;
    ctx.fill();
    ctx.restore();

    ctx.fillStyle = '#EAD8B4';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '600 28px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.fillText('100 ML · 3.4 FL.OZ', 256, 398);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = maxAnisotropy;
  texture.needsUpdate = true;
  return texture;
}

/** Brushed 24k gold top cap crown engraving texture. */
function createCapMedallionTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(256, 256, 12, 256, 256, 256);
    grad.addColorStop(0, '#F3DFB4');
    grad.addColorStop(0.58, '#C8A464');
    grad.addColorStop(1, '#7C5D2D');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 512);

    // Precision CNC lathe concentric grooves
    for (let r = 18; r < 252; r += 5) {
      ctx.beginPath();
      ctx.arc(256, 256, r, 0, Math.PI * 2);
      ctx.strokeStyle = r % 10 === 0 ? 'rgba(255,250,235,0.22)' : 'rgba(30,20,8,0.14)';
      ctx.lineWidth = 1.4;
      ctx.stroke();
    }

    ctx.strokeStyle = '#090A0E';
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.arc(256, 256, 198, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = '#090A0E';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '700 84px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.fillText('LCP', 256, 258);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = maxAnisotropy;
  texture.needsUpdate = true;
  return texture;
}

/** Fine horizontal brushed-metal linear map (linear color space). */
function createBrushedMetalTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#808080';
    ctx.fillRect(0, 0, 512, 128);
    for (let y = 0; y < 128; y += 1) {
      const shade = 92 + ((y * 53 + (y % 7) * 19) % 72);
      ctx.fillStyle = `rgb(${shade},${shade},${shade})`;
      ctx.fillRect(0, y, 512, 1);
    }
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(3, 1);
  texture.needsUpdate = true;
  return texture;
}

/** Soft black contact shadow + tight warm amber caustic glow under the bottle. */
function createContactShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.clearRect(0, 0, 512, 512);
    const core = ctx.createRadialGradient(256, 256, 26, 256, 256, 224);
    core.addColorStop(0, 'rgba(0, 0, 0, 0.96)');
    core.addColorStop(0.45, 'rgba(0, 0, 0, 0.62)');
    core.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = core;
    ctx.fillRect(0, 0, 512, 512);

    // Subtle crisp amber refractive ring projected onto obsidian glass floor
    const caustic = ctx.createRadialGradient(256, 256, 76, 256, 256, 200);
    caustic.addColorStop(0, 'rgba(228, 168, 72, 0)');
    caustic.addColorStop(0.55, 'rgba(228, 168, 72, 0.14)');
    caustic.addColorStop(1, 'rgba(228, 168, 72, 0)');
    ctx.fillStyle = caustic;
    ctx.fillRect(0, 0, 512, 512);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

/**
 * Adds a sweeping commercial specular highlight + crisp Fresnel metallic edge
 * shader to built-in MeshPhysicalMaterial via onBeforeCompile.
 */
function attachCinemaMetallicSheen(
  material: THREE.MeshPhysicalMaterial,
  timeUniform: { value: number },
  sheenColorHex: number,
  intensity: number
) {
  const sheenColor = new THREE.Color(sheenColorHex);
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = timeUniform;
    shader.uniforms.uSheenColor = { value: sheenColor };
    shader.uniforms.uSheenIntensity = { value: intensity };

    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        `#include <common>
        varying vec3 vCinemaWorldPos;
        varying vec3 vCinemaWorldNormal;`
      )
      .replace(
        '#include <worldpos_vertex>',
        `#include <worldpos_vertex>
        vCinemaWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vCinemaWorldNormal = normalize(mat3(modelMatrix) * objectNormal);`
      );

    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
        uniform float uTime;
        uniform vec3 uSheenColor;
        uniform float uSheenIntensity;
        varying vec3 vCinemaWorldPos;
        varying vec3 vCinemaWorldNormal;`
      )
      .replace(
        '#include <dithering_fragment>',
        `
        vec3 cViewDir = normalize(cameraPosition - vCinemaWorldPos);
        vec3 cNormal = normalize(vCinemaWorldNormal);
        float cNdotV = clamp(abs(dot(cViewDir, cNormal)), 0.0, 1.0);
        float cFresnel = pow(1.0 - cNdotV, 3.4);

        // Sweeping diagonal cinema studio strip glint across the metallic bevels
        float sweepPhase = vCinemaWorldPos.x * 1.15 + vCinemaWorldPos.y * 0.42 - uTime * 1.05;
        float sweepBand = pow(max(0.0, cos(sweepPhase)), 22.0);
        float secondaryBand = pow(max(0.0, cos(sweepPhase * 0.65 + 2.1)), 28.0);

        gl_FragColor.rgb += uSheenColor * (cFresnel * 0.55 + sweepBand * 0.42 + secondaryBand * 0.24) * uSheenIntensity;
        #include <dithering_fragment>`
      );
  };
  material.customProgramCacheKey = () =>
    `cinema-metal-${sheenColorHex.toString(16)}-${intensity.toFixed(2)}`;
}

/**
 * Adds a vertical luminous cognac-to-gold internal shader gradient inside the
 * fragrance essence so it glows warmly from within against the pure black void.
 */
function attachLiquidGlowShader(
  material: THREE.MeshPhysicalMaterial,
  timeUniform: { value: number }
) {
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = timeUniform;
    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        `#include <common>
        varying float vLiquidLocalY;
        varying vec3 vLiquidWorldPos;
        varying vec3 vLiquidWorldNormal;`
      )
      .replace(
        '#include <worldpos_vertex>',
        `#include <worldpos_vertex>
        vLiquidLocalY = position.y;
        vLiquidWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vLiquidWorldNormal = normalize(mat3(modelMatrix) * objectNormal);`
      );

    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
        uniform float uTime;
        varying float vLiquidLocalY;
        varying vec3 vLiquidWorldPos;
        varying vec3 vLiquidWorldNormal;`
      )
      .replace(
        '#include <dithering_fragment>',
        `
        vec3 lView = normalize(cameraPosition - vLiquidWorldPos);
        vec3 lNorm = normalize(vLiquidWorldNormal);
        float lCore = pow(max(0.0, dot(lView, lNorm)), 1.6);
        float lFresnel = pow(1.0 - max(0.0, abs(dot(lView, lNorm))), 2.6);
        float heightNorm = clamp((vLiquidLocalY - 0.4) / 1.85, 0.0, 1.0);
        vec3 deepAmber = vec3(0.45, 0.17, 0.02);
        vec3 honeyGold = vec3(0.95, 0.68, 0.24);
        float shimmer = 0.92 + 0.08 * sin(uTime * 1.4 + vLiquidWorldPos.x * 2.5);
        gl_FragColor.rgb += mix(deepAmber, honeyGold, heightNorm) * lCore * 0.42 * shimmer;
        gl_FragColor.rgb += vec3(1.0, 0.84, 0.52) * lFresnel * 0.55;
        #include <dithering_fragment>`
      );
  };
  material.customProgramCacheKey = () => 'cinema-liquid-amber-glow';
}

/**
 * Populates a bottle hierarchy (shared cleanly between the hero bottle and its
 * inverted mirror reflection on the obsidian studio glass floor).
 */
interface BottleBuildResult {
  pose: THREE.Group;
}

function buildBottleAssembly(
  track: <T extends { dispose: () => void }>(item: T) => T,
  materials: {
    glassMat: THREE.Material;
    crystalBaseMat: THREE.Material;
    liquidMat: THREE.Material;
    meniscusMat: THREE.Material;
    dipTubeMat: THREE.Material;
    goldMat: THREE.Material;
    polishedGoldMat: THREE.Material;
    capLacquerMat: THREE.Material;
    labelFrontMat: THREE.Material;
    labelBackMat: THREE.Material;
    capMedallionMat: THREE.Material;
    apertureMat: THREE.Material;
    edgeSheenMat: THREE.Material;
  },
  geometries: {
    bodyGeo: THREE.BufferGeometry;
    plinthGeo: THREE.BufferGeometry;
    liquidGeo: THREE.BufferGeometry;
    meniscusGeo: THREE.BufferGeometry;
    dipGeo: THREE.BufferGeometry;
    frontFrameGeo: THREE.BufferGeometry;
    frontLabelGeo: THREE.BufferGeometry;
    backFrameGeo: THREE.BufferGeometry;
    backCrestGeo: THREE.BufferGeometry;
    baseBandGeo: THREE.BufferGeometry;
    collarGeo: THREE.BufferGeometry;
    neckRingGeo: THREE.BufferGeometry;
    nozzleGeo: THREE.BufferGeometry;
    apertureGeo: THREE.BufferGeometry;
    capGeo: THREE.BufferGeometry;
    capBottomBandGeo: THREE.BufferGeometry;
    capMidBandGeo: THREE.BufferGeometry;
    medallionBaseGeo: THREE.BufferGeometry;
    medallionTopGeo: THREE.BufferGeometry;
    edgeRimGeo: THREE.BufferGeometry;
  },
  castShadows: boolean,
  isReflection = false
): BottleBuildResult {
  const pose = new THREE.Group();
  pose.rotation.z = -0.018;

  const bodyHeight = 2.52;
  const bodyDepth = 1.08;
  const bodyBevel = 0.09;
  const frontFaceZ = bodyDepth / 2 + bodyBevel * 0.85;
  const capY = bodyHeight + 0.54;
  const capHeight = 0.96;

  // 1. Primary Faceted Crystal Glass Flacon
  const bodyMesh = new THREE.Mesh(geometries.bodyGeo, materials.glassMat);
  bodyMesh.castShadow = castShadows;
  bodyMesh.receiveShadow = castShadows;
  bodyMesh.renderOrder = isReflection ? 1 : 4;
  pose.add(bodyMesh);

  // Thin crisp Fresnel rim-glare glass shell so dark edges slice cleanly against #000
  const edgeShell = new THREE.Mesh(geometries.edgeRimGeo, materials.edgeSheenMat);
  edgeShell.renderOrder = isReflection ? 1 : 5;
  pose.add(edgeShell);

  // 2. Heavy Crystal Base Plinth
  const plinthMesh = new THREE.Mesh(geometries.plinthGeo, materials.crystalBaseMat);
  plinthMesh.renderOrder = isReflection ? 1 : 2;
  pose.add(plinthMesh);

  // 3. Rich Glowing Cognac-Amber Liquid Core
  const liquidMesh = new THREE.Mesh(geometries.liquidGeo, materials.liquidMat);
  liquidMesh.renderOrder = 1;
  pose.add(liquidMesh);

  const meniscusMesh = new THREE.Mesh(geometries.meniscusGeo, materials.meniscusMat);
  meniscusMesh.position.y = 2.265;
  meniscusMesh.renderOrder = isReflection ? 1 : 2;
  pose.add(meniscusMesh);

  // 4. Curved Dip Tube
  const dipMesh = new THREE.Mesh(geometries.dipGeo, materials.dipTubeMat);
  dipMesh.renderOrder = isReflection ? 1 : 3;
  pose.add(dipMesh);

  // 5. Recessed Front Obsidian & Liquid-Gold Label Plaque
  const frontFrame = new THREE.Mesh(geometries.frontFrameGeo, materials.polishedGoldMat);
  frontFrame.position.set(0, 1.38, frontFaceZ + 0.008);
  frontFrame.renderOrder = isReflection ? 1 : 6;
  pose.add(frontFrame);

  const frontLabel = new THREE.Mesh(geometries.frontLabelGeo, materials.labelFrontMat);
  frontLabel.position.set(0, 1.38, frontFaceZ + 0.025);
  frontLabel.renderOrder = isReflection ? 1 : 7;
  pose.add(frontLabel);

  // 6. Rear Gold-Bordered Crest Plaque
  const backFrame = new THREE.Mesh(geometries.backFrameGeo, materials.polishedGoldMat);
  backFrame.position.set(0, 1.4, -frontFaceZ - 0.008);
  backFrame.renderOrder = isReflection ? 1 : 6;
  pose.add(backFrame);

  const backCrest = new THREE.Mesh(geometries.backCrestGeo, materials.labelBackMat);
  backCrest.rotation.y = Math.PI;
  backCrest.position.set(0, 1.4, -frontFaceZ - 0.022);
  backCrest.renderOrder = isReflection ? 1 : 7;
  pose.add(backCrest);

  // 7. Bottom Brushed-Gold Perimeter Collar
  const baseBand = new THREE.Mesh(geometries.baseBandGeo, materials.goldMat);
  baseBand.position.y = 0.095;
  pose.add(baseBand);

  // 8. Stepped CNC-Machined Gold Shoulder Collar
  const collar = new THREE.Mesh(geometries.collarGeo, materials.goldMat);
  collar.position.y = bodyHeight;
  collar.castShadow = castShadows;
  pose.add(collar);

  const neckRing = new THREE.Mesh(geometries.neckRingGeo, materials.polishedGoldMat);
  neckRing.position.y = bodyHeight + 0.16;
  pose.add(neckRing);

  // 9. Atomizer Head & Spray Aperture
  const nozzle = new THREE.Mesh(geometries.nozzleGeo, materials.polishedGoldMat);
  nozzle.position.y = bodyHeight + 0.48;
  pose.add(nozzle);

  const aperture = new THREE.Mesh(geometries.apertureGeo, materials.apertureMat);
  aperture.position.set(0, bodyHeight + 0.5, 0.24);
  pose.add(aperture);

  // 10. Heavy Faceted Piano-Black Obsidian Cap
  const cap = new THREE.Mesh(geometries.capGeo, materials.capLacquerMat);
  cap.position.y = capY;
  cap.castShadow = castShadows;
  pose.add(cap);

  // 11. Precision Gold Cap Trim Bands
  const capBottom = new THREE.Mesh(geometries.capBottomBandGeo, materials.polishedGoldMat);
  capBottom.position.y = capY + 0.025;
  pose.add(capBottom);

  const capMid = new THREE.Mesh(geometries.capMidBandGeo, materials.goldMat);
  capMid.position.y = capY + 0.72;
  pose.add(capMid);

  // 12. Engraved Gold Crown Medallion
  const medallionBase = new THREE.Mesh(geometries.medallionBaseGeo, materials.polishedGoldMat);
  medallionBase.position.y = capY + capHeight + 0.008;
  pose.add(medallionBase);

  const medallionTop = new THREE.Mesh(geometries.medallionTopGeo, materials.capMedallionMat);
  medallionTop.position.y = capY + capHeight + 0.026;
  pose.add(medallionTop);

  // Ensure track parameter used (avoids unused warning)
  void track;
  return { pose };
}

export function HeroPerfume3D() {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [fallbackActive, setFallbackActive] = useState(false);
  const [sceneReady, setSceneReady] = useState(false);
  const [fallbackLoaded, setFallbackLoaded] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareWebGL();
    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: false,
        powerPreference: 'high-performance',
      });
    } catch {
      setFallbackActive(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.24;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.setAttribute('aria-hidden', 'true');
    container.appendChild(renderer.domElement);

    const maxAnisotropy = Math.min(renderer.capabilities.getMaxAnisotropy(), 8);

    const disposables: Array<{ dispose: () => void }> = [];
    const track = <T extends { dispose: () => void }>(item: T): T => {
      disposables.push(item);
      return item;
    };

    // Pure studio black background — zero fog tint, zero particles
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x000000);

    // High-contrast custom cinema studio reflection map (liquid-metal look)
    const envTarget = track(createCinemaStudioEnvironment(renderer));
    scene.environment = envTarget.texture;

    const initialWidth = Math.max(container.clientWidth, 1);
    const initialHeight = Math.max(container.clientHeight, 1);
    const camera = new THREE.PerspectiveCamera(32, initialWidth / initialHeight, 0.1, 60);
    camera.position.set(0, 1.35, 9.5);

    // Shared animation uniform for sweeping studio light shaders
    const uTime = { value: 0 };

    // Procedural textures
    const frontLabelTex = track(createFrontLabelTexture(maxAnisotropy));
    const backCrestTex = track(createBackCrestTexture(maxAnisotropy));
    const capMedallionTex = track(createCapMedallionTexture(maxAnisotropy));
    const brushedMetalTex = track(createBrushedMetalTexture());
    const contactShadowTex = track(createContactShadowTexture());

    // Ultra-realistic cinema PBR materials + custom GLSL metallic/fresnel shaders
    const glassMat = track(
      new THREE.MeshPhysicalMaterial({
        color: 0xffffff,
        metalness: 0.08,
        roughness: 0.03,
        transmission: isSoftwareGl ? 0 : 0.92,
        transparent: true,
        opacity: isSoftwareGl ? 0.3 : 1,
        ior: 1.56,
        thickness: 0.92,
        attenuationColor: new THREE.Color(0xf2d5a0),
        attenuationDistance: 4.8,
        clearcoat: 1.0,
        clearcoatRoughness: 0.02,
        envMapIntensity: 2.1,
        depthWrite: false,
      })
    );

    // Custom pure Fresnel rim-glare glass shell shader (slices silhouette on black)
    const edgeSheenMat = track(
      new THREE.ShaderMaterial({
        uniforms: {
          uTime,
          uRimColor: { value: new THREE.Color(0xfff1d6) },
          uCoolColor: { value: new THREE.Color(0xcde2ff) },
        },
        vertexShader: `
          varying vec3 vWorldPos;
          varying vec3 vWorldNormal;
          void main() {
            vec4 wp = modelMatrix * vec4(position, 1.0);
            vWorldPos = wp.xyz;
            vWorldNormal = normalize(mat3(modelMatrix) * normal);
            gl_Position = projectionMatrix * viewMatrix * wp;
          }
        `,
        fragmentShader: `
          uniform float uTime;
          uniform vec3 uRimColor;
          uniform vec3 uCoolColor;
          varying vec3 vWorldPos;
          varying vec3 vWorldNormal;
          void main() {
            vec3 viewDir = normalize(cameraPosition - vWorldPos);
            vec3 n = normalize(vWorldNormal);
            float ndotv = clamp(abs(dot(viewDir, n)), 0.0, 1.0);
            float fresnel = pow(1.0 - ndotv, 3.6);
            float sharpEdge = pow(1.0 - ndotv, 8.5);
            // Sweeping commercial studio strip reflection flowing smoothly across bevels
            float strip1 = pow(max(0.0, cos(vWorldPos.x * 1.45 - uTime * 1.15 + vWorldPos.y * 0.25)), 24.0);
            float strip2 = pow(max(0.0, cos(vWorldPos.x * 1.1 + uTime * 0.72 - 1.4)), 28.0);
            vec3 col = mix(uCoolColor, uRimColor, smoothstep(-1.0, 1.0, n.x + 0.35));
            float alpha = clamp(fresnel * 0.52 + sharpEdge * 0.78 + (strip1 * 0.38 + strip2 * 0.22) * fresnel, 0.0, 0.92);
            gl_FragColor = vec4(col * (1.2 + strip1 * 0.8), alpha);
          }
        `,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      })
    );

    const crystalBaseMat = track(
      new THREE.MeshPhysicalMaterial({
        color: 0xe6c894,
        metalness: 0.14,
        roughness: 0.05,
        transparent: true,
        opacity: 0.52,
        clearcoat: 1.0,
        clearcoatRoughness: 0.03,
        envMapIntensity: 2.2,
        depthWrite: false,
      })
    );

    const liquidMat = track(
      new THREE.MeshPhysicalMaterial({
        color: 0xbf741a,
        emissive: 0x452204,
        emissiveIntensity: 0.45,
        metalness: 0.14,
        roughness: 0.08,
        transparent: true,
        opacity: 0.94,
        clearcoat: 1.0,
        clearcoatRoughness: 0.04,
        envMapIntensity: 1.85,
      })
    );
    attachLiquidGlowShader(liquidMat, uTime);

    const meniscusMat = track(
      new THREE.MeshPhysicalMaterial({
        color: 0xffd584,
        emissive: 0xa66212,
        emissiveIntensity: 0.5,
        roughness: 0.03,
        metalness: 0.38,
        transparent: true,
        opacity: 0.78,
        envMapIntensity: 2.2,
      })
    );

    const dipTubeMat = track(
      new THREE.MeshPhysicalMaterial({
        color: 0xfff0d4,
        metalness: 0.1,
        roughness: 0.12,
        transparent: true,
        opacity: 0.55,
      })
    );

    const goldMat = track(
      new THREE.MeshPhysicalMaterial({
        color: 0xdcc084,
        metalness: 1.0,
        roughness: 0.17,
        bumpMap: brushedMetalTex,
        bumpScale: 0.008,
        anisotropy: 0.9,
        anisotropyRotation: 0,
        clearcoat: 0.35,
        clearcoatRoughness: 0.08,
        envMapIntensity: 2.15,
      })
    );
    attachCinemaMetallicSheen(goldMat, uTime, 0xffe4b2, 0.85);

    const polishedGoldMat = track(
      new THREE.MeshPhysicalMaterial({
        color: 0xf0d8a4,
        metalness: 1.0,
        roughness: 0.08,
        clearcoat: 0.6,
        clearcoatRoughness: 0.04,
        envMapIntensity: 2.5,
      })
    );
    attachCinemaMetallicSheen(polishedGoldMat, uTime, 0xfff2d2, 0.95);

    const capLacquerMat = track(
      new THREE.MeshPhysicalMaterial({
        color: 0x050608,
        metalness: 0.52,
        roughness: 0.07,
        clearcoat: 1.0,
        clearcoatRoughness: 0.02,
        envMapIntensity: 2.25,
      })
    );
    attachCinemaMetallicSheen(capLacquerMat, uTime, 0xdceaff, 0.72);

    const labelFrontMat = track(
      new THREE.MeshPhysicalMaterial({
        map: frontLabelTex,
        roughness: 0.42,
        metalness: 0.34,
        clearcoat: 0.25,
        clearcoatRoughness: 0.25,
        envMapIntensity: 1.25,
        polygonOffset: true,
        polygonOffsetFactor: -1,
        polygonOffsetUnits: -1,
      })
    );

    const labelBackMat = track(
      new THREE.MeshPhysicalMaterial({
        map: backCrestTex,
        roughness: 0.36,
        metalness: 0.4,
        clearcoat: 0.3,
        envMapIntensity: 1.35,
        polygonOffset: true,
        polygonOffsetFactor: -1,
        polygonOffsetUnits: -1,
      })
    );

    const capMedallionMat = track(
      new THREE.MeshPhysicalMaterial({
        map: capMedallionTex,
        metalness: 0.94,
        roughness: 0.16,
        clearcoat: 0.45,
        envMapIntensity: 2.1,
        polygonOffset: true,
        polygonOffsetFactor: -1,
        polygonOffsetUnits: -1,
      })
    );

    const apertureMat = track(
      new THREE.MeshStandardMaterial({ color: 0x050507, roughness: 0.35, metalness: 0.5 })
    );

    // Build shared high-detail bevelled geometries once
    const bodyWidth = 2.02;
    const bodyDepth = 1.08;
    const bodyHeight = 2.52;
    const bodyBevel = 0.09;

    const bodyShape = createChamferedRectShape(bodyWidth, bodyDepth, 0.22);
    const bodyGeo = track(
      new THREE.ExtrudeGeometry(bodyShape, {
        depth: bodyHeight - bodyBevel * 2,
        bevelEnabled: true,
        bevelThickness: bodyBevel,
        bevelSize: bodyBevel * 0.85,
        bevelSegments: 5,
        curveSegments: 10,
      })
    );
    bodyGeo.rotateX(-Math.PI / 2);
    bodyGeo.translate(0, bodyBevel, 0);

    const edgeRimGeo = track(bodyGeo.clone());
    edgeRimGeo.scale(1.008, 1.004, 1.008);

    const plinthShape = createChamferedRectShape(bodyWidth - 0.14, bodyDepth - 0.14, 0.18);
    const plinthGeo = track(
      new THREE.ExtrudeGeometry(plinthShape, {
        depth: 0.34,
        bevelEnabled: true,
        bevelThickness: 0.03,
        bevelSize: 0.03,
        bevelSegments: 3,
      })
    );
    plinthGeo.rotateX(-Math.PI / 2);
    plinthGeo.translate(0, 0.07, 0);

    const liquidShape = createChamferedRectShape(bodyWidth - 0.18, bodyDepth - 0.18, 0.17);
    const liquidGeo = track(
      new THREE.ExtrudeGeometry(liquidShape, {
        depth: 1.78,
        bevelEnabled: true,
        bevelThickness: 0.04,
        bevelSize: 0.03,
        bevelSegments: 3,
      })
    );
    liquidGeo.rotateX(-Math.PI / 2);
    liquidGeo.translate(0, 0.44, 0);

    const meniscusShape = createChamferedRectShape(bodyWidth - 0.2, bodyDepth - 0.2, 0.16);
    const meniscusGeo = track(new THREE.ShapeGeometry(meniscusShape));
    meniscusGeo.rotateX(-Math.PI / 2);

    const dipCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 2.58, 0),
      new THREE.Vector3(0.02, 1.9, 0.02),
      new THREE.Vector3(0.11, 1.12, 0.04),
      new THREE.Vector3(0.28, 0.49, 0.08),
    ]);
    const dipGeo = track(new THREE.TubeGeometry(dipCurve, 24, 0.028, 10, false));

    const frameW = 1.24;
    const frameH = 1.54;
    const frontFrameGeo = track(new THREE.BoxGeometry(frameW + 0.065, frameH + 0.065, 0.03));
    const frontLabelGeo = track(new THREE.PlaneGeometry(frameW, frameH));
    const backFrameGeo = track(new THREE.BoxGeometry(0.92, 0.92, 0.024));
    const backCrestGeo = track(new THREE.PlaneGeometry(0.86, 0.86));

    const baseBandShape = createChamferedRectShape(bodyWidth + 0.145, bodyDepth + 0.145, 0.24);
    baseBandShape.holes.push(createChamferedRectShape(bodyWidth + 0.06, bodyDepth + 0.06, 0.22));
    const baseBandGeo = track(
      new THREE.ExtrudeGeometry(baseBandShape, {
        depth: 0.068,
        bevelEnabled: true,
        bevelThickness: 0.012,
        bevelSize: 0.012,
        bevelSegments: 3,
      })
    );
    baseBandGeo.rotateX(-Math.PI / 2);

    const collarPoints = [
      new THREE.Vector2(0.01, 0),
      new THREE.Vector2(0.54, 0),
      new THREE.Vector2(0.54, 0.08),
      new THREE.Vector2(0.45, 0.14),
      new THREE.Vector2(0.42, 0.34),
      new THREE.Vector2(0.38, 0.38),
      new THREE.Vector2(0.38, 0.44),
      new THREE.Vector2(0.01, 0.44),
    ];
    const collarGeo = track(new THREE.LatheGeometry(collarPoints, 64));

    const neckRingGeo = track(new THREE.TorusGeometry(0.432, 0.019, 16, 64));
    neckRingGeo.rotateX(Math.PI / 2);

    const nozzleGeo = track(new THREE.CylinderGeometry(0.24, 0.25, 0.22, 40));
    const apertureGeo = track(new THREE.CylinderGeometry(0.032, 0.032, 0.02, 16));
    apertureGeo.rotateX(Math.PI / 2);

    const capShape = createChamferedRectShape(1.06, 0.94, 0.22);
    const capGeo = track(
      new THREE.ExtrudeGeometry(capShape, {
        depth: 0.96 - 0.12,
        bevelEnabled: true,
        bevelThickness: 0.06,
        bevelSize: 0.055,
        bevelSegments: 5,
      })
    );
    capGeo.rotateX(-Math.PI / 2);
    capGeo.translate(0, 0.06, 0);

    const capRimOuter = createChamferedRectShape(1.135, 1.015, 0.235);
    capRimOuter.holes.push(createChamferedRectShape(1.03, 0.91, 0.21));
    const capBottomBandGeo = track(
      new THREE.ExtrudeGeometry(capRimOuter, {
        depth: 0.075,
        bevelEnabled: true,
        bevelThickness: 0.014,
        bevelSize: 0.01,
        bevelSegments: 3,
      })
    );
    capBottomBandGeo.rotateX(-Math.PI / 2);

    const capMidBandGeo = track(
      new THREE.ExtrudeGeometry(capRimOuter, {
        depth: 0.028,
        bevelEnabled: true,
        bevelThickness: 0.008,
        bevelSize: 0.008,
        bevelSegments: 2,
      })
    );
    capMidBandGeo.rotateX(-Math.PI / 2);

    const medallionBaseGeo = track(new THREE.CylinderGeometry(0.32, 0.34, 0.032, 48));
    const medallionTopGeo = track(new THREE.CircleGeometry(0.305, 48));
    medallionTopGeo.rotateX(-Math.PI / 2);

    const sharedGeometries = {
      bodyGeo,
      plinthGeo,
      liquidGeo,
      meniscusGeo,
      dipGeo,
      frontFrameGeo,
      frontLabelGeo,
      backFrameGeo,
      backCrestGeo,
      baseBandGeo,
      collarGeo,
      neckRingGeo,
      nozzleGeo,
      apertureGeo,
      capGeo,
      capBottomBandGeo,
      capMidBandGeo,
      medallionBaseGeo,
      medallionTopGeo,
      edgeRimGeo,
    };

    const sharedMaterials = {
      glassMat,
      crystalBaseMat,
      liquidMat,
      meniscusMat,
      dipTubeMat,
      goldMat,
      polishedGoldMat,
      capLacquerMat,
      labelFrontMat,
      labelBackMat,
      capMedallionMat,
      apertureMat,
      edgeSheenMat,
    };

    // Stage group (handles responsive desktop/mobile framing)
    const stageGroup = new THREE.Group();
    scene.add(stageGroup);

    // Bottle root sitting flush on obsidian studio glass plane at y = -1.96
    const floorY = -1.96;
    const bottleGroup = new THREE.Group();
    bottleGroup.position.y = floorY;
    stageGroup.add(bottleGroup);

    const mainBottle = buildBottleAssembly(
      track,
      sharedMaterials,
      sharedGeometries,
      !isSoftwareGl,
      false
    );
    bottleGroup.add(mainBottle.pose);

    // Inverted mirror reflection right beneath the obsidian floor surface
    const reflectionGroup = new THREE.Group();
    reflectionGroup.position.y = floorY - 0.012;
    reflectionGroup.scale.set(1, -0.78, 1);
    stageGroup.add(reflectionGroup);

    // Build BackSide reflection material clones so negative-Y mirror scaling never culls front faces
    const makeReflMat = <T extends THREE.Material>(mat: T): T => {
      const cloned = mat.clone();
      cloned.side = THREE.BackSide;
      if ('castShadow' in cloned) {
        (cloned as { castShadow?: boolean }).castShadow = false;
      }
      return track(cloned);
    };

    const reflectionMaterials = {
      glassMat: makeReflMat(glassMat),
      crystalBaseMat: makeReflMat(crystalBaseMat),
      liquidMat: makeReflMat(liquidMat),
      meniscusMat: makeReflMat(meniscusMat),
      dipTubeMat: makeReflMat(dipTubeMat),
      goldMat: makeReflMat(goldMat),
      polishedGoldMat: makeReflMat(polishedGoldMat),
      capLacquerMat: makeReflMat(capLacquerMat),
      labelFrontMat: makeReflMat(labelFrontMat),
      labelBackMat: makeReflMat(labelBackMat),
      capMedallionMat: makeReflMat(capMedallionMat),
      apertureMat: makeReflMat(apertureMat),
      edgeSheenMat: makeReflMat(edgeSheenMat),
    };
    reflectionMaterials.edgeSheenMat.uniforms.uTime = uTime;

    const reflectedBottle = buildBottleAssembly(
      track,
      reflectionMaterials,
      sharedGeometries,
      false,
      true
    );
    reflectionGroup.add(reflectedBottle.pose);

    // Translucent pitch-black obsidian studio glass veil fading the reflection naturally
    const floorShaderMat = track(
      new THREE.ShaderMaterial({
        uniforms: {
          uFloorColor: { value: new THREE.Color(0x000000) },
          uGlowColor: { value: new THREE.Color(0x4b3112) },
        },
        vertexShader: `
          varying vec2 vUv;
          varying vec3 vLocalPos;
          void main() {
            vUv = uv;
            vLocalPos = position;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,
        fragmentShader: `
          uniform vec3 uFloorColor;
          uniform vec3 uGlowColor;
          varying vec2 vUv;
          varying vec3 vLocalPos;
          void main() {
            float d = length(vUv - 0.5) * 2.0;
            // Clear center lets mirror bottle reflection peek through; fades solidly to black outward
            float alpha = smoothstep(0.08, 0.72, d) * 0.42 + 0.56;
            float ring = exp(-pow((d - 0.25) * 9.0, 2.0)) * 0.14;
            vec3 col = mix(uFloorColor, uGlowColor, ring);
            gl_FragColor = vec4(col, clamp(alpha, 0.0, 1.0));
          }
        `,
        transparent: true,
        depthWrite: false,
      })
    );
    const obsidianFloorGeo = track(new THREE.PlaneGeometry(14, 14));
    obsidianFloorGeo.rotateX(-Math.PI / 2);
    const obsidianFloor = new THREE.Mesh(obsidianFloorGeo, floorShaderMat);
    obsidianFloor.position.y = floorY - 0.002;
    obsidianFloor.renderOrder = 3;
    stageGroup.add(obsidianFloor);

    // Contact shadow + tight warm amber caustic beneath the bottle base
    const shadowPlaneGeo = track(new THREE.PlaneGeometry(3.8, 3.8));
    shadowPlaneGeo.rotateX(-Math.PI / 2);
    const shadowPlaneMat = track(
      new THREE.MeshBasicMaterial({
        map: contactShadowTex,
        transparent: true,
        depthWrite: false,
        opacity: 0.92,
      })
    );
    const shadowPlane = new THREE.Mesh(shadowPlaneGeo, shadowPlaneMat);
    shadowPlane.position.y = floorY + 0.002;
    shadowPlane.renderOrder = 4;
    stageGroup.add(shadowPlane);

    // Dramatic high-contrast commercial studio lighting rig
    const hemiLight = new THREE.HemisphereLight(0xdce8ff, 0x1a1208, 0.42);
    scene.add(hemiLight);

    // Sharp key light carving front bevel highlights
    const keyLight = new THREE.DirectionalLight(0xfff4df, 3.4);
    keyLight.position.set(5.8, 5.5, 6.2);
    if (!isSoftwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.camera.near = 1;
      keyLight.shadow.camera.far = 20;
      keyLight.shadow.camera.left = -4;
      keyLight.shadow.camera.right = 4;
      keyLight.shadow.camera.top = 4;
      keyLight.shadow.camera.bottom = -4;
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.02;
    }
    scene.add(keyLight);

    // Crisp razor rim light (left rear cool-silver)
    const rimLightCool = new THREE.DirectionalLight(0xdcebff, 3.2);
    rimLightCool.position.set(-6.0, 3.6, -4.5);
    scene.add(rimLightCool);

    // Warm champagne back kicker illuminating amber liquid through crystal
    const amberBackLight = new THREE.PointLight(0xffb44c, 4.2, 8.5, 1.5);
    amberBackLight.position.set(0.2, -0.3, -1.65);
    scene.add(amberBackLight);

    // Moving sweeping accent light creating flowing liquid-metal video glints
    const sweepLight = new THREE.PointLight(0xfff3d8, 3.6, 11.0, 1.4);
    sweepLight.position.set(3.2, 1.6, 4.2);
    scene.add(sweepLight);

    // Commercial elongated softbox strips (GPU only)
    if (!isSoftwareGl) {
      RectAreaLightUniformsLib.init();
      const leftStrip = new THREE.RectAreaLight(0xd8e8ff, 4.2, 1.1, 6.0);
      leftStrip.position.set(-4.2, 1.1, 2.8);
      leftStrip.lookAt(0, 0, 0);
      scene.add(leftStrip);

      const rightStrip = new THREE.RectAreaLight(0xffe7be, 5.4, 1.0, 5.8);
      rightStrip.position.set(4.5, 1.3, 2.4);
      rightStrip.lookAt(0, 0, 0);
      scene.add(rightStrip);
    }

    // Responsive framing keeping clear air between hero text and spinning bottle
    const updateFraming = (width: number, height: number) => {
      const safeW = Math.max(width, 1);
      const safeH = Math.max(height, 1);
      camera.aspect = safeW / safeH;

      if (safeW >= 1024) {
        stageGroup.position.set(2.55, 0.16, 0);
        stageGroup.scale.setScalar(0.98);
        camera.position.set(-0.7, 1.15, 10.2);
        camera.lookAt(-0.45, 0.05, 0);
      } else if (safeW >= 640) {
        stageGroup.position.set(2.15, 0.16, 0);
        stageGroup.scale.setScalar(0.86);
        camera.position.set(-0.58, 1.15, 10.9);
        camera.lookAt(-0.35, 0.05, 0);
      } else {
        // Mobile: keep full bottle + top cap safely in upper 50% above text
        stageGroup.position.set(0, 0.95, 0);
        stageGroup.scale.setScalar(0.72);
        camera.position.set(0, 0.8, 11.8);
        camera.lookAt(0, -0.45, 0);
      }

      camera.updateProjectionMatrix();
      renderer.setSize(safeW, safeH, false);
    };

    updateFraming(initialWidth, initialHeight);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Pointer drag interactive spin with velvety exponential damping
    let isDragging = false;
    let lastPointerX = 0;
    let dragVelocity = 0;
    let targetRotationY = -0.38;
    let currentRotationY = -0.38;
    let elapsed = 0;

    const dom = renderer.domElement;
    dom.style.cursor = 'grab';

    const onPointerDown = (event: PointerEvent) => {
      isDragging = true;
      lastPointerX = event.clientX;
      dragVelocity = 0;
      dom.style.cursor = 'grabbing';
    };
    const onPointerMove = (event: PointerEvent) => {
      if (!isDragging) return;
      const dx = event.clientX - lastPointerX;
      lastPointerX = event.clientX;
      const deltaAngle = dx * 0.0085;
      targetRotationY += deltaAngle;
      dragVelocity = deltaAngle * 42;
    };
    const onPointerUp = () => {
      isDragging = false;
      dom.style.cursor = 'grab';
    };

    dom.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointercancel', onPointerUp);

    const onContextLost = (event: Event) => {
      event.preventDefault();
      setFallbackActive(true);
    };
    dom.addEventListener('webglcontextlost', onContextLost);

    let isVisible = true;
    let isTabVisible = !document.hidden;
    let frameId = 0;
    let disposed = false;
    let lastTime = performance.now();

    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      updateFraming(entry.contentRect.width, entry.contentRect.height);
    });
    resizeObserver.observe(container);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries.some((entry) => entry.isIntersecting);
      },
      { threshold: 0.02 }
    );
    intersectionObserver.observe(container);

    const onVisibilityChange = () => {
      isTabVisible = !document.hidden;
      lastTime = performance.now();
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    // WebGL2 fenceSync + 80 ms pause for smooth software WebGL responsiveness
    const afterDraw = (cb: () => void) => {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync =
        typeof gl.fenceSync === 'function'
          ? gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0)
          : null;
      if (!sync) {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      gl.flush();
      const poll = () => {
        if (disposed) {
          gl.deleteSync(sync);
          return;
        }
        const state = gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    };

    const autoSpinSpeed = reducedMotion ? 0.14 : 0.48;

    const tick = () => {
      if (disposed) return;

      const now = performance.now();
      const dt = Math.min((now - lastTime) / 1000, 0.06);
      lastTime = now;

      if (isVisible && isTabVisible) {
        elapsed += dt;
        uTime.value = elapsed;

        if (!isDragging) {
          targetRotationY += (autoSpinSpeed + dragVelocity * 0.25) * dt;
          dragVelocity = THREE.MathUtils.damp(dragVelocity, 0, 3.2, dt);
        }
        currentRotationY = THREE.MathUtils.damp(currentRotationY, targetRotationY, 8.0, dt);

        bottleGroup.rotation.y = currentRotationY;
        reflectionGroup.rotation.y = currentRotationY;

        // Grounded commercial product turn (barely-perceptible tilt poise, flush on glass)
        const tilt = Math.sin(elapsed * 0.72) * (reducedMotion ? 0.005 : 0.016);
        mainBottle.pose.rotation.x = tilt;
        reflectedBottle.pose.rotation.x = -tilt;

        // Smoothly glide sweeping overhead studio accent light across metallic bevels
        sweepLight.position.x = Math.sin(elapsed * 0.85) * 4.4;
        sweepLight.position.z = 3.2 + Math.cos(elapsed * 0.85) * 1.8;
        sweepLight.position.y = 1.4 + Math.sin(elapsed * 0.55) * 0.9;

        renderer.render(scene, camera);
      }

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    renderer.render(scene, camera);
    setSceneReady(true);
    if (isSoftwareGl) {
      afterDraw(tick);
    } else {
      frameId = requestAnimationFrame(tick);
    }

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener('visibilitychange', onVisibilityChange);
      dom.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerUp);
      dom.removeEventListener('webglcontextlost', onContextLost);

      for (const item of disposables) {
        item.dispose();
      }
      renderer.dispose();
      if (dom.parentNode === container) {
        container.removeChild(dom);
      }
    };
  }, []);

  if (fallbackActive) {
    return (
      <div className="absolute inset-0 w-full h-full bg-black">
        {!fallbackLoaded && (
          <div aria-hidden="true" className="absolute inset-0 skeleton-shimmer-dark" />
        )}
        <img
          src={HERO_IMAGE_URL}
          alt="Frasco de perfume oscuro con detalles dorados rodeado de ámbar e incienso"
          onLoad={() => setFallbackLoaded(true)}
          className={`absolute inset-0 w-full h-full object-cover object-[72%_center] sm:object-[68%_center] transition-opacity duration-500 ${
            fallbackLoaded ? 'opacity-100' : 'opacity-0'
          }`}
        />
      </div>
    );
  }

  return (
    <div aria-hidden="true" className="absolute inset-0 w-full h-full bg-black">
      <div
        ref={mountRef}
        className="absolute inset-0 w-full h-full select-none touch-pan-y bg-black"
      />
      <div
        className={`pointer-events-none absolute inset-0 flex items-start sm:items-center justify-center sm:justify-end px-8 pt-10 sm:pt-0 sm:pr-[12%] lg:pr-[16%] transition-opacity duration-500 ${
          sceneReady ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <div className="flex flex-col items-center">
          <div className="w-16 sm:w-20 h-11 sm:h-14 rounded-t-xl rounded-b-sm skeleton-shimmer-dark border border-white/10" />
          <div className="w-9 sm:w-11 h-3 skeleton-shimmer-dark border-x border-white/10" />
          <div className="w-32 sm:w-40 lg:w-44 h-44 sm:h-52 lg:h-56 rounded-2xl skeleton-shimmer-dark border border-white/10" />
        </div>
      </div>
    </div>
  );
}
