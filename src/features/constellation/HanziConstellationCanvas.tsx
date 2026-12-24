import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Crosshair, Minus, Plus } from 'lucide-react';
import {
  CONSTELLATION_PALETTE,
  STAR_Z_ORDER,
  filterNonOverlappingLabels,
  findNearestStarAtWorldPoint,
  getDirectNeighborsForStar,
  getVisibleEdgesForView,
  type ConstellationEdge,
  type ConstellationNode,
  type LabelCandidate,
  type StarStatus,
} from '../../utils/hanziConstellationEngine.ts';

interface HanziConstellationCanvasProps {
  nodes: ConstellationNode[];
  edges: ConstellationEdge[];
  selectedChar: string | null;
  focusTarget: { char: string; nonce: number } | null;
  onSelectChar: (char: string | null) => void;
}

const LEGEND_ITEMS: ReadonlyArray<{ color: string; label: string }> = [
  { color: '#fbbf24', label: 'Vàng: Viết mù' },
  { color: '#e2e8f0', label: 'Bạc: Nhớ nét' },
  { color: '#fb923c', label: 'Đồng: Tập đồ' },
  { color: '#f59e0b', label: 'Cam: Sắp tắt' },
  { color: '#38bdf8', label: 'Xanh: Domino' },
];

export const HanziConstellationCanvas: React.FC<HanziConstellationCanvasProps> = ({
  nodes,
  edges,
  selectedChar,
  focusTarget,
  onSelectChar,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rafRef = useRef<number | null>(null);

  const cameraRef = useRef({ cx: 0, cy: 0, zoom: 0.42 });
  const dragRef = useRef<{
    active: boolean;
    moved: boolean;
    startX: number;
    startY: number;
    startCx: number;
    startCy: number;
  }>({ active: false, moved: false, startX: 0, startY: 0, startCx: 0, startCy: 0 });

  const [hoveredChar, setHoveredChar] = useState<string | null>(null);
  const [renderTick, setRenderTick] = useState(0);

  const activeFocusChar = selectedChar || hoveredChar;

  const nodeMap = useMemo(() => {
    const m = new Map<string, ConstellationNode>();
    for (const n of nodes) m.set(n.char, n);
    return m;
  }, [nodes]);

  const activeNeighbors = useMemo(() => {
    if (!activeFocusChar) return [];
    return getDirectNeighborsForStar(activeFocusChar, nodes, 12);
  }, [activeFocusChar, nodes]);

  const neighborSet = useMemo(
    () => new Set(activeNeighbors.map((x) => x.char)),
    [activeNeighbors]
  );

  const hasDimmingStars = useMemo(
    () => nodes.some((n) => n.status === 'dimming'),
    [nodes]
  );

  const recenterCamera = useCallback(() => {
    if (nodes.length === 0) {
      cameraRef.current = { cx: 0, cy: 0, zoom: 0.6 };
    } else {
      let minX = Infinity;
      let maxX = -Infinity;
      let minY = Infinity;
      let maxY = -Infinity;
      for (const n of nodes) {
        if (n.x < minX) minX = n.x;
        if (n.x > maxX) maxX = n.x;
        if (n.y < minY) minY = n.y;
        if (n.y > maxY) maxY = n.y;
      }
      const rect = containerRef.current?.getBoundingClientRect();
      const w = rect?.width || 800;
      const h = rect?.height || 520;
      const spanX = Math.max(120, maxX - minX);
      const spanY = Math.max(120, maxY - minY);
      const fitZoom = Math.min((w * 0.88) / spanX, (h * 0.88) / spanY);
      cameraRef.current = {
        cx: (minX + maxX) / 2,
        cy: (minY + maxY) / 2,
        zoom: Math.max(0.18, Math.min(2.2, fitZoom)),
      };
    }
    setRenderTick((t) => t + 1);
  }, [nodes]);

  const drawScene = useCallback(
    (pulsePhase = 0) => {
      const canvas = canvasRef.current;
      const container = containerRef.current;
      if (!canvas || !container) return;

      const rect = container.getBoundingClientRect();
      const width = Math.max(100, Math.round(rect.width));
      const height = Math.max(100, Math.round(rect.height));
      const dpr = Math.min(typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1, 2);

      if (canvas.width !== Math.round(width * dpr) || canvas.height !== Math.round(height * dpr)) {
        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
      }

      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      ctx.save();
      ctx.scale(dpr, dpr);

      // Deep night sky background
      ctx.fillStyle = '#0B1120';
      ctx.fillRect(0, 0, width, height);

      const { cx, cy, zoom } = cameraRef.current;
      const toScreenX = (wx: number) => width / 2 + (wx - cx) * zoom;
      const toScreenY = (wy: number) => height / 2 + (wy - cy) * zoom;

      // 1. Edges: overview = intra-cluster only; focus = full neighbor rays (including cross-cluster)
      const visibleEdges = getVisibleEdgesForView(edges, nodes, activeFocusChar);
      if (!activeFocusChar) {
        ctx.lineWidth = 1;
        ctx.strokeStyle = 'rgba(148, 163, 184, 0.12)';
        for (const e of visibleEdges) {
          const n1 = nodeMap.get(e.from);
          const n2 = nodeMap.get(e.to);
          if (!n1 || !n2) continue;
          const x1 = toScreenX(n1.x);
          const y1 = toScreenY(n1.y);
          const x2 = toScreenX(n2.x);
          const y2 = toScreenY(n2.y);
          if (
            (x1 < -60 && x2 < -60) ||
            (x1 > width + 60 && x2 > width + 60) ||
            (y1 < -60 && y2 < -60) ||
            (y1 > height + 60 && y2 > height + 60)
          ) {
            continue;
          }
          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.lineTo(x2, y2);
          ctx.stroke();
        }
      } else {
        ctx.lineWidth = 1.8;
        for (const e of visibleEdges) {
          const n1 = nodeMap.get(e.from);
          const n2 = nodeMap.get(e.to);
          if (!n1 || !n2) continue;
          const targetIsUnlocked =
            n2.status === 'gold' ||
            n2.status === 'silver' ||
            n2.status === 'bronze' ||
            n2.status === 'dimming';
          ctx.strokeStyle = targetIsUnlocked
            ? 'rgba(251, 191, 36, 0.72)'
            : 'rgba(56, 189, 248, 0.65)';
          ctx.beginPath();
          ctx.moveTo(toScreenX(n1.x), toScreenY(n1.y));
          ctx.lineTo(toScreenX(n2.x), toScreenY(n2.y));
          ctx.stroke();
        }
      }

      // 2. Partition stars by strict astronomical Z-order
      const buckets = new Map<StarStatus, ConstellationNode[]>();
      for (const s of STAR_Z_ORDER) buckets.set(s, []);
      for (const n of nodes) {
        buckets.get(n.status)?.push(n);
      }

      const labelCandidates: LabelCandidate[] = [];
      const pulseWave = 0.5 + 0.5 * Math.sin(pulsePhase);

      const drawStar = (node: ConstellationNode) => {
        const sx = toScreenX(node.x);
        const sy = toScreenY(node.y);
        if (sx < -40 || sx > width + 40 || sy < -40 || sy > height + 40) return;

        const isFocused = node.char === activeFocusChar;
        const isNeighbor = neighborSet.has(node.char);
        const dimmedByFocus = Boolean(activeFocusChar) && !isFocused && !isNeighbor;
        const pal = CONSTELLATION_PALETTE[node.status];

        const baseR =
          node.status === 'locked'
            ? Math.max(1.6, Math.min(2.4, node.radius * Math.pow(zoom, 0.25)))
            : node.status === 'domino_ready'
              ? Math.max(3.0, Math.min(4.6, node.radius * Math.pow(zoom, 0.3)))
              : Math.max(4.5, Math.min(13, node.radius * Math.pow(zoom, 0.4)));
        const r = isFocused ? baseR + 2 : baseR;

        ctx.save();
        if (dimmedByFocus) {
          ctx.globalAlpha = 0.35;
        }

        // Halo / Ring styling
        if (isFocused) {
          ctx.strokeStyle = 'rgba(251, 191, 36, 0.85)';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(sx, sy, r + 6.5, 0, Math.PI * 2);
          ctx.stroke();
        } else if (node.status === 'dimming') {
          // Thin pulsing amber outer ring (never a large filled pink/red blob)
          const ringAlpha = 0.25 + 0.45 * pulseWave;
          ctx.strokeStyle = `rgba(245, 158, 11, ${ringAlpha.toFixed(3)})`;
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.arc(sx, sy, r + 3.5 + 2.5 * pulseWave, 0, Math.PI * 2);
          ctx.stroke();
        } else if (node.status !== 'locked') {
          ctx.fillStyle = pal.halo;
          ctx.beginPath();
          ctx.arc(sx, sy, r + (node.status === 'domino_ready' ? 3.0 : 4.5), 0, Math.PI * 2);
          ctx.fill();
        }

        // Star core
        ctx.fillStyle = pal.core;
        ctx.beginPath();
        ctx.arc(sx, sy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        // Collect label candidates with strict priority for collision guard
        let priority = -1;
        if (isFocused) priority = 100;
        else if (isNeighbor) priority = 90;
        else if (node.status === 'gold') priority = 80;
        else if (node.status === 'dimming') priority = 70;
        else if (node.status === 'silver') priority = 60;
        else if (node.status === 'bronze') priority = 50;
        else if (node.status === 'domino_ready' && zoom >= 0.85) priority = 30;
        else if (node.isClusterLead && zoom >= 0.52) priority = 20;
        else if (node.status === 'locked' && zoom >= 1.35) priority = 10;

        if (priority >= 0) {
          labelCandidates.push({
            char: node.char,
            sx,
            sy: sy - r - 9,
            priority,
          });
        }
      };

      // Strict Z-order: locked -> domino_ready -> bronze -> silver -> dimming -> gold
      for (const status of STAR_Z_ORDER) {
        const list = buckets.get(status);
        if (!list) continue;
        for (const node of list) {
          if (node.char !== activeFocusChar) drawStar(node);
        }
      }
      // Draw active/focused star last on very top
      if (activeFocusChar) {
        const focusNode = nodeMap.get(activeFocusChar);
        if (focusNode) drawStar(focusNode);
      }

      // 3. Draw non-overlapping Hanzi labels (22×22 screen-space collision box)
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const approvedLabels = filterNonOverlappingLabels(labelCandidates, 22, 22);
      for (const lbl of approvedLabels) {
        const node = nodeMap.get(lbl.char);
        if (!node) continue;
        const isFocused = node.char === activeFocusChar;
        const isNeighbor = neighborSet.has(node.char);
        const dimmedByFocus = Boolean(activeFocusChar) && !isFocused && !isNeighbor;

        ctx.save();
        if (dimmedByFocus) ctx.globalAlpha = 0.35;
        ctx.font = isFocused
          ? 'bold 16px sans-serif'
          : node.status === 'locked'
            ? '11px sans-serif'
            : 'bold 12px sans-serif';
        ctx.fillStyle =
          isFocused || node.status === 'gold' || node.status === 'silver'
            ? '#FFFFFF'
            : node.status === 'domino_ready'
              ? '#BAE6FD'
              : node.status === 'dimming'
                ? '#FDE68A'
                : 'rgba(226, 232, 240, 0.78)';
        ctx.fillText(lbl.char, lbl.sx, lbl.sy);
        ctx.restore();
      }

      ctx.restore();
    },
    [nodes, edges, nodeMap, activeFocusChar, neighborSet]
  );

  useEffect(() => {
    recenterCamera();
  }, [recenterCamera]);

  useEffect(() => {
    if (!focusTarget) return;
    const target = nodeMap.get(focusTarget.char);
    if (!target) return;
    cameraRef.current = {
      cx: target.x,
      cy: target.y,
      zoom: Math.max(cameraRef.current.zoom, 1.35),
    };
    setRenderTick((t) => t + 1);
  }, [focusTarget, nodeMap]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(() => drawScene(0));
    ro.observe(el);
    return () => ro.disconnect();
  }, [drawScene]);

  useEffect(() => {
    const reducedMotion =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const stopLoop = () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };

    const startIfNeeded = () => {
      stopLoop();
      drawScene(0);
      if (!hasDimmingStars || reducedMotion || document.visibilityState !== 'visible') {
        return;
      }
      const startTime = performance.now();
      const tick = (now: number) => {
        drawScene(((now - startTime) / 1000) * 3.0);
        rafRef.current = requestAnimationFrame(tick);
      };
      rafRef.current = requestAnimationFrame(tick);
    };

    startIfNeeded();
    document.addEventListener('visibilitychange', startIfNeeded);
    return () => {
      stopLoop();
      document.removeEventListener('visibilitychange', startIfNeeded);
    };
  }, [hasDimmingStars, drawScene, renderTick]);

  const toWorldPoint = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    const sx = clientX - rect.left;
    const sy = clientY - rect.top;
    const { cx, cy, zoom } = cameraRef.current;
    return {
      wx: cx + (sx - rect.width / 2) / zoom,
      wy: cy + (sy - rect.height / 2) / zoom,
      zoom,
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = {
      active: true,
      moved: false,
      startX: e.clientX,
      startY: e.clientY,
      startCx: cameraRef.current.cx,
      startCy: cameraRef.current.cy,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (dragRef.current.active) {
      const dx = e.clientX - dragRef.current.startX;
      const dy = e.clientY - dragRef.current.startY;
      if (Math.hypot(dx, dy) > 4) dragRef.current.moved = true;
      const { zoom } = cameraRef.current;
      cameraRef.current.cx = dragRef.current.startCx - dx / zoom;
      cameraRef.current.cy = dragRef.current.startCy - dy / zoom;
      drawScene(0);
      return;
    }

    if (e.pointerType === 'mouse') {
      const wp = toWorldPoint(e.clientX, e.clientY);
      if (!wp) return;
      const hit = findNearestStarAtWorldPoint(nodes, wp.wx, wp.wy, 16 / wp.zoom);
      const nextHover = hit ? hit.char : null;
      if (nextHover !== hoveredChar) {
        setHoveredChar(nextHover);
      }
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const wasDrag = dragRef.current.moved;
    dragRef.current.active = false;
    if (wasDrag) return;

    const wp = toWorldPoint(e.clientX, e.clientY);
    if (!wp) return;
    const hitPx = e.pointerType === 'touch' ? 28 : 18;
    const hit = findNearestStarAtWorldPoint(nodes, wp.wx, wp.wy, hitPx / wp.zoom);
    onSelectChar(hit ? hit.char : null);
  };

  const handleWheel = (e: React.WheelEvent<HTMLCanvasElement>) => {
    e.preventDefault();
    const factor = e.deltaY < 0 ? 1.18 : 0.85;
    cameraRef.current.zoom = Math.max(0.18, Math.min(3.2, cameraRef.current.zoom * factor));
    setRenderTick((t) => t + 1);
  };

  const zoomBy = (factor: number) => {
    cameraRef.current.zoom = Math.max(0.18, Math.min(3.2, cameraRef.current.zoom * factor));
    setRenderTick((t) => t + 1);
  };

  return (
    <div
      ref={containerRef}
      className="relative w-full rounded-3xl overflow-hidden border border-slate-800 bg-slate-950 shadow-xl"
      style={{ height: '520px' }}
    >
      <canvas
        ref={canvasRef}
        className="block w-full h-full"
        style={{ touchAction: 'none', userSelect: 'none', cursor: hoveredChar ? 'pointer' : 'grab' }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerLeave={() => setHoveredChar(null)}
        onPointerUp={handlePointerUp}
        onPointerCancel={() => {
          dragRef.current.active = false;
        }}
        onWheel={handleWheel}
      />

      {/* Compact 1-line astronomical legend (non-blocking pointer-events-none) */}
      <div
        className="pointer-events-none absolute top-3 left-3 px-3 py-1.5 rounded-xl bg-slate-900/90 border border-slate-700 text-slate-300 text-[11px] font-semibold flex flex-wrap items-center gap-x-3 gap-y-1"
      >
        {LEGEND_ITEMS.map((item) => (
          <span key={item.label} className="inline-flex items-center gap-1.5 whitespace-nowrap">
            <span
              style={{
                width: '7px',
                height: '7px',
                borderRadius: '9999px',
                backgroundColor: item.color,
                display: 'inline-block',
              }}
            />
            <span>{item.label}</span>
          </span>
        ))}
      </div>

      {/* Camera controls (mobile-friendly min-h-11) */}
      <div className="absolute bottom-3 right-3 flex items-center gap-1.5">
        <button
          type="button"
          onClick={() => zoomBy(1.25)}
          aria-label="Phóng to bản đồ sao"
          className="min-h-11 px-3 rounded-xl bg-slate-900/90 border border-slate-700 text-white hover:bg-slate-800 cursor-pointer flex items-center justify-center"
        >
          <Plus size={16} />
        </button>
        <button
          type="button"
          onClick={() => zoomBy(0.8)}
          aria-label="Thu nhỏ bản đồ sao"
          className="min-h-11 px-3 rounded-xl bg-slate-900/90 border border-slate-700 text-white hover:bg-slate-800 cursor-pointer flex items-center justify-center"
        >
          <Minus size={16} />
        </button>
        <button
          type="button"
          onClick={recenterCamera}
          aria-label="Căn giữa chòm sao"
          className="min-h-11 px-3 rounded-xl bg-slate-900/90 border border-slate-700 text-white hover:bg-slate-800 cursor-pointer flex items-center gap-1.5 text-xs font-bold"
        >
          <Crosshair size={14} />
          <span className="hidden sm:inline">Căn giữa</span>
        </button>
      </div>
    </div>
  );
};
