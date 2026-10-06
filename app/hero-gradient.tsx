"use client";

/* eslint-disable @next/next/no-img-element */

import { Mesh, Program, Renderer, Texture, Triangle, Vec2 } from "ogl";
import { useEffect, useRef, useState } from "react";

const HERO_SEGMENTS = 48;
const HERO_ZOOM = 1.25;
const HERO_ANCHOR = new Vec2(0.5, 0.5);
const SCROLL_WARP = 0.03;

const VERTEX = `
precision highp float;
attribute vec2 position;
attribute vec2 uv;
varying vec2 vUv;

void main() {
  vUv = uv;
  gl_Position = vec4(position, 0.0, 1.0);
}
`;

const FRAGMENT = `
precision mediump float;
uniform sampler2D uTexture;
uniform vec2 uResolution;
varying vec2 vUv;
uniform float uImageAspect;
uniform vec3 uOverlayColorWhite;
uniform float uMotionValue;
uniform float uRotation;
uniform float uSegments;
uniform float uOverlayDark;
uniform float uOverlayLight;
uniform float uZoom;
uniform vec2 uPan;
uniform vec2 uAnchor;
uniform float uWarp;

void main() {
  float canvasAspect = uResolution.x / uResolution.y;
  float rotationRadians = uRotation * (3.14159265 / 180.0);
  vec2 scaledUV = vUv;
  vec2 cropScale = vec2(1.0);

  if (uImageAspect > canvasAspect) {
    float scale = canvasAspect / uImageAspect;
    cropScale.x = scale;
    scaledUV.x = vUv.x * scale + uAnchor.x * (1.0 - scale);
  } else {
    float scale = uImageAspect / canvasAspect;
    cropScale.y = scale;
    scaledUV.y = vUv.y * scale + uAnchor.y * (1.0 - scale);
  }

  vec2 rotatedUV = vec2(
    cos(rotationRadians) * (scaledUV.x - 0.5) - sin(rotationRadians) * (scaledUV.y - 0.5) + 0.5,
    sin(rotationRadians) * (scaledUV.x - 0.5) + cos(rotationRadians) * (scaledUV.y - 0.5) + 0.5
  );

  float sliceProgress = fract(rotatedUV.x * uSegments + uMotionValue);
  float amplitude = 0.015;
  rotatedUV.x += amplitude * sin(sliceProgress * 3.14159265 * 2.0) * (1.0 - 0.5 * abs(sliceProgress - 0.5));

  vec2 finalUV = vec2(
    cos(-rotationRadians) * (rotatedUV.x - 0.5) - sin(-rotationRadians) * (rotatedUV.y - 0.5) + 0.5,
    sin(-rotationRadians) * (rotatedUV.x - 0.5) + cos(-rotationRadians) * (rotatedUV.y - 0.5) + 0.5
  );

  vec2 sampleUV = (finalUV - uAnchor) / uZoom + uAnchor;
  sampleUV += uPan;

  if (uWarp != 0.0) {
    vec2 amp = uWarp * cropScale / uZoom;
    sampleUV.y += amp.y * sin(vUv.x * 3.14159265);
    sampleUV.x += amp.x * 0.35 * sin(vUv.y * 3.14159265 * 2.0);
  }

  vec2 tileIndex = floor(sampleUV);
  vec2 oddTile = mod(tileIndex, 2.0);
  vec2 mirroredUV = mix(fract(sampleUV), 1.0 - fract(sampleUV), oddTile);
  vec4 color = texture2D(uTexture, mirroredUV);

  if (uOverlayDark > 0.0) {
    float blackOverlayAlpha = 0.05 * (1.0 - abs(sin(sliceProgress * 3.14159265 * 0.5 + 1.57))) * (uOverlayDark / 100.0);
    color.rgb *= (1.0 - blackOverlayAlpha);
  }

  if (uOverlayLight > 0.0) {
    float whiteOverlayAlpha = 0.15 * (1.0 - abs(sin(sliceProgress * 3.14159265 * 0.7 - 0.7))) * (uOverlayLight / 100.0);
    color.rgb = mix(color.rgb, uOverlayColorWhite, whiteOverlayAlpha);
  }

  gl_FragColor = color;
}
`;

function canUseWebGL() {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      canvas.getContext("webgl2") ||
        canvas.getContext("webgl") ||
        canvas.getContext("experimental-webgl"),
    );
  } catch {
    return false;
  }
}

