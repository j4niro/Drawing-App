import type { Mode } from "../mode/Mode";
import { EllipseItem } from "./EllipseItem";
import type { AppDispatch } from "../redux/store";
import { addItem } from "../redux/canvasSlice";
import { store } from "../redux/store";
import { updateItem } from "../redux/canvasSlice";

// ========== MODE ELLIPSE ==========
export class EllipseMode implements Mode {
  private dispatch: AppDispatch;
  private currentItem: EllipseItem | null = null;

  constructor(dispatch: AppDispatch) {
    this.dispatch = dispatch;
  }

  onMouseDown(event: React.MouseEvent, ctx: CanvasRenderingContext2D): void {
    const rect = ctx.canvas.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    const state = store.getState().canvas;

    const newItem = new EllipseItem(
      ctx,
      { x, y },
      { x: 0, y: 0 },
      state.fillStyle,
      state.strokeStyle,
      state.lineWidth
    );

    this.dispatch(addItem(newItem));
    this.currentItem = newItem;
  }

  onMouseMove(event: React.MouseEvent, ctx: CanvasRenderingContext2D): void {
    if (!this.currentItem) return;

    const rect = ctx.canvas.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    this.currentItem.update(x, y);
    
    // Forcer le redraw
    this.dispatch(updateItem());
  }

  onMouseUp(): void {
    this.currentItem = null;
  }
}
