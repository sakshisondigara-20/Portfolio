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

      const active = document.body.classList.contains("footer-fluid");

      context.clearRect(0, 0, width, height);

      if (!active || rect.width < 1 || rect.height < 1) {
        invertLayer.style.maskImage = "none";
        invertLayer.style.webkitMaskImage = "none";
        return;
      }

      const fluidRect = fluid.getBoundingClientRect();
      const scaleX = fluid.width / fluidRect.width;
      const scaleY = fluid.height / fluidRect.height;

      const cover = Math.max(width / image.naturalWidth, height / image.naturalHeight);
      const coverWidth = image.naturalWidth * cover;
      const coverHeight = image.naturalHeight * cover;

      context.globalCompositeOperation = "source-over";
      context.drawImage(
        image,
        (width - coverWidth) / 2,
        (height - coverHeight) / 2,
        coverWidth,
        coverHeight,
      );
      context.globalCompositeOperation = "destination-in";
      context.drawImage(
        fluid,
        (rect.left - fluidRect.left) * scaleX,
        (rect.top - fluidRect.top) * scaleY,
        rect.width * scaleX,
        rect.height * scaleY,
        0,
        0,
        width,
        height,
      );
      context.globalCompositeOperation = "source-over";

      const maskWidth = 360;
      const maskHeight = Math.max(1, Math.round((maskWidth * height) / width));

      if (mask.width !== maskWidth || mask.height !== maskHeight) {
        mask.width = maskWidth;
        mask.height = maskHeight;
      }

      const maskContext = mask.getContext("2d");

      if (!maskContext) {
        return;
      }

      maskContext.clearRect(0, 0, maskWidth, maskHeight);
      maskContext.drawImage(canvas, 0, 0, maskWidth, maskHeight);

      const url = mask.toDataURL("image/png");
      invertLayer.style.maskImage = `url("${url}")`;
      invertLayer.style.webkitMaskImage = `url("${url}")`;
      invertLayer.style.maskSize = "100% 100%";
      invertLayer.style.webkitMaskSize = "100% 100%";
      invertLayer.style.maskRepeat = "no-repeat";
      invertLayer.style.webkitMaskRepeat = "no-repeat";
      invertLayer.style.maskMode = "alpha";
      invertLayer.style.webkitMaskMode = "alpha";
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
