import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Globe, Pause, Play } from 'lucide-react';
import { PORTFOLIO, type PortfolioProject } from '../data/content';
import { ResilientImage } from '../components/ResilientImage';

interface WorkSectionProps {
  reducedMotion: boolean;
  isMobile: boolean;
}

function PortfolioCard({
  project,
  suppressClickRef,
}: {
  project: PortfolioProject;
  suppressClickRef: React.MutableRefObject<boolean>;
}) {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (suppressClickRef.current) {
      e.preventDefault();
    }
  };

  return (
    <a
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      draggable={false}
      onClick={handleClick}
      className="group flex flex-col w-[calc(100vw-2.5rem)] max-w-[360px] sm:max-w-none sm:w-[400px] lg:w-[440px] shrink-0 apple-tile-elevated p-4 sm:p-5 hover:-translate-y-1 transition-all duration-300 select-none"
    >
      {/* Clean Live Website Frame */}
      <div className="relative aspect-[16/10] w-full rounded-[16px] sm:rounded-[18px] overflow-hidden border border-[var(--border)] bg-[#1D1D1F] shrink-0">
        <div
          aria-hidden="true"
          className="absolute top-0 left-0 right-0 z-20 h-7 px-3 flex items-center justify-between bg-[#1D1D1F]/90 backdrop-blur-md border-b border-white/10"
        >
          <div className="flex items-center gap-1.5 shrink-0">
            <span className="w-2 h-2 rounded-full bg-white/25" />
            <span className="w-2 h-2 rounded-full bg-white/20" />
            <span className="w-2 h-2 rounded-full bg-white/15" />
          </div>
          <span className="font-mono text-[10px] text-white/70 truncate max-w-[65%] px-2">
            {project.displayUrl}
          </span>
          <Globe className="w-3 h-3 text-white/45 shrink-0" />
        </div>

        <ResilientImage
          src={project.shot.url}
          alt={project.shot.alt}
          fallbackGradient={project.shot.fallback}
          containerClassName="w-full h-full pt-7"
          className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03] pointer-events-none"
          fallbackOverlay={
            <div className="text-center px-6">
              <p className="text-[11px] font-medium text-white/60 mb-1.5">{project.industry}</p>
              <p className="font-display text-2xl font-semibold text-white">{project.name}</p>
              <p className="font-mono text-xs text-white/60 mt-1.5">{project.displayUrl}</p>
            </div>
          }
        />
      </div>

      {/* Minimal Card Heading & Subheading */}
      <div className="mt-4 px-1 flex-1 flex flex-col">
        <p className="text-xs text-[var(--text-muted)] truncate">
          {project.industry} · {project.type}
        </p>

        <div className="mt-1.5 flex items-center justify-between gap-3">
          <h3 className="font-display text-lg sm:text-xl font-semibold tracking-[-0.022em] text-[var(--text)] truncate">
            {project.name}
          </h3>
          <span className="apple-link text-xs whitespace-nowrap shrink-0">
            <span>Live</span>
            <ChevronRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
          </span>
        </div>
      </div>
    </a>
  );
}

