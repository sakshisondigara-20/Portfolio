"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import {
  Mesh,
  Program,
  Renderer,
  RenderTarget,
  Triangle,
  Vec2,
  Vec3,
} from "ogl";
import type { OGLRenderingContext } from "ogl";
import { useEffect, useLayoutEffect, useRef, useState } from "react";

const LABEL_SELECTOR = "[data-cursor-label], a.project-card__link";
const FLUID_ZONE_SELECTOR = ".hero, .footer";
const HERO_ZONE_SELECTOR = ".hero";
const DEFAULT_LABEL = "View";

const FLUID_CONFIG = {
  blurRadius: 1.6,
  curlStrength: 0,
  dyeLifetime: 0.5,
  dyeRes: 256,
  edgeSoftness: 1,
  fillOpacity: 1,
  iterations: 12,
  pressureDissipation: 0.8,
  rimWidth: 0,
  simRes: 128,
  splatForce: 12,
  splatRadius: 0.16,
  threshold: 0.4,
  velocityDissipation: 0.8,
};

const DYE_DECAY = Math.pow(
  FLUID_CONFIG.threshold / 0.87,
  1 / (60 * FLUID_CONFIG.dyeLifetime),
);

const BASE_VERTEX = `
precision highp float;
attribute vec2 position;
attribute vec2 uv;
varying vec2 vUv;
varying vec2 vL;
varying vec2 vR;
varying vec2 vT;
varying vec2 vB;
uniform vec2 texelSize;

void main () {
  vUv = uv;
  vL = vUv - vec2(texelSize.x, 0.0);
  vR = vUv + vec2(texelSize.x, 0.0);
  vT = vUv + vec2(0.0, texelSize.y);
  vB = vUv - vec2(0.0, texelSize.y);
  gl_Position = vec4(position, 0.0, 1.0);
}
`;

const CLEAR_SHADER = `
precision mediump float;
precision mediump sampler2D;
varying highp vec2 vUv;
uniform sampler2D uTexture;
uniform float value;

void main () {
  gl_FragColor = value * texture2D(uTexture, vUv);
}
`;

const SPLAT_SHADER = `
precision highp float;
precision highp sampler2D;
varying vec2 vUv;
uniform sampler2D uTarget;
uniform float aspectRatio;
uniform vec3 color;
uniform vec2 point;
uniform float radius;
uniform float uMax;

void main () {
  vec2 p = vUv - point.xy;
  p.x *= aspectRatio;
  vec3 splat = exp(-dot(p, p) / radius) * color;
  vec3 base = texture2D(uTarget, vUv).xyz;

  gl_FragColor = vec4(min(base + splat, vec3(uMax)), 1.0);
}
`;

const ADVECTION_SHADER = `
precision highp float;
precision highp sampler2D;
varying vec2 vUv;
uniform sampler2D uVelocity;
uniform sampler2D uSource;
uniform vec2 texelSize;
uniform vec2 dyeTexelSize;
uniform float dt;
uniform float dissipation;

vec4 bilerp (sampler2D sam, vec2 uv, vec2 tsize) {
  vec2 st = uv / tsize - 0.5;
  vec2 iuv = floor(st);
  vec2 fuv = fract(st);
  vec4 a = texture2D(sam, (iuv + vec2(0.5, 0.5)) * tsize);
  vec4 b = texture2D(sam, (iuv + vec2(1.5, 0.5)) * tsize);
  vec4 c = texture2D(sam, (iuv + vec2(0.5, 1.5)) * tsize);
  vec4 d = texture2D(sam, (iuv + vec2(1.5, 1.5)) * tsize);
  return mix(mix(a, b, fuv.x), mix(c, d, fuv.x), fuv.y);
}

void main () {
  vec2 coord = vUv - dt * bilerp(uVelocity, vUv, texelSize).xy * texelSize;
  gl_FragColor = dissipation * bilerp(uSource, coord, dyeTexelSize);
  gl_FragColor.a = 1.0;
}
`;

