import type { Mode } from "../mode/Mode";
import { PencilItem } from "./PencilItem";
import type { AppDispatch } from "../redux/store";
import { addItem } from "../redux/canvasSlice";
import { store } from "../redux/store";
import { updateItem } from "../redux/canvasSlice";

export class PencilMode implements Mode {
  private dispatch: AppDispatch;
  private currentItem: PencilItem | null = null;
  private isDrawing = false;

  constructor(dispatch: AppDispatch) {
    this.dispatch = dispatch;
  }

  // Démarre un nouveau tracé au crayon
  onMouseDown(event: React.MouseEvent, ctx: CanvasRenderingContext2D): void {
    const rect = ctx.canvas.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    const state = store.getState().canvas;

    const newItem = new PencilItem(
      ctx,
      { x, y },
      state.strokeStyle,
      state.lineWidth
    );

    this.dispatch(addItem(newItem));
    this.currentItem = newItem;
    this.isDrawing = true;
  }

  // Met à jour le tracé en cours
  onMouseMove(event: React.MouseEvent, ctx: CanvasRenderingContext2D): void {
    if (!this.isDrawing || !this.currentItem) return;

    const rect = ctx.canvas.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    this.currentItem.update(x, y);
    
    // Forcer le redraw
    this.dispatch(updateItem());
  }

  // Termine le tracé en cours
  onMouseUp(): void {
    this.isDrawing = false;
    this.currentItem = null;
  }
}