export function WorkSection({ reducedMotion, isMobile }: WorkSectionProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const firstSetRef = useRef<HTMLDivElement>(null);

  const [isPaused, setIsPaused] = useState(reducedMotion);
  const [isDragging, setIsDragging] = useState(false);

  const offsetRef = useRef(0);
  const targetOffsetDeltaRef = useRef(0);
  const currentSpeedRef = useRef(reducedMotion ? 0 : 40);
  const singleSetWidthRef = useRef(0);
  const isHoveredRef = useRef(false);
  const isPausedRef = useRef(reducedMotion);
  const dragStateRef = useRef({
    active: false,
    startX: 0,
    lastX: 0,
    moved: 0,
    velocity: 0,
  });
  const suppressClickRef = useRef(false);

  useEffect(() => {
    isPausedRef.current = isPaused;
  }, [isPaused]);

  const measureSetWidth = useCallback(() => {
    const firstSet = firstSetRef.current;
    if (!firstSet) return;
    singleSetWidthRef.current = firstSet.offsetWidth + 20;
  }, []);

  useEffect(() => {
    measureSetWidth();
    const ro = new ResizeObserver(measureSetWidth);
    if (firstSetRef.current) ro.observe(firstSetRef.current);
    return () => ro.disconnect();
  }, [measureSetWidth]);

  useEffect(() => {
    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      rafId = window.requestAnimationFrame(tick);
      if (document.hidden) {
        lastTime = now;
        return;
      }

      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      const setWidth = singleSetWidthRef.current;
      const track = trackRef.current;
      if (!track || setWidth <= 0) return;

      const shouldAutoDrift =
        !reducedMotion &&
        !isPausedRef.current &&
        !isHoveredRef.current &&
        !dragStateRef.current.active;

      const desiredSpeed = shouldAutoDrift ? 40 : 0;
      currentSpeedRef.current +=
        (desiredSpeed - currentSpeedRef.current) * (1 - Math.exp(-5.5 * dt));

      offsetRef.current += currentSpeedRef.current * dt;

      if (Math.abs(targetOffsetDeltaRef.current) > 0.25) {
        const stepChunk = targetOffsetDeltaRef.current * (1 - Math.exp(-9 * dt));
        offsetRef.current += stepChunk;
        targetOffsetDeltaRef.current -= stepChunk;
      } else if (targetOffsetDeltaRef.current !== 0) {
        offsetRef.current += targetOffsetDeltaRef.current;
        targetOffsetDeltaRef.current = 0;
      }

      if (!dragStateRef.current.active && Math.abs(dragStateRef.current.velocity) > 0.4) {
        offsetRef.current -= dragStateRef.current.velocity * dt;
        dragStateRef.current.velocity *= Math.exp(-5.5 * dt);
      }

      offsetRef.current = ((offsetRef.current % setWidth) + setWidth) % setWidth;
      track.style.transform = `translate3d(${-offsetRef.current.toFixed(2)}px, 0, 0)`;
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [reducedMotion]);

  const stepReel = (direction: -1 | 1) => {
    const cardStep = isMobile ? Math.min(360, window.innerWidth - 40) + 20 : 460;
    targetOffsetDeltaRef.current += direction * cardStep;
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    dragStateRef.current = {
      active: true,
      startX: e.clientX,
      lastX: e.clientX,
      moved: 0,
      velocity: 0,
    };
    suppressClickRef.current = false;
    setIsDragging(true);
    if (e.pointerType === 'mouse') {
      e.currentTarget.setPointerCapture(e.pointerId);
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragStateRef.current;
    if (!drag.active) return;

    const dx = e.clientX - drag.lastX;
    drag.lastX = e.clientX;
    drag.moved += Math.abs(dx);
    if (drag.moved > 7) {
      suppressClickRef.current = true;
    }

    offsetRef.current -= dx;
    drag.velocity = dx * 32;
  };

  const endDrag = () => {
    if (!dragStateRef.current.active) return;
    dragStateRef.current.active = false;
    setIsDragging(false);
    window.setTimeout(() => {
      suppressClickRef.current = false;
    }, 60);
  };

  return (
    <section
      id="work"
      className="relative bg-[var(--bg-subtle)] py-16 sm:py-24 lg:py-28 overflow-hidden"
    >
      <div className="site-container mb-8 sm:mb-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-3">
          <div>
            <p className="apple-eyebrow text-[var(--text-muted)] mb-2">Selected Work</p>
            <h2 className="apple-section-title text-[var(--text)]">Shipped releases.</h2>
          </div>

          <p className="text-sm sm:text-base text-[var(--text-muted)]">
            {PORTFOLIO.length} live client websites &amp; software.
          </p>
        </div>
      </div>

      {/* Infinite Auto-Scrolling Tiles */}
      <div
        className={`relative w-full overflow-hidden py-3 pl-5 sm:pl-8 touch-pan-y ${
          isDragging ? 'cursor-grabbing' : 'cursor-grab'
        }`}
        style={{
          maskImage: isMobile
            ? undefined
            : 'linear-gradient(to right, transparent 0%, #000 4%, #000 96%, transparent 100%)',
          WebkitMaskImage: isMobile
            ? undefined
            : 'linear-gradient(to right, transparent 0%, #000 4%, #000 96%, transparent 100%)',
        }}
        onMouseEnter={() => {
          isHoveredRef.current = true;
        }}
        onMouseLeave={() => {
          isHoveredRef.current = false;
          endDrag();
        }}
        onFocusCapture={() => {
          isHoveredRef.current = true;
        }}
        onBlurCapture={() => {
          isHoveredRef.current = false;
        }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
      >
        <div ref={trackRef} className="flex items-stretch gap-5 w-max will-change-transform">
          <div ref={firstSetRef} className="flex items-stretch gap-5 shrink-0">
            {PORTFOLIO.map((project) => (
              <PortfolioCard
                key={`primary-${project.id}`}
                project={project}
                suppressClickRef={suppressClickRef}
              />
            ))}
          </div>

          <div aria-hidden="true" className="flex items-stretch gap-5 shrink-0">
            {PORTFOLIO.map((project) => (
              <PortfolioCard
                key={`mirror-${project.id}`}
                project={project}
                suppressClickRef={suppressClickRef}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Circular Controls */}
      <div className="site-container mt-5 flex items-center justify-end gap-2">
        <button
          type="button"
          onClick={() => stepReel(-1)}
          aria-label="Previous project"
          className="w-11 h-11 rounded-full bg-black/[0.06] dark:bg-white/[0.1] text-[var(--text)] hover:bg-black/[0.12] dark:hover:bg-white/[0.16] flex items-center justify-center transition-colors shrink-0"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <button
          type="button"
          onClick={() => setIsPaused((prev) => !prev)}
          aria-label={isPaused ? 'Resume auto-scroll' : 'Pause auto-scroll'}
          className="w-11 h-11 rounded-full bg-black/[0.06] dark:bg-white/[0.1] text-[var(--text)] hover:bg-black/[0.12] dark:hover:bg-white/[0.16] flex items-center justify-center transition-colors shrink-0"
        >
          {isPaused ? <Play className="w-4 h-4 ml-0.5" /> : <Pause className="w-4 h-4" />}
        </button>

        <button
          type="button"
          onClick={() => stepReel(1)}
          aria-label="Next project"
          className="w-11 h-11 rounded-full bg-black/[0.06] dark:bg-white/[0.1] text-[var(--text)] hover:bg-black/[0.12] dark:hover:bg-white/[0.16] flex items-center justify-center transition-colors shrink-0"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </section>
  );
}