const DIVERGENCE_SHADER = `
precision mediump float;
precision mediump sampler2D;
varying highp vec2 vUv;
varying highp vec2 vL;
varying highp vec2 vR;
varying highp vec2 vT;
varying highp vec2 vB;
uniform sampler2D uVelocity;

void main () {
  float L = texture2D(uVelocity, vL).x;
  float R = texture2D(uVelocity, vR).x;
  float T = texture2D(uVelocity, vT).y;
  float B = texture2D(uVelocity, vB).y;
  vec2 C = texture2D(uVelocity, vUv).xy;

  if (vL.x < 0.0) { L = -C.x; }
  if (vR.x > 1.0) { R = -C.x; }
  if (vT.y > 1.0) { T = -C.y; }
  if (vB.y < 0.0) { B = -C.y; }

  float div = 0.5 * (R - L + T - B);
  gl_FragColor = vec4(div, 0.0, 0.0, 1.0);
}
`;

const CURL_SHADER = `
precision mediump float;
precision mediump sampler2D;
varying highp vec2 vL;
varying highp vec2 vR;
varying highp vec2 vT;
varying highp vec2 vB;
uniform sampler2D uVelocity;

void main () {
  float L = texture2D(uVelocity, vL).y;
  float R = texture2D(uVelocity, vR).y;
  float T = texture2D(uVelocity, vT).x;
  float B = texture2D(uVelocity, vB).x;
  float vorticity = R - L - T + B;
  gl_FragColor = vec4(0.5 * vorticity, 0.0, 0.0, 1.0);
}
`;

const VORTICITY_SHADER = `
precision highp float;
precision highp sampler2D;
varying vec2 vUv;
varying vec2 vL;
varying vec2 vR;
varying vec2 vT;
varying vec2 vB;
uniform sampler2D uVelocity;
uniform sampler2D uCurl;
uniform float curl;
uniform float dt;

void main () {
  float L = texture2D(uCurl, vL).x;
  float R = texture2D(uCurl, vR).x;
  float T = texture2D(uCurl, vT).x;
  float B = texture2D(uCurl, vB).x;
  float C = texture2D(uCurl, vUv).x;

  vec2 force = 0.5 * vec2(abs(T) - abs(B), abs(R) - abs(L));
  force /= length(force) + 0.0001;
  force *= curl * C;
  force.y *= -1.0;

  vec2 velocity = texture2D(uVelocity, vUv).xy;
  gl_FragColor = vec4(velocity + force * dt, 0.0, 1.0);
}
`;

const PRESSURE_SHADER = `
precision mediump float;
precision mediump sampler2D;
varying highp vec2 vUv;
varying highp vec2 vL;
varying highp vec2 vR;
varying highp vec2 vT;
varying highp vec2 vB;
uniform sampler2D uPressure;
uniform sampler2D uDivergence;

void main () {
  float L = texture2D(uPressure, vL).x;
  float R = texture2D(uPressure, vR).x;
  float T = texture2D(uPressure, vT).x;
  float B = texture2D(uPressure, vB).x;
  float divergence = texture2D(uDivergence, vUv).x;
  float pressure = (L + R + B + T - divergence) * 0.25;
  gl_FragColor = vec4(pressure, 0.0, 0.0, 1.0);
}
`;

const GRADIENT_SUBTRACT_SHADER = `
precision mediump float;
precision mediump sampler2D;
varying highp vec2 vUv;
varying highp vec2 vL;
varying highp vec2 vR;
varying highp vec2 vT;
varying highp vec2 vB;
uniform sampler2D uPressure;
uniform sampler2D uVelocity;

void main () {
  float L = texture2D(uPressure, vL).x;
  float R = texture2D(uPressure, vR).x;
  float T = texture2D(uPressure, vT).x;
  float B = texture2D(uPressure, vB).x;
  vec2 velocity = texture2D(uVelocity, vUv).xy;
  velocity.xy -= vec2(R - L, T - B);
  gl_FragColor = vec4(velocity, 0.0, 1.0);
}
`;

const BLUR_SHADER = `
precision highp float;
varying vec2 vUv;
uniform sampler2D uTexture;
uniform vec2 uDir;

void main () {
  vec4 c = texture2D(uTexture, vUv) * 0.2270270270;
  c += texture2D(uTexture, vUv + uDir * 1.3846153846) * 0.3162162162;
  c += texture2D(uTexture, vUv - uDir * 1.3846153846) * 0.3162162162;
  c += texture2D(uTexture, vUv + uDir * 3.2307692308) * 0.0702702703;
  c += texture2D(uTexture, vUv - uDir * 3.2307692308) * 0.0702702703;
  gl_FragColor = c;
}
`;

