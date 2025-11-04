import type { Mode } from "../mode/Mode";
import { LineItem } from "./LineItems";
import type { AppDispatch } from "../redux/store";
import { addItem } from "../redux/canvasSlice";
import { store } from "../redux/store";
import { updateItem } from "../redux/canvasSlice";

export class LineMode implements Mode {
  private dispatch: AppDispatch;
  private currentItem: LineItem | null = null;

  constructor(dispatch: AppDispatch) {
    this.dispatch = dispatch;
  }

  // Ajoute un nouvel élément de ligne
  onMouseDown(event: React.MouseEvent, ctx: CanvasRenderingContext2D): void {
    const rect = ctx.canvas.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    const state = store.getState().canvas;

    const newItem = new LineItem(
      ctx,
      { x, y },
      { x, y },
      state.strokeStyle,
      state.lineWidth
    );

    this.dispatch(addItem(newItem));
    this.currentItem = newItem;
  }

  // Met à jour l'élément de ligne en cours de création
  onMouseMove(event: React.MouseEvent, ctx: CanvasRenderingContext2D): void {
    if (!this.currentItem) return;

    const rect = ctx.canvas.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    this.currentItem.update(x, y);
    
    // Forcer le redraw
    this.dispatch(updateItem());
  }

  // Termine la création de l'élément de ligne
  onMouseUp(): void {
    this.currentItem = null;
  }
}
