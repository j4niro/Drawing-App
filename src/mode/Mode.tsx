import React, { createContext, useContext, useState } from "react";

// Interface pour définir le comportement d'un mode de dessin
export interface Mode {
    onMouseDown(event: React.MouseEvent, ctx: CanvasRenderingContext2D): void;
    onMouseMove(event: React.MouseEvent, ctx: CanvasRenderingContext2D): void;
    onMouseUp(event: React.MouseEvent, ctx: CanvasRenderingContext2D): void;
}

// Interface pour le contexte de mode
interface ModeContextType {
    modeName: String | null;
    mode: Mode | null;
    setMode: (mode: Mode | null) => void;
    setModeName: (modeName: String | null) => void;
}

// Création du contexte React pour partager le mode actuel
const ModeContext = createContext<ModeContextType | undefined>(undefined);

// Provider pour envelopper l'application et fournir le mode
export const ModeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [modeName, setModeName] = useState<String | null>("move");
    const [mode, setMode] = useState<Mode | null>(null);
    
    return (
        <ModeContext.Provider value={{ modeName, setModeName, mode, setMode }}>
            {children}
        </ModeContext.Provider>
    );
};

// Hook personnalisé pour accéder au mode actuel
export function useMode() {
    const context = useContext(ModeContext);
    if (!context) {
        throw new Error("useMode must be used within a ModeProvider");
    }
    return context;
}