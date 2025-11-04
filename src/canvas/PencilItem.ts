import type { CanvasItem } from "./CanvasItem";

export class PencilItem implements CanvasItem {
  public ctx: CanvasRenderingContext2D;
  public fillStyle: string;
  public strokeStyle: string;
  public lineWidth: number;
  public shape: Path2D;
  private points: { x: number; y: number }[];

  constructor(
    ctx: CanvasRenderingContext2D,
    start: { x: number; y: number },
    strokeStyle: string,
    lineWidth: number
  ) {
    this.ctx = ctx;
    this.strokeStyle = strokeStyle;
    this.lineWidth = lineWidth;
    this.fillStyle = "transparent";
    this.shape = new Path2D();
    this.points = [start];
  }

  // Dessine le tracé au crayon sur le canvas.
  draw(): void {
    this.ctx.strokeStyle = this.strokeStyle;
    this.ctx.lineWidth = this.lineWidth;
    
    this.shape = new Path2D();

    if (this.points.length > 0) {
      this.shape.moveTo(this.points[0].x, this.points[0].y);
      for (let i = 1; i < this.points.length; i++) {
        this.shape.lineTo(this.points[i].x, this.points[i].y);
      }
      this.ctx.stroke(this.shape);
    }
  }
// Ajoute un nouveau point au tracé.
  update(x: number, y: number): void {
    this.points.push({ x, y });
  }
// Déplace le tracé en ajustant les coordonnées de tous les points.
  move(dx: number, dy: number): void {
    this.points = this.points.map((p) => ({
      x: p.x + dx,
      y: p.y + dy,
    }));
  }
// Vérifie si un point (x, y) se trouve sur le tracé.
  contains(x: number, y: number): boolean {
    return this.ctx.isPointInStroke(this.shape, x, y);
  }

  // Duplique l'élément courant en créant une nouvelle instance avec des coordonnées décalées.
  duplicate(): CanvasItem {
    const offsetPoints = this.points.map((p) => ({
      x: p.x + 10,
      y: p.y + 10,
    }));
    const copy = new PencilItem(this.ctx, offsetPoints[0], this.strokeStyle, this.lineWidth);
    for (let i = 1; i < offsetPoints.length; i++) copy.update(offsetPoints[i].x, offsetPoints[i].y);
    copy.draw();
    return copy;
  }
}