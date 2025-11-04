import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { CanvasItem } from '../canvas/CanvasItem';

// Interface pour définir la structure de l'état du canvas
interface CanvasState {
  items: CanvasItem[];           // Liste de tous les éléments dessinés
  selectedItemIndex: number | null;  // Index de l'élément sélectionné (-1 si aucun)
  fillStyle: string;              // Couleur de remplissage
  strokeStyle: string;            // Couleur de contour
  lineWidth: number;              // Épaisseur du trait
  updateCounter: number;          // Compteur pour forcer le re-render
}

// État initial lors du démarrage de l'application
const initialState: CanvasState = {
  items: [],
  selectedItemIndex: null,
  fillStyle: '#0d00ff',
  strokeStyle: '#000000',
  lineWidth: 2,
  updateCounter: 0,
};

// Création du slice Redux qui contient les reducers et actions
export const canvasSlice = createSlice({
  name: 'canvas',
  initialState,
  reducers: {
    // Ajouter un nouvel élément au canvas
    addItem: (state, action: PayloadAction<CanvasItem>) => {
      // Cast 'as any' nécessaire car CanvasItem contient des objets non-sérialisables
      // (ctx, Path2D, etc.) qu'Immer ne peut pas gérer
      state.items.push(action.payload as any);
      // Le nouvel élément devient automatiquement sélectionné
      state.selectedItemIndex = state.items.length - 1;
    },

    // Supprimer l'élément sélectionné
    removeSelectedItem: (state) => {
      if (state.selectedItemIndex !== null) {
        state.items.splice(state.selectedItemIndex, 1);
        state.selectedItemIndex = null;
      }
    },

    // Dupliquer l'élément sélectionné
    duplicateSelectedItem: (state, action: PayloadAction<CanvasItem>) => {
      if (state.selectedItemIndex !== null) {
        // On ajoute la copie à la fin du tableau
        // Cast 'as any' nécessaire pour les objets non-sérialisables
        state.items.push(action.payload as any);
        // La copie devient l'élément sélectionné
        state.selectedItemIndex = state.items.length - 1;
      }
    },

    // Changer l'élément sélectionné
    setSelectedItem: (state, action: PayloadAction<number | null>) => {
      state.selectedItemIndex = action.payload;
    },

    // Mettre à jour la couleur de remplissage
    setFillStyle: (state, action: PayloadAction<string>) => {
      state.fillStyle = action.payload;
      // Si un élément est sélectionné, on lui applique la nouvelle couleur
      // SAUF pour Line et Pencil qui n'ont pas de fillStyle
      if (state.selectedItemIndex !== null) {
        const item = state.items[state.selectedItemIndex];
        // Vérifier que l'item a bien un fillStyle utilisable
        if (item.fillStyle !== 'transparent') {
          item.fillStyle = action.payload;
          // Forcer le redraw pour voir le changement immédiatement
          state.updateCounter += 1;
        }
      }
    },

    // Mettre à jour la couleur de contour
    setStrokeStyle: (state, action: PayloadAction<string>) => {
      state.strokeStyle = action.payload;
      if (state.selectedItemIndex !== null) {
        // Tous les items ont un strokeStyle, donc on peut toujours le modifier
        state.items[state.selectedItemIndex].strokeStyle = action.payload;
        // Forcer le redraw pour voir le changement immédiatement
        state.updateCounter += 1;
      }
    },

    // Mettre à jour l'épaisseur du trait
    setLineWidth: (state, action: PayloadAction<number>) => {
      state.lineWidth = action.payload;
      if (state.selectedItemIndex !== null) {
        state.items[state.selectedItemIndex].lineWidth = action.payload;
        // Forcer le redraw pour voir le changement immédiatement
        state.updateCounter += 1;
      }
    },

    // Déplacer l'élément sélectionné vers l'avant
    bringForward: (state) => {
      if (state.selectedItemIndex !== null && state.selectedItemIndex < state.items.length - 1) {
        // Échanger l'élément avec celui qui le suit
        const temp = state.items[state.selectedItemIndex];
        state.items[state.selectedItemIndex] = state.items[state.selectedItemIndex + 1];
        state.items[state.selectedItemIndex + 1] = temp;
        state.selectedItemIndex = state.selectedItemIndex + 1;
      }
    },

    // Déplacer l'élément sélectionné vers l'arrière
    sendBackward: (state) => {
      if (state.selectedItemIndex !== null && state.selectedItemIndex > 0) {
        // Échanger l'élément avec celui qui le précède
        const temp = state.items[state.selectedItemIndex];
        state.items[state.selectedItemIndex] = state.items[state.selectedItemIndex - 1];
        state.items[state.selectedItemIndex - 1] = temp;
        state.selectedItemIndex = state.selectedItemIndex - 1;
      }
    },

    // Mettre à jour un élément existant (utile pour le déplacement)
    // On incrémente juste le compteur pour forcer un re-render
    // Les items sont modifiés directement par les modes (move, etc.)
    updateItem: (state) => {
      state.updateCounter += 1;
    },
  },
});

// Export des actions pour les utiliser dans les composants
export const {
  addItem,
  removeSelectedItem,
  duplicateSelectedItem,
  setSelectedItem,
  setFillStyle,
  setStrokeStyle,
  setLineWidth,
  bringForward,
  sendBackward,
  updateItem,
} = canvasSlice.actions;

// Export du reducer pour le store
export default canvasSlice.reducer;