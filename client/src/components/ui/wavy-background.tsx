"use client";
import { cn } from "@/lib/utils";
import { useEffect, useRef, useState, useCallback, useMemo } from "react";
import { createNoise3D } from "simplex-noise";

export const WavyBackground = ({
  children,
  className,
  containerClassName,
  colors,
  waveWidth,
  backgroundFill,
  blur = 10,
  speed = "fast",
  waveOpacity = 0.5,
  ...props
}: {
  children?: any;
  className?: string;
  containerClassName?: string;
  colors?: string[];
  waveWidth?: number;
  backgroundFill?: string;
  blur?: number;
  speed?: "slow" | "fast";
  waveOpacity?: number;
  [key: string]: any;
}) => {
  const noise = useMemo(() => createNoise3D(), []);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>(0);
  const ntRef = useRef(0);
  const ctxRef = useRef<CanvasRenderingContext2D | null>(null);
  const dimensionsRef = useRef({ w: 0, h: 0 });
  
  const [browserInfo, setBrowserInfo] = useState({
    isFirefox: false,
    isSafari: false,
    prefersReducedMotion: false
  });

  const waveColors = useMemo(() => colors ?? [
    "#38bdf8",
    "#818cf8",
    "#c084fc",
    "#e879f9",
    "#22d3ee",
  ], [colors]);

  const getSpeed = useCallback(() => {
    if (browserInfo.prefersReducedMotion) return 0.0003;
    if (browserInfo.isFirefox) return 0.0008;
    return speed === "fast" ? 0.002 : 0.001;
  }, [speed, browserInfo.isFirefox, browserInfo.prefersReducedMotion]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    
    const ua = navigator.userAgent;
    const isFirefox = ua.includes("Firefox");
    const isSafari = ua.includes("Safari") && !ua.includes("Chrome");
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    
    setBrowserInfo({ isFirefox, isSafari, prefersReducedMotion });
  }, []);

  const drawWave = useCallback((ctx: CanvasRenderingContext2D, n: number) => {
    const { w, h } = dimensionsRef.current;
    const currentSpeed = getSpeed();
    ntRef.current += currentSpeed;
    
    const step = browserInfo.isFirefox ? 8 : 5;
    const waveCount = browserInfo.isFirefox ? 2 : n;
    
    for (let i = 0; i < waveCount; i++) {
      ctx.beginPath();
      ctx.lineWidth = waveWidth || 50;
      ctx.strokeStyle = waveColors[i % waveColors.length];
      
      for (let x = 0; x < w; x += step) {
        const y = noise(x / 800, 0.3 * i, ntRef.current) * 100;
        ctx.lineTo(x, y + h * 0.5);
      }
      ctx.stroke();
      ctx.closePath();
    }
  }, [noise, waveColors, waveWidth, getSpeed, browserInfo.isFirefox]);

  const render = useCallback(() => {
    const ctx = ctxRef.current;
    const canvas = canvasRef.current;
    if (!ctx || !canvas) return;
    
    const { w, h } = dimensionsRef.current;
    
    ctx.globalAlpha = 1;
    ctx.fillStyle = backgroundFill || "black";
    ctx.fillRect(0, 0, w, h);
    ctx.globalAlpha = waveOpacity || 0.5;
    drawWave(ctx, 3);
    
    animationRef.current = requestAnimationFrame(render);
  }, [backgroundFill, waveOpacity, drawWave]);

  const initCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext("2d", { 
      alpha: true,
      desynchronized: !browserInfo.isFirefox
    });
    if (!ctx) return;
    
    ctxRef.current = ctx;
    dimensionsRef.current.w = ctx.canvas.width = window.innerWidth;
    dimensionsRef.current.h = ctx.canvas.height = window.innerHeight;
    
    if (!browserInfo.isFirefox && !browserInfo.prefersReducedMotion) {
      ctx.filter = `blur(${blur}px)`;
    }
    
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = browserInfo.isFirefox ? 'medium' : 'high';
    ntRef.current = 0;
    
    render();
  }, [blur, browserInfo.isFirefox, browserInfo.prefersReducedMotion, render]);

  useEffect(() => {
    initCanvas();
    
    let resizeTimeout: NodeJS.Timeout;
    const handleResize = () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(() => {
        const ctx = ctxRef.current;
        if (!ctx || !ctx.canvas) return;
        
        dimensionsRef.current.w = ctx.canvas.width = window.innerWidth;
        dimensionsRef.current.h = ctx.canvas.height = window.innerHeight;
        
        if (!browserInfo.isFirefox && !browserInfo.prefersReducedMotion) {
          ctx.filter = `blur(${blur}px)`;
        }
      }, 250);
    };
    
    window.addEventListener('resize', handleResize);
    
    return () => {
      cancelAnimationFrame(animationRef.current);
      window.removeEventListener('resize', handleResize);
      clearTimeout(resizeTimeout);
    };
  }, [initCanvas, blur, browserInfo.isFirefox, browserInfo.prefersReducedMotion]);

  const canvasStyle = useMemo(() => ({
    position: 'absolute' as const,
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    willChange: browserInfo.prefersReducedMotion ? 'auto' : 'transform',
    transform: 'translateZ(0)',
    backfaceVisibility: 'hidden' as const,
    ...(browserInfo.isSafari ? { filter: `blur(${blur}px)` } : {}),
    ...(browserInfo.isFirefox ? { filter: `blur(${Math.min(blur, 6)}px)` } : {}),
  }), [browserInfo.isSafari, browserInfo.isFirefox, browserInfo.prefersReducedMotion, blur]);

  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center",
        containerClassName
      )}
    >
      <canvas
        className="absolute inset-0 z-0 pointer-events-none"
        ref={canvasRef}
        id="canvas"
        style={canvasStyle}
      />
      <div className={cn("relative z-20", className)} {...props}>
        {children}
      </div>
    </div>
  );
};
