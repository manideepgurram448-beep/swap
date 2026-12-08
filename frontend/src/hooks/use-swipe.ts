"use client";

import * as React from "react";

export interface SwipeState {
  x: number;
  y: number;
  rotation: number;
  dragging: boolean;
  direction: "left" | "right" | null;
}

/**
 * Pointer-driven swipe gesture for the discover deck.
 * Works with touch (mobile) and mouse (desktop); keyboard interaction is
 * handled separately by the deck component.
 */
export function useSwipe({
  threshold = 110,
  onSwipe,
  enabled = true,
}: {
  threshold?: number;
  onSwipe: (direction: "left" | "right") => void;
  enabled?: boolean;
}) {
  const [state, setState] = React.useState<SwipeState>({
    x: 0,
    y: 0,
    rotation: 0,
    dragging: false,
    direction: null,
  });
  const start = React.useRef({ x: 0, y: 0, active: false });

  const reset = React.useCallback(() => {
    setState({ x: 0, y: 0, rotation: 0, dragging: false, direction: null });
  }, []);

  const bind = React.useMemo(
    () => ({
      onPointerDown: (e: React.PointerEvent) => {
        if (!enabled) return;
        (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
        start.current = { x: e.clientX, y: e.clientY, active: true };
        setState((s) => ({ ...s, dragging: true }));
      },
      onPointerMove: (e: React.PointerEvent) => {
        if (!start.current.active) return;
        const dx = e.clientX - start.current.x;
        const dy = e.clientY - start.current.y;
        setState({
          x: dx,
          y: dy,
          rotation: dx / 18,
          dragging: true,
          direction: dx > 0 ? "right" : dx < 0 ? "left" : null,
        });
      },
      onPointerUp: () => {
        if (!start.current.active) return;
        start.current.active = false;
        setState((s) => {
          if (Math.abs(s.x) > threshold) {
            onSwipe(s.x > 0 ? "right" : "left");
          }
          return { x: 0, y: 0, rotation: 0, dragging: false, direction: null };
        });
      },
      onPointerCancel: reset,
    }),
    [enabled, onSwipe, reset, threshold],
  );

  return { state, bind, reset };
}
