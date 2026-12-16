"use client";

import { useCallback, useEffect, useRef, useState, type FocusEvent, type KeyboardEvent } from "react";

interface UseCardCarouselOptions {
  itemCount: number;
  itemSelector: string;
  defaultPerView?: number;
  intervalMs?: number;
}

/**
 * Manages responsive scroll-snap card carousels with intersection-aware auto-advance.
 */
export function useCardCarousel({
  itemCount,
  itemSelector,
  defaultPerView = 3,
  intervalMs = 5500,
}: UseCardCarouselOptions) {
  const trackRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [maxIndex, setMaxIndex] = useState(Math.max(0, itemCount - defaultPerView));
  const [visible, setVisible] = useState(false);
  const [pausedByUser, setPausedByUser] = useState(false);

  const getMetrics = useCallback(() => {
    const track = trackRef.current;
    if (!track) return null;
    const card = track.querySelector<HTMLElement>(itemSelector);
    if (!card) return null;
    const styles = window.getComputedStyle(track);
    const gap = parseFloat(styles.columnGap || styles.gap || "0") || 0;
    const step = card.offsetWidth + gap;
    const perView = Math.max(1, Math.round((track.clientWidth + gap) / step));
    const max = Math.max(0, itemCount - perView);
    return { track, step, max };
  }, [itemCount, itemSelector]);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const observer = new IntersectionObserver(([entry]) => {
      setVisible(entry.isIntersecting);
    });
    observer.observe(section);

    const updateBounds = () => {
      const m = getMetrics();
      if (!m) return;
      setMaxIndex(m.max);
      setActive((curr) => Math.min(curr, m.max));
    };
    updateBounds();

    const resizeObserver = new ResizeObserver(updateBounds);
    resizeObserver.observe(track);

    return () => {
      observer.disconnect();
      resizeObserver.disconnect();
    };
  }, [getMetrics]);

  const goTo = useCallback(
    (index: number) => {
      const m = getMetrics();
      if (!m) return;
      const next = index > m.max ? 0 : index < 0 ? m.max : index;
      setActive(next);
      m.track.scrollTo({ left: next * m.step, behavior: "smooth" });
    },
    [getMetrics]
  );

  useEffect(() => {
    if (!visible || pausedByUser || maxIndex === 0) return;
    const timer = window.setTimeout(() => goTo(active + 1), intervalMs);
    return () => window.clearTimeout(timer);
  }, [visible, pausedByUser, active, maxIndex, intervalMs, goTo]);

  const handleScroll = useCallback(() => {
    const m = getMetrics();
    if (!m || m.step <= 0) return;
    const idx = Math.max(0, Math.min(m.max, Math.round(m.track.scrollLeft / m.step)));
    setActive(idx);
  }, [getMetrics]);

  const sectionInteractionProps = {
    onMouseEnter: () => setPausedByUser(true),
    onMouseLeave: () => setPausedByUser(false),
    onFocusCapture: () => setPausedByUser(true),
    onBlurCapture: (e: FocusEvent<HTMLElement>) => {
      if (!e.currentTarget.contains(e.relatedTarget)) setPausedByUser(false);
    },
    onKeyDown: (e: KeyboardEvent<HTMLElement>) => {
      if (e.key === "ArrowLeft") goTo(active - 1);
      if (e.key === "ArrowRight") goTo(active + 1);
    },
  };

  return {
    sectionRef,
    trackRef,
    active,
    maxIndex,
    goTo,
    handleScroll,
    sectionInteractionProps,
  };
}
