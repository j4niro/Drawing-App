import type { CanvasItem } from "./CanvasItem";

export class RectangleItem implements CanvasItem {
  public ctx: CanvasRenderingContext2D;
  public fillStyle: string;
  public strokeStyle: string;
  public lineWidth: number;
  public shape: Path2D;

  firstPoint: { x: number; y: number };
  wh: { x: number; y: number };

  constructor(
    ctx: CanvasRenderingContext2D,
    point: { x: number; y: number },
    fillStyle: string,
    strokeStyle: string,
    lineWidth: number
  ) {
    this.ctx = ctx;
    this.firstPoint = point;
    this.fillStyle = fillStyle;
    this.strokeStyle = strokeStyle;
    this.lineWidth = lineWidth;
    this.shape = new Path2D();
    this.wh = { x: 0, y: 0 };
  }

  // Dessine le rectangle sur le canvas.
  draw(): void {
    this.ctx.fillStyle = this.fillStyle;
    this.ctx.strokeStyle = this.strokeStyle;
    this.ctx.lineWidth = this.lineWidth;
    this.shape = new Path2D();
    this.shape.rect(this.firstPoint.x, this.firstPoint.y, this.wh.x, this.wh.y);
    this.ctx.fill(this.shape);
    this.ctx.stroke(this.shape);
  }

  // Vérifie si un point (x, y) se trouve à l'intérieur du rectangle.
  contains(x: number, y: number): boolean {
    return this.ctx.isPointInPath(this.shape, x, y);
  }

  // Déplace le rectangle en ajustant les coordonnées du point de départ.
  move(dx: number, dy: number): void {
    this.firstPoint.x += dx;
    this.firstPoint.y += dy;
    this.shape = new Path2D();
    this.shape.rect(this.firstPoint.x, this.firstPoint.y, this.wh.x, this.wh.y);
  }

  // Met à jour la largeur et la hauteur du rectangle en fonction des nouvelles coordonnées.
  update(x: number, y: number): void {
    this.wh.x = x - this.firstPoint.x;
    this.wh.y = y - this.firstPoint.y;
    this.shape = new Path2D();
    this.shape.rect(this.firstPoint.x, this.firstPoint.y, this.wh.x, this.wh.y);
  }

  // Duplique le rectangle en créant une nouvelle instance avec des coordonnées décalées.
  duplicate(): CanvasItem {
    const copy = new RectangleItem(
      this.ctx,
      { x: this.firstPoint.x + 10, y: this.firstPoint.y + 10 },
      this.fillStyle,
      this.strokeStyle,
      this.lineWidth
    );
    copy.wh = { ...this.wh };
    copy.draw();
    return copy;
  }
}
