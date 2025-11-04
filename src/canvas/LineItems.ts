import type { CanvasItem } from "./CanvasItem";

/**
 * Représente une ligne dessinable sur le canvas.
 * start et end définissent les coordonnées { x, y } du segment.
 * strokeStyle définit la couleur du trait.
 * lineWidth définit l'épaisseur du trait en pixels.
 *
 * Fournit des méthodes pour dessiner, mettre à jour, déplacer,
 * tester si un point est proche de la ligne et dupliquer l'élément.
 */
export class LineItem implements CanvasItem {
  public ctx: CanvasRenderingContext2D;
  public fillStyle: string;
  public strokeStyle: string;
  public lineWidth: number;
  public shape: Path2D;
  public start: { x: number; y: number };
  public end: { x: number; y: number };

  constructor(
    ctx: CanvasRenderingContext2D,
    start: { x: number; y: number },
    end: { x: number; y: number },
    strokeStyle: string,
    lineWidth: number
  ) {
    this.ctx = ctx;
    this.start = start;
    this.end = end;
    this.strokeStyle = strokeStyle;
    this.lineWidth = lineWidth;
    this.fillStyle = "transparent";
    this.shape = new Path2D();
  }

  // Dessine la ligne sur le canvas.
  draw(): void {
    this.ctx.strokeStyle = this.strokeStyle;
    this.ctx.lineWidth = this.lineWidth;
    
    this.shape = new Path2D();
    this.shape.moveTo(this.start.x, this.start.y);
    this.shape.lineTo(this.end.x, this.end.y);
    
    this.ctx.stroke(this.shape);
  }

  // Met à jour les coordonnées de fin de la ligne.
  update(x: number, y: number): void {
    this.end = { x, y };
  }

  // Déplace la ligne en ajustant les coordonnées de début et de fin.
  move(dx: number, dy: number): void {
    this.start.x += dx;
    this.start.y += dy;
    this.end.x += dx;
    this.end.y += dy;
  }

  contains(x: number, y: number): boolean {
    // Calcul de la distance point-ligne
    const tolerance = 5;
    const dist =
      Math.abs(
        (this.end.y - this.start.y) * x -
          (this.end.x - this.start.x) * y +
          this.end.x * this.start.y -
          this.end.y * this.start.x
      ) /
      Math.sqrt(
        Math.pow(this.end.y - this.start.y, 2) +
          Math.pow(this.end.x - this.start.x, 2)
      );
    return dist < tolerance;
  }

  // Duplique l'élément courant en créant une nouvelle instance avec des coordonnées décalées.
  duplicate(): CanvasItem {
    const copy = new LineItem(
      this.ctx,
      { x: this.start.x + 10, y: this.start.y + 10 },
      { x: this.end.x + 10, y: this.end.y + 10 },
      this.strokeStyle,
      this.lineWidth
    );
    copy.draw();
    return copy;
  }
}