const DISPLAY_SHADER = `
precision highp float;
varying vec2 vUv;
uniform sampler2D tFluid;
uniform vec3 uColor;
uniform vec3 uRimColor;
uniform float uThreshold;
uniform float uSoftness;
uniform float uFillOpacity;
uniform float uRimWidth;
uniform vec2 uTexel;
uniform vec2 uInvRes;

void main() {
  float d = texture2D(tFluid, vUv).r;

  float gu = texture2D(tFluid, vUv + vec2(uTexel.x, 0.0)).r
           - texture2D(tFluid, vUv - vec2(uTexel.x, 0.0)).r;
  float gv = texture2D(tFluid, vUv + vec2(0.0, uTexel.y)).r
           - texture2D(tFluid, vUv - vec2(0.0, uTexel.y)).r;
  vec2 grad = vec2(gu / (2.0 * uTexel.x), gv / (2.0 * uTexel.y));

  float w = max(length(grad * uInvRes), 0.0001) * uSoftness;
  float fill = smoothstep(uThreshold - w, uThreshold + w, d);

  float rim = 0.0;
  if (uRimWidth > 0.0) {
    rim = smoothstep(uThreshold - uRimWidth - w, uThreshold - uRimWidth + w, d)
        - smoothstep(uThreshold + uRimWidth - w, uThreshold + uRimWidth + w, d);
  }

  vec3 col = mix(uColor, uRimColor, rim);
  float a = max(fill * uFillOpacity, rim);
  gl_FragColor = vec4(col, a);
}
`;

type TextureFormat = {
  format: number;
  internalFormat: number;
};

type DoubleTarget = {
  read: RenderTarget;
  setSize: (width: number, height: number) => void;
  swap: () => void;
  write: RenderTarget;
};

type Splat = {
  dx: number;
  dy: number;
  x: number;
  y: number;
};

function supportRenderTextureFormat(
  gl: OGLRenderingContext,
  internalFormat: number,
  format: number,
  type: number,
) {
  const texture = gl.createTexture();
  const framebuffer = gl.createFramebuffer();

  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texImage2D(
    gl.TEXTURE_2D,
    0,
    internalFormat,
    4,
    4,
    0,
    format,
    type,
    null,
  );

  gl.bindFramebuffer(gl.FRAMEBUFFER, framebuffer);
  gl.framebufferTexture2D(
    gl.FRAMEBUFFER,
    gl.COLOR_ATTACHMENT0,
    gl.TEXTURE_2D,
    texture,
    0,
  );

  const status = gl.checkFramebufferStatus(gl.FRAMEBUFFER);

  gl.deleteTexture(texture);
  gl.deleteFramebuffer(framebuffer);

  return status === gl.FRAMEBUFFER_COMPLETE;
}

function getSupportedFormat(
  gl: OGLRenderingContext,
  internalFormat: number,
  format: number,
  type: number,
): TextureFormat {
  const gl2 = gl as WebGL2RenderingContext;

  if (!supportRenderTextureFormat(gl, internalFormat, format, type)) {
    if (internalFormat === gl2.R16F) {
      return getSupportedFormat(gl, gl2.RG16F, gl2.RG, type);
    }

    if (internalFormat === gl2.RG16F) {
      return getSupportedFormat(gl, gl2.RGBA16F, gl.RGBA, type);
    }

    return {
      format: gl.RGBA,
      internalFormat: gl.RGBA,
    };
  }

  return { format, internalFormat };
}

function getResolution(resolution: number, width: number, height: number) {
  let aspectRatio = width / height;

  if (aspectRatio < 1) {
    aspectRatio = 1 / aspectRatio;
  }

  const min = Math.round(resolution);
  const max = Math.round(resolution * aspectRatio);

  if (width > height) {
    return { height: min, width: max };
  }

  return { height: max, width: min };
}

function createDoubleTarget(
  gl: OGLRenderingContext,
  width: number,
  height: number,
  type: number,
  format: TextureFormat,
  minFilter: number,
  magFilter: number,
): DoubleTarget {
  let read = new RenderTarget(gl, {
    depth: false,
    format: format.format,
    height,
    internalFormat: format.internalFormat,
    magFilter,
    minFilter,
    type,
    width,
  });
  let write = new RenderTarget(gl, {
    depth: false,
    format: format.format,
    height,
    internalFormat: format.internalFormat,
    magFilter,
    minFilter,
    type,
    width,
  });

  return {
    get read() {
      return read;
    },
    get write() {
      return write;
    },
    setSize(nextWidth: number, nextHeight: number) {
      read.setSize(nextWidth, nextHeight);
      write.setSize(nextWidth, nextHeight);
    },
    swap() {
      const temp = read;
      read = write;
      write = temp;
    },
  };
}

