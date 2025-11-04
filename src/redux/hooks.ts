import { type TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux';
import type { RootState, AppDispatch } from './store';

// Hooks personnalisés pour utiliser Redux avec TypeScript

// Hook pour dispatcher des actions
export const useAppDispatch = () => useDispatch<AppDispatch>();

// Hook pour accéder à l'état du store
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;