"use client";

import { useEffect, useRef, type ReactNode } from "react";

const NEGATIVE_SRC = "/hero-banner-dark.webp";

export function FooterReveal({
  children,
  invert,
}: {
  children: ReactNode;
  invert: ReactNode;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const invertRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const image = new Image();
    image.src = NEGATIVE_SRC;
    const mask = document.createElement("canvas");
    let frame = 0;
    let tick = 0;

    const hideInvert = () => {
      const invertLayer = invertRef.current;

      if (!invertLayer) {
        return;
      }

      invertLayer.style.visibility = "hidden";
    };

    const paint = () => {
      frame = window.requestAnimationFrame(paint);

      const canvas = canvasRef.current;
      const invertLayer = invertRef.current;
      const footer = canvas?.closest(".footer");
      const fluid = document.querySelector<HTMLCanvasElement>(".cursor-fluid canvas");

      if (!canvas || !invertLayer || !footer || !fluid || !image.complete || !image.naturalWidth) {
        return;
      }

      const rect = footer.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = Math.max(1, Math.round(rect.width * dpr));
      const height = Math.max(1, Math.round(rect.height * dpr));

      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }

      const context = canvas.getContext("2d");

      if (!context) {
        return;
      }

      context.clearRect(0, 0, width, height);

      const active = document.body.classList.contains("footer-fluid");

      if (!active || rect.width < 1 || rect.height < 1) {
        hideInvert();
        return;
      }

      const fluidRect = fluid.getBoundingClientRect();
      const scaleX = fluid.width / Math.max(fluidRect.width, 1);
      const scaleY = fluid.height / Math.max(fluidRect.height, 1);
      const sourceX = (rect.left - fluidRect.left) * scaleX;
      const sourceY = (rect.top - fluidRect.top) * scaleY;
      const sourceWidth = rect.width * scaleX;
      const sourceHeight = rect.height * scaleY;
      const bandY = image.naturalHeight * 0.6;
      const bandHeight = image.naturalHeight * 0.25;

      context.globalCompositeOperation = "source-over";
      context.drawImage(
        image,
        0,
        bandY,
        image.naturalWidth,
        bandHeight,
        0,
        0,
        width,
        height,
      );
      context.globalCompositeOperation = "destination-in";
      context.drawImage(fluid, sourceX, sourceY, sourceWidth, sourceHeight, 0, 0, width, height);
      context.globalCompositeOperation = "source-over";

      tick += 1;

      if (tick % 2 !== 0) {
        return;
      }

      const maskWidth = 160;
      const maskHeight = Math.max(1, Math.round((maskWidth * height) / width));

      if (mask.width !== maskWidth || mask.height !== maskHeight) {
        mask.width = maskWidth;
        mask.height = maskHeight;
      }

      const maskContext = mask.getContext("2d", { willReadFrequently: true });

      if (!maskContext) {
        return;
      }

      maskContext.clearRect(0, 0, maskWidth, maskHeight);
      maskContext.drawImage(
        fluid,
        sourceX,
        sourceY,
        sourceWidth,
        sourceHeight,
        0,
        0,
        maskWidth,
        maskHeight,
      );

      const pixels = maskContext.getImageData(0, 0, maskWidth, maskHeight).data;
      let covered = false;

      for (let index = 3; index < pixels.length; index += 32) {
        if (pixels[index] > 16) {
          covered = true;
          break;
        }
      }

      if (!covered) {
        hideInvert();
        return;
      }

      const url = mask.toDataURL("image/webp", 0.6);
      invertLayer.style.visibility = "visible";
      invertLayer.style.maskImage = `url("${url}")`;
      invertLayer.style.webkitMaskImage = `url("${url}")`;
      invertLayer.style.maskSize = "100% 100%";
      invertLayer.style.webkitMaskSize = "100% 100%";
      invertLayer.style.maskRepeat = "no-repeat";
      invertLayer.style.webkitMaskRepeat = "no-repeat";
      invertLayer.style.maskMode = "alpha";
    };

    frame = window.requestAnimationFrame(paint);

    return () => window.cancelAnimationFrame(frame);
  }, []);

  return (
    <>
      <canvas ref={canvasRef} className="footer__reveal" aria-hidden="true" />
      <div ref={invertRef} className="footer__invert" aria-hidden="true" inert>
        {invert}
      </div>
      {children}
    </>
  );
}