function createProgram(
  gl: OGLRenderingContext,
  geometry: Triangle,
  fragment: string,
  uniforms: Record<string, { value: unknown }>,
) {
  return new Mesh(gl, {
    geometry,
    program: new Program(gl, {
      depthTest: false,
      depthWrite: false,
      fragment,
      uniforms,
      vertex: BASE_VERTEX,
    }),
  });
}

function FluidCursorLayer({
  active,
  enabled,
}: {
  active: boolean;
  enabled: boolean;
}) {
  const layerRef = useRef<HTMLDivElement>(null);
  const activeRef = useRef(active);

  useEffect(() => {
    activeRef.current = active;
  }, [active]);

  useEffect(() => {
    const layer = layerRef.current;

    if (
      !enabled ||
      !layer ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !window.matchMedia("(pointer: fine)").matches
    ) {
      return;
    }

    let renderer: Renderer;

    try {
      renderer = new Renderer({
        alpha: true,
        depth: false,
        dpr: Math.min(window.devicePixelRatio, 2),
        premultipliedAlpha: false,
      });
    } catch {
      return;
    }

    const gl = renderer.gl;
    const gl2 = gl as WebGL2RenderingContext;
    const halfFloatType = renderer.isWebgl2
      ? gl2.HALF_FLOAT
      : (
          gl.getExtension("OES_texture_half_float") as
            | OES_texture_half_float
            | null
        )?.HALF_FLOAT_OES;

    if (!halfFloatType) {
      return;
    }

    const linearFiltering = renderer.isWebgl2
      ? gl.getExtension("OES_texture_float_linear")
      : gl.getExtension("OES_texture_half_float_linear");
    const rgba = renderer.isWebgl2
      ? getSupportedFormat(gl, gl2.RGBA16F, gl.RGBA, halfFloatType)
      : { format: gl.RGBA, internalFormat: gl.RGBA };
    const rg = renderer.isWebgl2
      ? getSupportedFormat(gl, gl2.RG16F, gl2.RG, halfFloatType)
      : rgba;
    const red = renderer.isWebgl2
      ? getSupportedFormat(gl, gl2.R16F, gl2.RED, halfFloatType)
      : rgba;
    const filter = linearFiltering ? gl.LINEAR : gl.NEAREST;
    const geometry = new Triangle(gl);
    const texelSize = { value: new Vec2(1, 1) };
    const dyeTexelSize = { value: new Vec2(1, 1) };
    const splats: Splat[] = [];
    const lastPoint = new Vec2();
    let hasLastPoint = false;
    let lastFrameTime = performance.now();
    let animationFrame = 0;
    let sim = { height: 1, width: 1 };
    let dye = { height: 1, width: 1 };

    gl.clearColor(0, 0, 0, 0);
    gl.canvas.style.cssText =
      "position:absolute;inset:0;width:100%;height:100%;pointer-events:none;";
    layer.appendChild(gl.canvas);

    const clear = createProgram(gl, geometry, CLEAR_SHADER, {
      texelSize,
      uTexture: { value: null },
      value: { value: FLUID_CONFIG.pressureDissipation },
    });
    const splat = createProgram(gl, geometry, SPLAT_SHADER, {
      aspectRatio: { value: 1 },
      color: { value: new Vec3() },
      point: { value: new Vec2() },
      radius: { value: FLUID_CONFIG.splatRadius / 100 },
      texelSize,
      uMax: { value: 1 },
      uTarget: { value: null },
    });
    const advection = createProgram(gl, geometry, ADVECTION_SHADER, {
      dissipation: { value: 1 },
      dt: { value: 0.016 },
      dyeTexelSize,
      texelSize,
      uSource: { value: null },
      uVelocity: { value: null },
    });
    const divergence = createProgram(gl, geometry, DIVERGENCE_SHADER, {
      texelSize,
      uVelocity: { value: null },
    });
    const curl = createProgram(gl, geometry, CURL_SHADER, {
      texelSize,
      uVelocity: { value: null },
    });
    const vorticity = createProgram(gl, geometry, VORTICITY_SHADER, {
      curl: { value: FLUID_CONFIG.curlStrength },
      dt: { value: 0.016 },
      texelSize,
      uCurl: { value: null },
      uVelocity: { value: null },
    });
    const pressure = createProgram(gl, geometry, PRESSURE_SHADER, {
      texelSize,
      uDivergence: { value: null },
      uPressure: { value: null },
    });
    const gradientSubtract = createProgram(
      gl,
      geometry,
      GRADIENT_SUBTRACT_SHADER,
      {
        texelSize,
        uPressure: { value: null },
        uVelocity: { value: null },
      },
    );
    const blur = createProgram(gl, geometry, BLUR_SHADER, {
      texelSize,
      uDir: { value: new Vec2() },
      uTexture: { value: null },
    });
    const display = createProgram(gl, geometry, DISPLAY_SHADER, {
      tFluid: { value: null },
      texelSize,
      uColor: { value: new Vec3(1, 1, 1) },
      uFillOpacity: { value: FLUID_CONFIG.fillOpacity },
      uInvRes: { value: new Vec2(1 / 1920, 1 / 1080) },
      uRimColor: { value: new Vec3(1, 1, 1) },
      uRimWidth: { value: FLUID_CONFIG.rimWidth },
      uSoftness: { value: FLUID_CONFIG.edgeSoftness },
      uTexel: { value: new Vec2(1, 1) },
      uThreshold: { value: FLUID_CONFIG.threshold },
    });

    let velocity: DoubleTarget;
    let dyeTarget: DoubleTarget;
    let pressureTarget: DoubleTarget;
    let divergenceTarget: RenderTarget;
    let curlTarget: RenderTarget;
    let blurX: RenderTarget;
    let blurY: RenderTarget;

    const render = (scene: Mesh, target?: RenderTarget) => {
      renderer.render({
        scene,
        sort: false,
        target,
        update: false,
      });
    };

    const resize = () => {
      const width = layer.clientWidth || window.innerWidth;
      const height = layer.clientHeight || window.innerHeight;

      renderer.setSize(width, height);
      display.program.uniforms.uInvRes.value.set(
        1 / gl.canvas.width,
        1 / gl.canvas.height,
      );

      sim = getResolution(FLUID_CONFIG.simRes, width, height);
      dye = getResolution(FLUID_CONFIG.dyeRes, width, height);

      texelSize.value.set(1 / sim.width, 1 / sim.height);
      dyeTexelSize.value.set(1 / dye.width, 1 / dye.height);
      display.program.uniforms.uTexel.value.set(1 / dye.width, 1 / dye.height);
      splat.program.uniforms.radius.value = FLUID_CONFIG.splatRadius / 100;

      if (!velocity) {
        velocity = createDoubleTarget(
          gl,
          sim.width,
          sim.height,
          halfFloatType,
          rg,
          filter,
          filter,
        );
        dyeTarget = createDoubleTarget(
          gl,
          dye.width,
          dye.height,
          halfFloatType,
          rgba,
          filter,
          filter,
        );
        pressureTarget = createDoubleTarget(
          gl,
          sim.width,
          sim.height,
          halfFloatType,
          red,
          gl.NEAREST,
          gl.NEAREST,
        );
        divergenceTarget = new RenderTarget(gl, {
          depth: false,
          format: red.format,
          height: sim.height,
          internalFormat: red.internalFormat,
          magFilter: gl.NEAREST,
          minFilter: gl.NEAREST,
          type: halfFloatType,
          width: sim.width,
        });
        curlTarget = new RenderTarget(gl, {
          depth: false,
          format: red.format,
          height: sim.height,
          internalFormat: red.internalFormat,
          magFilter: gl.NEAREST,
          minFilter: gl.NEAREST,
          type: halfFloatType,
          width: sim.width,
        });
        blurX = new RenderTarget(gl, {
          depth: false,
          format: rgba.format,
          height: dye.height,
          internalFormat: rgba.internalFormat,
          magFilter: filter,
          minFilter: filter,
          type: halfFloatType,
          width: dye.width,
        });
        blurY = new RenderTarget(gl, {
          depth: false,
          format: rgba.format,
          height: dye.height,
          internalFormat: rgba.internalFormat,
          magFilter: filter,
          minFilter: filter,
          type: halfFloatType,
          width: dye.width,
        });

        return;
      }

      velocity.setSize(sim.width, sim.height);
      pressureTarget.setSize(sim.width, sim.height);
      divergenceTarget.setSize(sim.width, sim.height);
      curlTarget.setSize(sim.width, sim.height);
      dyeTarget.setSize(dye.width, dye.height);
      blurX.setSize(dye.width, dye.height);
      blurY.setSize(dye.width, dye.height);
    };

    const applySplat = ({ dx, dy, x, y }: Splat) => {
      const uniforms = splat.program.uniforms;

      uniforms.aspectRatio.value = renderer.width / renderer.height;
      uniforms.point.value.set(x, y);
      uniforms.uMax.value = 1000000;
      uniforms.uTarget.value = velocity.read.texture;
      uniforms.color.value.set(dx, dy, 1);
      render(splat, velocity.write);
      velocity.swap();

      uniforms.uMax.value = 1;
      uniforms.uTarget.value = dyeTarget.read.texture;
      uniforms.color.value.set(1, 1, 1);
      render(splat, dyeTarget.write);
      dyeTarget.swap();
    };

    const queueSplat = (
      x: number,
      y: number,
      dx: number,
      dy: number,
    ) => {
      splats.push({ dx, dy, x, y });
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (!activeRef.current) {
        hasLastPoint = false;
        return;
      }

      const rect = gl.canvas.getBoundingClientRect();

      if (!rect.width || !rect.height) {
        return;
      }

      if (!hasLastPoint) {
        hasLastPoint = true;
        lastPoint.set(event.clientX, event.clientY);
        return;
      }

      const dx = event.clientX - lastPoint.x;
      const dy = event.clientY - lastPoint.y;

      lastPoint.set(event.clientX, event.clientY);

      if (dx || dy) {
        queueSplat(
          (event.clientX - rect.left) / rect.width,
          1 - (event.clientY - rect.top) / rect.height,
          dx * FLUID_CONFIG.splatForce,
          -dy * FLUID_CONFIG.splatForce,
        );
      }
    };

    const handlePointerLeave = () => {
      hasLastPoint = false;
    };

    const tick = (time: number) => {
      animationFrame = window.requestAnimationFrame(tick);

      const dt = Math.min((time - lastFrameTime) / 1000, 1 / 30);
      const scaledFrame = 60 * dt;

      lastFrameTime = time;
      renderer.autoClear = false;

      for (let index = splats.length - 1; index >= 0; index -= 1) {
        applySplat(splats.splice(index, 1)[0]);
      }

      curl.program.uniforms.uVelocity.value = velocity.read.texture;
      render(curl, curlTarget);

      vorticity.program.uniforms.uVelocity.value = velocity.read.texture;
      vorticity.program.uniforms.uCurl.value = curlTarget.texture;
      vorticity.program.uniforms.dt.value = dt;
      render(vorticity, velocity.write);
      velocity.swap();

      divergence.program.uniforms.uVelocity.value = velocity.read.texture;
      render(divergence, divergenceTarget);

      clear.program.uniforms.uTexture.value = pressureTarget.read.texture;
      clear.program.uniforms.value.value = FLUID_CONFIG.pressureDissipation;
      render(clear, pressureTarget.write);
      pressureTarget.swap();

      pressure.program.uniforms.uDivergence.value = divergenceTarget.texture;

      for (let index = 0; index < FLUID_CONFIG.iterations; index += 1) {
        pressure.program.uniforms.uPressure.value = pressureTarget.read.texture;
        render(pressure, pressureTarget.write);
        pressureTarget.swap();
      }

      gradientSubtract.program.uniforms.uPressure.value =
        pressureTarget.read.texture;
      gradientSubtract.program.uniforms.uVelocity.value = velocity.read.texture;
      render(gradientSubtract, velocity.write);
      velocity.swap();

      advection.program.uniforms.dt.value = dt;
      advection.program.uniforms.dyeTexelSize.value.set(
        1 / sim.width,
        1 / sim.height,
      );
      advection.program.uniforms.uVelocity.value = velocity.read.texture;
      advection.program.uniforms.uSource.value = velocity.read.texture;
      advection.program.uniforms.dissipation.value = Math.pow(
        FLUID_CONFIG.velocityDissipation,
        scaledFrame,
      );
      render(advection, velocity.write);
      velocity.swap();

      advection.program.uniforms.dyeTexelSize.value.set(
        1 / dye.width,
        1 / dye.height,
      );
      advection.program.uniforms.uVelocity.value = velocity.read.texture;
      advection.program.uniforms.uSource.value = dyeTarget.read.texture;
      advection.program.uniforms.dissipation.value = Math.pow(
        DYE_DECAY,
        scaledFrame,
      );
      render(advection, dyeTarget.write);
      dyeTarget.swap();

      blur.program.uniforms.uTexture.value = dyeTarget.read.texture;
      blur.program.uniforms.uDir.value.set(
        FLUID_CONFIG.blurRadius / dye.width,
        0,
      );
      render(blur, blurX);

      blur.program.uniforms.uTexture.value = blurX.texture;
      blur.program.uniforms.uDir.value.set(
        0,
        FLUID_CONFIG.blurRadius / dye.height,
      );
      render(blur, blurY);

      renderer.autoClear = true;
      display.program.uniforms.tFluid.value = blurY.texture;
      render(display);
    };

    resize();
    animationFrame = window.requestAnimationFrame(tick);

    window.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });
    window.addEventListener("resize", resize);
    document.addEventListener("mouseleave", handlePointerLeave);

    return () => {
      window.cancelAnimationFrame(animationFrame);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("resize", resize);
      document.removeEventListener("mouseleave", handlePointerLeave);

      if (gl.canvas.parentNode) {
        gl.canvas.parentNode.removeChild(gl.canvas);
      }

      gl.getExtension("WEBGL_lose_context")?.loseContext();
    };
  }, [enabled]);

  return (
    <div
      ref={layerRef}
      className={`cursor-fluid${active ? " cursor-fluid--active" : ""}`}
      aria-hidden="true"
    />
  );
}

