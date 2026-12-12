export interface LineSegment {
  x1: number
  y1: number
  x2: number
  y2: number
}

export interface ChartBounds {
  width: number
  height: number
  padLeft: number
  padRight: number
  padTop: number
  padBottom: number
  minX: number
  maxX: number
  minY: number
  maxY: number
}

export const DEFAULT_CHART_BOUNDS: ChartBounds = {
  width: 560,
  height: 420,
  padLeft: 64,
  padRight: 32,
  padTop: 28,
  padBottom: 56,
  minX: 0,
  maxX: 200,
  minY: 0,
  maxY: 200,
}

/**
 * Clips a line y = m*x + b strictly to the box [minX, maxX] x [minY, maxY]
 * so SVG curves never overflow outside chart axes.
 */
export function clipLineToBox(
  m: number,
  b: number,
  minX: number,
  maxX: number,
  minY: number,
  maxY: number
): LineSegment | null {
  const eps = 1e-9
  const pts: Array<{ x: number; y: number }> = []

  const addIfUnique = (x: number, y: number) => {
    if (x < minX - eps || x > maxX + eps || y < minY - eps || y > maxY + eps) return
    const clampedX = Math.max(minX, Math.min(maxX, x))
    const clampedY = Math.max(minY, Math.min(maxY, y))
    const exists = pts.some(
      (p) => Math.abs(p.x - clampedX) < 1e-5 && Math.abs(p.y - clampedY) < 1e-5
    )
    if (!exists) {
      pts.push({ x: clampedX, y: clampedY })
    }
  }

  // Intersections with left and right boundaries (x = minX, x = maxX)
  addIfUnique(minX, m * minX + b)
  addIfUnique(maxX, m * maxX + b)

  // Intersections with bottom and top boundaries (y = minY, y = maxY)
  if (Math.abs(m) > eps) {
    addIfUnique((minY - b) / m, minY)
    addIfUnique((maxY - b) / m, maxY)
  }

  if (pts.length < 2) return null

  // Sort left-to-right (or bottom-to-top if vertical)
  pts.sort((a, bPt) => (a.x !== bPt.x ? a.x - bPt.x : a.y - bPt.y))

  return {
    x1: pts[0].x,
    y1: pts[0].y,
    x2: pts[pts.length - 1].x,
    y2: pts[pts.length - 1].y,
  }
}

export function createCoordMapper(bounds: ChartBounds) {
  const plotW = bounds.width - bounds.padLeft - bounds.padRight
  const plotH = bounds.height - bounds.padTop - bounds.padBottom

  const toX = (x: number) =>
    bounds.padLeft + ((x - bounds.minX) / (bounds.maxX - bounds.minX)) * plotW

  const toY = (y: number) =>
    bounds.padTop + plotH - ((y - bounds.minY) / (bounds.maxY - bounds.minY)) * plotH

  const clampX = (x: number) => Math.max(bounds.minX, Math.min(bounds.maxX, x))
  const clampY = (y: number) => Math.max(bounds.minY, Math.min(bounds.maxY, y))

  return { toX, toY, clampX, clampY, plotW, plotH }
}

export function formatSk(value: number, decimals = 1): string {
  return value.toFixed(decimals).replace('.', ',')
}
