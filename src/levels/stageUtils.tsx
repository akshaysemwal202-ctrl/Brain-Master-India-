import React, { useRef, useState } from 'react';

export const STAGE_W = 360;
export const STAGE_H = 440;

export interface Point {
  x: number;
  y: number;
}

export function clientToStage(
  clientX: number,
  clientY: number,
  stageEl: HTMLDivElement | null
): Point {
  if (!stageEl) return { x: 0, y: 0 };
  const rect = stageEl.getBoundingClientRect();
  if (rect.width === 0 || rect.height === 0) return { x: 0, y: 0 };
  return {
    x: ((clientX - rect.left) / rect.width) * STAGE_W,
    y: ((clientY - rect.top) / rect.height) * STAGE_H,
  };
}

export function distance(a: Point, b: Point): number {
  const dx = a.x - b.x;
  const dy = a.y - b.y;
  return Math.hypot(dx, dy);
}

export function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val));
}

export interface DraggableProps {
  stageRef: React.RefObject<HTMLDivElement | null>;
  pos: Point;
  onChange: (next: Point) => void;
  onDragEnd?: (pos: Point, movedDistance: number) => void;
  onTap?: () => void;
  disabled?: boolean;
  bounds?: { minX?: number; maxX?: number; minY?: number; maxY?: number };
  width: number;
  height: number;
  zIndex?: number;
  className?: string;
  ariaLabel?: string;
  children: React.ReactNode;
}

/**
 * Unified touch & mouse draggable element positioned in logical 360x440 stage space.
 * Converts logical coordinates to percentage positions so scaling is pixel-perfect on every device.
 */
export const DraggableObj: React.FC<DraggableProps> = ({
  stageRef,
  pos,
  onChange,
  onDragEnd,
  onTap,
  disabled = false,
  bounds,
  width,
  height,
  zIndex = 20,
  className = '',
  ariaLabel,
  children,
}) => {
  const [dragging, setDragging] = useState(false);
  const offsetRef = useRef<Point>({ x: 0, y: 0 });
  const startPosRef = useRef<Point>({ x: 0, y: 0 });
  const latestPosRef = useRef<Point>(pos);
  latestPosRef.current = pos;

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (disabled) return;
    e.stopPropagation();
    e.currentTarget.setPointerCapture(e.pointerId);
    const pt = clientToStage(e.clientX, e.clientY, stageRef.current);
    offsetRef.current = { x: pt.x - pos.x, y: pt.y - pos.y };
    startPosRef.current = { x: pos.x, y: pos.y };
    setDragging(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging || disabled) return;
    e.stopPropagation();
    const pt = clientToStage(e.clientX, e.clientY, stageRef.current);
    let nx = pt.x - offsetRef.current.x;
    let ny = pt.y - offsetRef.current.y;
    if (bounds) {
      if (bounds.minX !== undefined) nx = Math.max(bounds.minX, nx);
      if (bounds.maxX !== undefined) nx = Math.min(bounds.maxX, nx);
      if (bounds.minY !== undefined) ny = Math.max(bounds.minY, ny);
      if (bounds.maxY !== undefined) ny = Math.min(bounds.maxY, ny);
    }
    const next = { x: nx, y: ny };
    latestPosRef.current = next;
    onChange(next);
  };

  const finishDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    e.stopPropagation();
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // Ignore release errors
    }
    setDragging(false);
    const moved = distance(startPosRef.current, latestPosRef.current);
    if (moved < 8 && onTap) {
      onTap();
    }
    if (onDragEnd) {
      onDragEnd(latestPosRef.current, moved);
    }
  };

  return (
    <div
      role="button"
      tabIndex={disabled ? -1 : 0}
      aria-label={ariaLabel}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={finishDrag}
      onPointerCancel={finishDrag}
      onKeyDown={(e) => {
        if ((e.key === 'Enter' || e.key === ' ') && onTap && !disabled) {
          e.preventDefault();
          onTap();
        }
      }}
      style={{
        left: `${((pos.x - width / 2) / STAGE_W) * 100}%`,
        top: `${((pos.y - height / 2) / STAGE_H) * 100}%`,
        width: `${(width / STAGE_W) * 100}%`,
        height: `${(height / STAGE_H) * 100}%`,
        zIndex: dragging ? zIndex + 30 : zIndex,
        touchAction: 'none',
      }}
      className={`absolute select-none flex items-center justify-center ${
        disabled ? 'cursor-default' : dragging ? 'cursor-grabbing scale-105' : 'cursor-grab'
      } transition-transform duration-100 ${className}`}
    >
      {children}
    </div>
  );
};

/**
 * Helper to place non-draggable elements accurately in the 360x440 stage space.
 */
export function stageStyle(x: number, y: number, w: number, h: number, zIndex = 10): React.CSSProperties {
  return {
    position: 'absolute',
    left: `${((x - w / 2) / STAGE_W) * 100}%`,
    top: `${((y - h / 2) / STAGE_H) * 100}%`,
    width: `${(w / STAGE_W) * 100}%`,
    height: `${(h / STAGE_H) * 100}%`,
    zIndex,
  };
}
