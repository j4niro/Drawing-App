import type { Mode } from "../mode/Mode";
import { RectangleItem } from "./RectangleItem";
import type { AppDispatch } from "../redux/store";
import { addItem, updateItem } from "../redux/canvasSlice";
import { store } from "../redux/store";

export class RectangleMode implements Mode {
  private dispatch: AppDispatch;
  private currentItem: RectangleItem | null = null;

  constructor(dispatch: AppDispatch) {
    this.dispatch = dispatch;
  }

  // Ajoute un nouvel élément rectangle
  onMouseDown(event: React.MouseEvent, ctx: CanvasRenderingContext2D): void {
    const rect = ctx.canvas.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    // Récupérer les styles depuis le store Redux
    const state = store.getState().canvas;

    const newItem = new RectangleItem(
      ctx,
      { x, y },
      state.fillStyle,
      state.strokeStyle,
      state.lineWidth
    );

    // Dispatcher l'action pour ajouter l'élément au store Redux
    this.dispatch(addItem(newItem));
    this.currentItem = newItem;
  }

  // Met à jour l'élément rectangle en cours de création
  onMouseMove(event: React.MouseEvent, ctx: CanvasRenderingContext2D): void {
    if (!this.currentItem) return;

    const rect = ctx.canvas.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    // Mettre à jour l'élément en cours de création
    this.currentItem.update(x, y);
    
    // Forcer le redraw en incrémentant le compteur
    this.dispatch(updateItem());
  }

  // Termine la création de l'élément rectangle
  onMouseUp(): void {
    this.currentItem = null;
  }
}