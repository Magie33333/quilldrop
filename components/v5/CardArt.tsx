"use client";
/* eslint-disable @next/next/no-img-element */

import { useEffect, useRef, useState } from "react";
import { LOCAL_COLOPHON_IDS, type Card } from "./model";

const LOCAL_ILLUMINATIONS_FALLBACK = [
  "/illuminations/eadwine-scribe.jpg",
  "/illuminations/bohemian-lion.jpg",
  "/illuminations/knight-vs-snail.jpg",
  "/illuminations/wenceslas-initial.jpg",
  "/illuminations/astrolabe-spheres.jpg",
  "/illuminations/killer-rabbit.jpg",
];

function getDeterministicFallbackImg(card: Card): string {
  const str = String(card.id || card.title || "0");
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash * 31 + str.charCodeAt(i)) >>> 0;
  }
  return LOCAL_ILLUMINATIONS_FALLBACK[hash % LOCAL_ILLUMINATIONS_FALLBACK.length];
}

export default function CardArt({
  card,
  alt,
  disableCrop = false,
  eager = false,
  useThumb = false,
}: {
  card: Card;
  alt: string;
  disableCrop?: boolean;
  eager?: boolean;
  useThumb?: boolean;
}) {
  return (
    <CardArtInner
      key={`${card.id}-${disableCrop ? "full" : "crop"}-${useThumb ? "thumb" : "hi"}`}
      card={card}
      alt={alt}
      disableCrop={disableCrop}
      eager={eager}
      useThumb={useThumb}
    />
  );
}

function CardArtInner({
  card,
  alt,
  disableCrop = false,
  eager = false,
  useThumb = false,
}: {
  card: Card;
  alt: string;
  disableCrop?: boolean;
  eager?: boolean;
  useThumb?: boolean;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const [containerSize, setContainerSize] = useState<{ w: number; h: number } | null>(null);
  const [naturalSize, setNaturalSize] = useState<{ w: number; h: number } | null>(null);
  const [attemptIndex, setAttemptIndex] = useState(0);

  const idStr = String(card.id);
  const hasLocal = LOCAL_COLOPHON_IDS.has(idStr);
  const localThumb = hasLocal ? `/thumbs/colophons/${idStr}.jpg` : null;
  const localColophon = hasLocal ? `/colophons/${idStr}.jpg` : null;

  const candidateUrls: string[] = [];
  if (useThumb && localThumb) candidateUrls.push(localThumb);
  if (localColophon) candidateUrls.push(localColophon);
  if (card.imageUrl && card.imageUrl !== localColophon) candidateUrls.push(card.imageUrl);
  if (card.remoteImageUrl && !candidateUrls.includes(card.remoteImageUrl)) candidateUrls.push(card.remoteImageUrl);
  candidateUrls.push(getDeterministicFallbackImg(card));

  const currentSrc = candidateUrls[Math.min(attemptIndex, candidateUrls.length - 1)];
  const isUsingFallbackArt = attemptIndex >= candidateUrls.length - 1;

  const cropW = Number(card.crop_w);
  const cropH = Number(card.crop_h);
  const cropX = Number(card.crop_x) || 0;
  const cropY = Number(card.crop_y) || 0;

  const hasCrop =
    !disableCrop &&
    !isUsingFallbackArt &&
    card.crop_w !== undefined &&
    card.crop_w !== null &&
    !isNaN(cropW) &&
    cropW > 5 &&
    !isNaN(cropH) &&
    cropH > 5 &&
    !(cropW >= 99.5 && cropH >= 99.5 && cropX <= 0.5 && cropY <= 0.5);

  useEffect(() => {
    const rafId = requestAnimationFrame(() => {
      const img = imgRef.current;
      if (img && img.complete && img.naturalWidth > 0 && img.naturalHeight > 0) {
        setNaturalSize((prev) =>
          prev && prev.w === img.naturalWidth ? prev : { w: img.naturalWidth, h: img.naturalHeight }
        );
      }
    });
    return () => cancelAnimationFrame(rafId);
  }, [currentSrc]);

  useEffect(() => {
    if (!containerRef.current || !hasCrop) return;
    const el = containerRef.current;
    const measure = () => {
      if (el.clientWidth > 0 && el.clientHeight > 0) {
        setContainerSize({ w: el.clientWidth, h: el.clientHeight });
      }
    };
    measure();
    if (typeof ResizeObserver !== "undefined") {
      const ro = new ResizeObserver(() => measure());
      ro.observe(el);
      return () => ro.disconnect();
    }
  }, [hasCrop]);

  const handleLoad = (e: React.SyntheticEvent<HTMLImageElement>) => {
    const img = e.currentTarget;
    if (img.naturalWidth > 0 && img.naturalHeight > 0) {
      setNaturalSize({ w: img.naturalWidth, h: img.naturalHeight });
    }
  };

  const handleError = () => {
    if (attemptIndex < candidateUrls.length - 1) {
      setAttemptIndex((i) => i + 1);
      setNaturalSize(null);
    }
  };

  if (!hasCrop) {
    return (
      <img
        ref={imgRef}
        src={currentSrc}
        alt={alt}
        loading={eager || Boolean(localColophon) ? "eager" : "lazy"}
        decoding={eager || Boolean(localColophon) ? "sync" : "async"}
        onLoad={handleLoad}
        onError={handleError}
        style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
      />
    );
  }

  let imgStyle: React.CSSProperties = {
    width: "100%",
    height: "100%",
    objectFit: "cover",
  };

  if (containerSize && naturalSize && containerSize.w > 0 && containerSize.h > 0) {
    const cropXPx = (cropX / 100) * naturalSize.w;
    const cropYPx = (cropY / 100) * naturalSize.h;
    const cropWPx = (cropW / 100) * naturalSize.w;
    const cropHPx = (cropH / 100) * naturalSize.h;

    const uniformScale = Math.min(containerSize.w / cropWPx, containerSize.h / cropHPx);
    const renderW = naturalSize.w * uniformScale;
    const renderH = naturalSize.h * uniformScale;

    const offsetX = (containerSize.w - cropWPx * uniformScale) / 2;
    const offsetY = (containerSize.h - cropHPx * uniformScale) / 2;

    let renderLeft = offsetX - cropXPx * uniformScale;
    let renderTop = offsetY - cropYPx * uniformScale;

    if (renderW >= containerSize.w) {
      renderLeft = Math.min(0, Math.max(containerSize.w - renderW, renderLeft));
    } else {
      renderLeft = (containerSize.w - renderW) / 2;
    }

    if (renderH >= containerSize.h) {
      renderTop = Math.min(0, Math.max(containerSize.h - renderH, renderTop));
    } else {
      renderTop = (containerSize.h - renderH) / 2;
    }

    imgStyle = {
      position: "absolute",
      maxWidth: "none",
      maxHeight: "none",
      width: `${renderW}px`,
      height: `${renderH}px`,
      left: `${renderLeft}px`,
      top: `${renderTop}px`,
    };
  }

  return (
    <div
      ref={containerRef}
      style={{
        width: "100%",
        height: "100%",
        position: "relative",
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <img
        ref={imgRef}
        src={currentSrc}
        alt={alt}
        loading={eager || Boolean(localColophon) ? "eager" : "lazy"}
        decoding={eager || Boolean(localColophon) ? "sync" : "async"}
        onLoad={handleLoad}
        onError={handleError}
        style={imgStyle}
      />
    </div>
  );
}