export default function HeroGradient() {
  const frameRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const image = imageRef.current;

    if (!image) {
      return;
    }

    if (image.complete && image.naturalWidth > 0) {
      setLoaded(true);
      return;
    }

    const handleLoad = () => setLoaded(true);
    image.addEventListener("load", handleLoad);

    return () => image.removeEventListener("load", handleLoad);
  }, []);

  useEffect(() => {
    const frame = frameRef.current;
    const image = imageRef.current;

    if (
      !loaded ||
      !frame ||
      !image ||
      !image.naturalWidth ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !canUseWebGL()
    ) {
      return;
    }

    let renderer: Renderer;

    try {
      renderer = new Renderer({
        alpha: false,
        depth: false,
        dpr: Math.min(window.devicePixelRatio, 2),
      });
    } catch {
      return;
    }

    const gl = renderer.gl;
    gl.clearColor(0, 0, 0, 1);
    gl.canvas.style.cssText =
      "position:absolute;inset:0;width:100%;height:100%;pointer-events:none;";
    frame.appendChild(gl.canvas);
    image.style.opacity = "0";

    const texture = new Texture(gl, {
      generateMipmaps: false,
      image,
      magFilter: gl.LINEAR,
      minFilter: gl.LINEAR,
      wrapS: gl.CLAMP_TO_EDGE,
      wrapT: gl.CLAMP_TO_EDGE,
    });
    texture.needsUpdate = true;

    const pan = new Vec2(0, 0);
    const panTarget = new Vec2(0, 0);
    const panBounds = {
      maxX: 0,
      maxY: 0,
      minX: 0,
      minY: 0,
    };
    const resolution = new Vec2(1, 1);
    const imageAspect = image.naturalWidth / image.naturalHeight;
    const geometry = new Triangle(gl);
    const program = new Program(gl, {
      depthTest: false,
      depthWrite: false,
      fragment: FRAGMENT,
      uniforms: {
        uAnchor: { value: HERO_ANCHOR },
        uImageAspect: { value: imageAspect },
        uMotionValue: { value: 0.5 },
        uOverlayColorWhite: { value: [1, 1, 1] },
        uOverlayDark: { value: 80 },
        uOverlayLight: { value: 8 },
        uPan: { value: pan },
        uResolution: { value: resolution },
        uRotation: { value: 0 },
        uSegments: { value: HERO_SEGMENTS },
        uTexture: { value: texture },
        uWarp: { value: 0 },
        uZoom: { value: HERO_ZOOM },
      },
      vertex: VERTEX,
    });
    const mesh = new Mesh(gl, { geometry, program });
    let animationFrame = 0;
    let resizeTimer = 0;
    let lastScrollY = window.scrollY;
    let scrollDelta = 0;
    let warp = 0;
    let warpTarget = 0;

    const updatePanBounds = () => {
      const canvasAspect = renderer.width / renderer.height || 1;
      const imageWider = imageAspect > canvasAspect;
      const visibleX = imageWider ? canvasAspect / imageAspect : 1;
      const visibleY = imageWider ? 1 : imageAspect / canvasAspect;
      const overflowX = Math.max(0, 1 - visibleX / HERO_ZOOM);
      const overflowY = Math.max(0, 1 - visibleY / HERO_ZOOM);

      panBounds.minX = -HERO_ANCHOR.x * overflowX;
      panBounds.maxX = (1 - HERO_ANCHOR.x) * overflowX;
      panBounds.minY = -HERO_ANCHOR.y * overflowY;
      panBounds.maxY = (1 - HERO_ANCHOR.y) * overflowY;
      panTarget.x = Math.max(
        panBounds.minX,
        Math.min(panBounds.maxX, panTarget.x),
      );
      panTarget.y = Math.max(
        panBounds.minY,
        Math.min(panBounds.maxY, panTarget.y),
      );
      pan.x = Math.max(panBounds.minX, Math.min(panBounds.maxX, pan.x));
      pan.y = Math.max(panBounds.minY, Math.min(panBounds.maxY, pan.y));
    };

    const resize = () => {
      const width = frame.clientWidth || window.innerWidth;
      const height = frame.clientHeight || window.innerHeight;

      renderer.setSize(width, height);
      resolution.set(width, height);
      updatePanBounds();
    };

    const handleResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(resize, 150);
    };

    const handleMouseMove = (event: MouseEvent) => {
      const x = event.clientX / window.innerWidth - 0.5;
      const y = event.clientY / window.innerHeight - 0.5;

      panTarget.x = Math.max(
        panBounds.minX,
        Math.min(panBounds.maxX, -2 * x * 0.09),
      );
      panTarget.y = Math.max(
        panBounds.minY,
        Math.min(panBounds.maxY, 2 * y * 0.09),
      );
    };

    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      scrollDelta += currentScrollY - lastScrollY;
      lastScrollY = currentScrollY;
    };

    const render = () => {
      animationFrame = window.requestAnimationFrame(render);
      pan.x += (panTarget.x - pan.x) * 0.08;
      pan.y += (panTarget.y - pan.y) * 0.08;
      program.uniforms.uPan.value.set(pan.x, pan.y);

      const nextWarp = 0.0035 * scrollDelta * SCROLL_WARP;
      scrollDelta = 0;
      warpTarget = Math.max(
        -SCROLL_WARP,
        Math.min(SCROLL_WARP, 0.88 * warpTarget + nextWarp),
      );
      warp += (warpTarget - warp) * 0.12;
      program.uniforms.uWarp.value = warp;

      renderer.render({
        scene: mesh,
        sort: false,
        update: false,
      });
    };

    resize();
    render();
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize);

    return () => {
      window.cancelAnimationFrame(animationFrame);
      window.clearTimeout(resizeTimer);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
      image.style.opacity = "";

      if (gl.canvas.parentNode) {
        gl.canvas.parentNode.removeChild(gl.canvas);
      }

      gl.deleteTexture(texture.texture);
      program.remove();
      geometry.remove();
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    };
  }, [loaded]);

  return (
    <div ref={frameRef} className="hero__shader" aria-hidden="true">
      <img
        ref={imageRef}
        src="/sharvesh-hero-bg.svg"
        alt=""
        className="hero__shader-image"
      />
    </div>
  );
}