export default function CursorEffects() {
  const shouldReduceMotion = useReducedMotion();
  const labelRef = useRef<HTMLSpanElement>(null);
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);
  const springX = useSpring(mouseX, { damping: 35, stiffness: 500, mass: 0.5 });
  const springY = useSpring(mouseY, { damping: 35, stiffness: 500, mass: 0.5 });
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [fluidActive, setFluidActive] = useState(false);
  const [labelState, setLabelState] = useState({
    label: DEFAULT_LABEL,
    open: false,
  });
  const [labelWidth, setLabelWidth] = useState(88);
  const cursorHasLabel = labelState.open;
  const customCursorActive = visible;

  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const sync = () => setEnabled(finePointer.matches && !reducedMotion.matches);

    sync();
    finePointer.addEventListener("change", sync);
    reducedMotion.addEventListener("change", sync);

    return () => {
      finePointer.removeEventListener("change", sync);
      reducedMotion.removeEventListener("change", sync);
    };
  }, []);

  useEffect(() => {
    if (!enabled) {
      return;
    }

    const root = document.documentElement;
    let animationFrame = 0;
    let currentLightX = 84;
    let currentLightY = 88;
    let currentLightAlpha = 0.16;
    let targetLightX = currentLightX;
    let targetLightY = currentLightY;
    let targetLightAlpha = currentLightAlpha;

    const renderHeroLight = () => {
      currentLightX += (targetLightX - currentLightX) * 0.12;
      currentLightY += (targetLightY - currentLightY) * 0.12;
      currentLightAlpha += (targetLightAlpha - currentLightAlpha) * 0.1;

      root.style.setProperty("--hero-light-x", `${currentLightX.toFixed(2)}%`);
      root.style.setProperty("--hero-light-y", `${currentLightY.toFixed(2)}%`);
      root.style.setProperty(
        "--hero-light-alpha",
        currentLightAlpha.toFixed(3),
      );

      animationFrame = window.requestAnimationFrame(renderHeroLight);
    };

    const updateHeroLight = (event: MouseEvent, active: boolean) => {
      if (!active) {
        targetLightX = 84;
        targetLightY = 88;
        targetLightAlpha = 0.16;
        return;
      }

      const viewportWidth = Math.max(window.innerWidth, 1);
      const viewportHeight = Math.max(window.innerHeight, 1);
      const x = event.clientX / viewportWidth;
      const y = event.clientY / viewportHeight;
      const bottomStrength = Math.min(1, Math.max(0, (y - 0.22) / 0.78));

      targetLightX = (1 - x) * 100;
      targetLightY = Math.max(54, y * 100);
      targetLightAlpha = 0.12 + bottomStrength * 0.58;
    };

    animationFrame = window.requestAnimationFrame(renderHeroLight);

    const updateHoverState = (eventTarget: EventTarget | null) => {
      if (!(eventTarget instanceof Element)) {
        setFluidActive(false);
        setLabelState((current) =>
          current.open ? { label: current.label, open: false } : current,
        );
        return;
      }

      const nextFluidActive = Boolean(
        eventTarget.closest(FLUID_ZONE_SELECTOR),
      );
      const nextHeroActive = Boolean(eventTarget.closest(HERO_ZONE_SELECTOR));

      setFluidActive((current) =>
        current === nextFluidActive ? current : nextFluidActive,
      );
      return nextHeroActive;
    };

    const updateLabelState = (eventTarget: EventTarget | null) => {
      if (!(eventTarget instanceof Element)) {
        setLabelState((current) =>
          current.open ? { label: current.label, open: false } : current,
        );
        return;
      }

      const labelElement = eventTarget.closest<HTMLElement>(LABEL_SELECTOR);
      const nextLabel =
        labelElement?.getAttribute("data-cursor-label") || DEFAULT_LABEL;

      if (!labelElement) {
        setLabelState((current) =>
          current.open ? { label: current.label, open: false } : current,
        );
        return;
      }

      setLabelState((current) =>
        current.open && current.label === nextLabel
          ? current
          : { label: nextLabel, open: true },
      );
    };

    const handleMouseMove = (event: MouseEvent) => {
      if (event.clientX <= 0 && event.clientY <= 0) {
        return;
      }

      const heroActive = updateHoverState(event.target);
      updateLabelState(event.target);
      updateHeroLight(event, Boolean(heroActive));

      if (shouldReduceMotion) {
        mouseX.jump(event.clientX);
        mouseY.jump(event.clientY);
      } else {
        mouseX.set(event.clientX);
        mouseY.set(event.clientY);
      }

      setVisible(true);
    };

    const handleMouseOver = (event: MouseEvent) => {
      const heroActive = updateHoverState(event.target);
      updateLabelState(event.target);
      updateHeroLight(event, Boolean(heroActive));
    };

    const handleMouseLeave = () => {
      targetLightX = 84;
      targetLightY = 88;
      targetLightAlpha = 0.16;
      setVisible(false);
      setFluidActive(false);
      setLabelState((current) =>
        current.open ? { label: current.label, open: false } : current,
      );
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseover", handleMouseOver);
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseover", handleMouseOver);
      document.removeEventListener("mouseleave", handleMouseLeave);
      window.cancelAnimationFrame(animationFrame);
      root.style.removeProperty("--hero-light-x");
      root.style.removeProperty("--hero-light-y");
      root.style.removeProperty("--hero-light-alpha");
    };
  }, [enabled, mouseX, mouseY, shouldReduceMotion]);

  useEffect(() => {
    document.body.classList.toggle(
      "custom-cursor-active",
      enabled && customCursorActive,
    );
  }, [customCursorActive, enabled]);

  useEffect(() => {
    return () => {
      document.body.classList.remove("custom-cursor-active");
    };
  }, []);

  useLayoutEffect(() => {
    if (labelRef.current) {
      setLabelWidth(Math.round(labelRef.current.offsetWidth) + 44);
    }
  }, [labelState.label, labelState.open]);

  if (!enabled) {
    return null;
  }

  const cursorSize = cursorHasLabel ? labelWidth : 16;
  const cursorHeight = cursorHasLabel ? 40 : 16;
  const shouldRenderCursor = customCursorActive;

  return (
    <>
      <FluidCursorLayer active={fluidActive} enabled={enabled && visible} />

      {shouldRenderCursor ? (
        <motion.div
          aria-hidden="true"
          className={`cursor-main${cursorHasLabel ? " cursor-main--label" : ""}`}
          style={{
            x: springX,
            y: springY,
            translateX: "-50%",
            translateY: "-50%",
          }}
          animate={{
            width: cursorSize,
            height: cursorHeight,
            opacity: visible ? 1 : 0,
          }}
          transition={{ type: "spring", damping: 30, stiffness: 400, mass: 0.5 }}
        >
          <motion.span
            ref={labelRef}
            animate={{ opacity: cursorHasLabel ? 1 : 0 }}
            transition={{ duration: cursorHasLabel ? 0.18 : 0.1 }}
          >
            {labelState.label}
          </motion.span>
        </motion.div>
      ) : null}
    </>
  );
}
