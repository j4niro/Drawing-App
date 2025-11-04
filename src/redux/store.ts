import { configureStore } from '@reduxjs/toolkit';
import canvasReducer from './canvasSlice';

// Configuration du store Redux
// C'est ici qu'on centralise toutes les données de l'application
export const store = configureStore({
  reducer: {
    canvas: canvasReducer,
  },
  // Middleware pour gérer les objets non-sérialisables (canvas, ctx, etc.)
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});

// Types TypeScript pour utiliser le store avec les hooks
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;