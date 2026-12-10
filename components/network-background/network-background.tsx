"use client";

import { useEffect, useRef } from "react";
import "./network-background.css";

interface NetworkBackgroundProps {
  id: string;
  color?: number;
  backgroundColor?: number;
  points?: number;
  maxDistance?: number;
  spacing?: number;
}

export default function NetworkBackground({
  id,
  color = 0x1688ff,
  backgroundColor = 0xf8fafc,
  points = 9,
  maxDistance = 21,
  spacing = 18,
}: NetworkBackgroundProps) {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined" || !mountRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let vantaEffect: any = null;

    const loadScript = (src: string): Promise<void> => {
      return new Promise((resolve, reject) => {
        const existing = document.querySelector(`script[src="${src}"]`);
        if (existing) {
          if ((existing as any).dataset.loaded === "true") {
            resolve();
            return;
          }
          existing.addEventListener("load", () => resolve());
          existing.addEventListener("error", (e) => reject(e));
          return;
        }
        const script = document.createElement("script");
        script.src = src;
        script.async = true;
        script.onload = () => {
          (script as any).dataset.loaded = "true";
          resolve();
        };
        script.onerror = (e) => reject(e);
        document.head.appendChild(script);
      });
    };

    const init = async () => {
      try {
        if (!(window as any).THREE) {
          await loadScript("https://cdnjs.cloudflare.com/ajax/libs/three.js/r134/three.min.js");
        }
        if (!(window as any).VANTA || !(window as any).VANTA.NET) {
          await loadScript("https://cdn.jsdelivr.net/npm/vanta@0.5.24/dist/vanta.net.min.js");
        }

        if (mountRef.current && (window as any).VANTA && (window as any).VANTA.NET) {
          vantaEffect = (window as any).VANTA.NET({
            el: mountRef.current,
            mouseControls: true,
            touchControls: true,
            gyroControls: false,
            minHeight: 200,
            minWidth: 200,
            scale: 1,
            scaleMobile: 0.8,
            showDots: true,
            color,
            backgroundColor,
            points,
            maxDistance,
            spacing,
          });
        }
      } catch (err) {
        console.error("Vanta initialization failed:", err);
      }
    };

    init();

    return () => {
      if (vantaEffect && typeof vantaEffect.destroy === "function") {
        vantaEffect.destroy();
      }
    };
  }, [color, backgroundColor, points, maxDistance, spacing]);

  return <div id={id} ref={mountRef} className="network-bg-container" aria-hidden="true" />;
}
