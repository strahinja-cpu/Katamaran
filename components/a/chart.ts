import { TILE_PAD, WORLD } from "@/lib/route";

/**
 * Paints the visible part of the illustrated chart on a canvas. A small copy of the whole chart
 * is drawn first, so there is never an empty patch while the detailed tiles arrive.
 */
const COLS = 6;
const ROWS = 3;
const TW = WORLD.w / COLS;
const TH = WORLD.h / ROWS;

export type Camera = { x: number; y: number; zoom: number; cx: number; cy: number };

export class Chart {
  private ctx: CanvasRenderingContext2D | null;
  private under: HTMLImageElement | null = null;
  private tiles = new Map<string, HTMLImageElement | "loading">();
  private ratio = 1;
  private w = 0;
  private h = 0;

  constructor(
    private canvas: HTMLCanvasElement,
    private onReady: () => void,
  ) {
    this.ctx = canvas.getContext("2d", { alpha: false });
  }

  start() {
    if (this.under) return;
    this.load("/art/chart/chart-s.webp", (img) => {
      this.under = img;
    });
  }

  resize(w: number, h: number) {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    if (w === this.w && h === this.h && ratio === this.ratio) return;
    this.w = w;
    this.h = h;
    this.ratio = ratio;
    this.canvas.width = Math.round(w * ratio);
    this.canvas.height = Math.round(h * ratio);
  }

  private load(src: string, done: (img: HTMLImageElement) => void) {
    const img = new Image();
    img.decoding = "async";
    img.src = src;
    img
      .decode()
      .then(() => {
        done(img);
        this.onReady();
      })
      .catch(() => {});
  }

  draw({ x, y, zoom, cx, cy }: Camera, detail: boolean) {
    const { ctx, w, h, ratio } = this;
    if (!ctx || !w) return;
    const left = cx - x * zoom;
    const top = cy - y * zoom;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    ctx.fillStyle = "#f8f5eb";
    ctx.fillRect(0, 0, w, h);
    ctx.imageSmoothingQuality = "high";
    if (this.under) ctx.drawImage(this.under, left, top, WORLD.w * zoom, WORLD.h * zoom);
    if (detail) this.drawTiles(left, top, zoom);
    this.dissolve(top, top + WORLD.h * zoom);
  }

  /** Where the painting ends, it fades into the paper it was painted on. */
  private dissolve(top: number, bottom: number) {
    const { ctx, w, h } = this;
    if (!ctx) return;
    const fade = Math.min(90, h * 0.14);
    if (top > -1) {
      const g = ctx.createLinearGradient(0, top - 1, 0, top + fade);
      g.addColorStop(0, "rgb(248 245 235)");
      g.addColorStop(1, "rgb(248 245 235 / 0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, top - 1, w, fade + 1);
    }
    if (bottom < h + 1) {
      const g = ctx.createLinearGradient(0, bottom - fade, 0, bottom + 1);
      g.addColorStop(0, "rgb(248 245 235 / 0)");
      g.addColorStop(1, "rgb(248 245 235)");
      ctx.fillStyle = g;
      ctx.fillRect(0, bottom - fade, w, fade + 2);
    }
  }

  private drawTiles(left: number, top: number, zoom: number) {
    const { ctx, w, h, ratio } = this;
    if (!ctx) return;
    const half = zoom * ratio < 0.86 ? "s-" : "";
    const c0 = Math.max(0, Math.floor(-left / zoom / TW));
    const c1 = Math.min(COLS - 1, Math.floor((w - left) / zoom / TW));
    const r0 = Math.max(0, Math.floor(-top / zoom / TH));
    const r1 = Math.min(ROWS - 1, Math.floor((h - top) / zoom / TH));
    for (let r = r0; r <= r1; r++) {
      for (let c = c0; c <= c1; c++) {
        const key = `${half}${r}-${c}`;
        let tile = this.tiles.get(key);
        if (!tile) {
          this.tiles.set(key, "loading");
          this.load(`/art/chart/${key}.webp`, (img) => this.tiles.set(key, img));
          tile = "loading";
        }
        // while one resolution loads, show the other if it is already here
        const other = this.tiles.get(half ? `${r}-${c}` : `s-${r}-${c}`);
        const img = tile !== "loading" ? tile : other && other !== "loading" ? other : null;
        if (img) {
          ctx.drawImage(
            img,
            left + (c * TW - TILE_PAD) * zoom,
            top + (r * TH - TILE_PAD) * zoom,
            (TW + 2 * TILE_PAD) * zoom,
            (TH + 2 * TILE_PAD) * zoom,
          );
        }
      }
    }
  }
}
