
import type { CanvasItem } from "./CanvasItem";

export class EllipseItem implements CanvasItem {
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
        wh: { x: number; y: number },
        fillStyle: string,
        strokeStyle: string,
        lineWidth: number
    ) {
        this.ctx = ctx;
        this.firstPoint = point;
        this.wh = wh;
        this.fillStyle = fillStyle;
        this.strokeStyle = strokeStyle;
        this.lineWidth = lineWidth;
        this.shape = new Path2D();
    }

    draw(): void {
        this.ctx.fillStyle = this.fillStyle;
        this.ctx.strokeStyle = this.strokeStyle;
        this.ctx.lineWidth = this.lineWidth;
        this.shape = new Path2D();
        this.shape.ellipse(
            this.firstPoint.x + this.wh.x / 2,
            this.firstPoint.y + this.wh.y / 2,
            Math.abs(this.wh.x / 2),
            Math.abs(this.wh.y / 2),
            0,
            0,
            2 * Math.PI
        );
        this.ctx.fill(this.shape);
        this.ctx.stroke(this.shape);
    }

    contains(x: number, y: number): boolean {
        return this.ctx.isPointInPath(this.shape, x, y);
    }

    move(dx: number, dy: number): void {
        this.firstPoint.x += dx;
        this.firstPoint.y += dy;
        this.shape = new Path2D();
        this.shape.ellipse(
            this.firstPoint.x + this.wh.x / 2,
            this.firstPoint.y + this.wh.y / 2,
            Math.abs(this.wh.x / 2),
            Math.abs(this.wh.y / 2),
            0,
            0,
            2 * Math.PI
        );
    }

    update(x: number, y: number): void {
        this.wh.x = x - this.firstPoint.x;
        this.wh.y = y - this.firstPoint.y;
        this.shape = new Path2D();
        this.shape.ellipse(
            this.firstPoint.x + this.wh.x / 2,
            this.firstPoint.y + this.wh.y / 2,
            Math.abs(this.wh.x / 2),
            Math.abs(this.wh.y / 2),
            0,
            0,
            2 * Math.PI
        );
    }

    duplicate(): CanvasItem {
        const copy = new EllipseItem(
            this.ctx,
            { x: this.firstPoint.x + 10, y: this.firstPoint.y + 10 },
            { x: this.wh.x, y: this.wh.y },
            this.fillStyle,
            this.strokeStyle,
            this.lineWidth
        );
        copy.draw();
        return copy;
    }
}
