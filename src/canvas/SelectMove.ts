import type { Mode } from "../mode/Mode";
import type { AppDispatch } from "../redux/store";
import { setSelectedItem, updateItem } from "../redux/canvasSlice";
import { store } from "../redux/store";

export class SelectMove implements Mode {
  private dispatch: AppDispatch;
  private isDragging = false;
  private startX = 0;
  private startY = 0;

  constructor(dispatch: AppDispatch) {
    this.dispatch = dispatch;
  }

  onMouseDown(event: React.MouseEvent, ctx: CanvasRenderingContext2D): void {
    const rect = ctx.canvas.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    // Récupérer les items depuis le store Redux
    const state = store.getState().canvas;
    const items = state.items;

    // Chercher l'élément sous le curseur (en partant du dernier = le plus visible)
    for (let i = items.length - 1; i >= 0; i--) {
      if (items[i].contains(x, y)) {
        // Dispatcher l'action pour sélectionner cet élément
        this.dispatch(setSelectedItem(i));
        this.startX = x;
        this.startY = y;
        this.isDragging = true;
        return;
      }
    }

    // Si aucun élément trouvé, désélectionner
    this.dispatch(setSelectedItem(null));
  }

  onMouseMove(event: React.MouseEvent, ctx: CanvasRenderingContext2D): void {
    if (!this.isDragging) return;

    const rect = ctx.canvas.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    // Calculer le déplacement
    const dx = x - this.startX;
    const dy = y - this.startY;

    // Récupérer l'élément sélectionné
    const state = store.getState().canvas;
    const selectedIndex = state.selectedItemIndex;

    if (selectedIndex !== null) {
      const item = state.items[selectedIndex];
      
      // Déplacer l'élément directement (modification en place)
      item.move(dx, dy);
      
      // Notifier Redux qu'il y a eu un changement pour déclencher le re-render
      this.dispatch(updateItem());

      // Mettre à jour la position de départ pour le prochain mouvement
      this.startX = x;
      this.startY = y;
    }
  }

  onMouseUp(): void {
    this.isDragging = false;
  }
}