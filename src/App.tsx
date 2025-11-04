import { useEffect, useRef } from 'react';
import { Provider } from 'react-redux';
import { store } from './redux/store';
import Canvas from './canvas/Canvas';
import Toolbar from './Toolbar';
import './App.css';
import { ModeProvider } from './mode/Mode';

function App() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const ctxRef = useRef<CanvasRenderingContext2D | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        console.error("2D context not available");
        return;
      }
      
      // On stocke le contexte dans une ref pour y accéder partout
      ctxRef.current = ctx;

      resizeCanvas(canvas);
      window.addEventListener('resize', () => {
        resizeCanvas(canvas);
        // Le redraw sera géré par le composant Canvas
      });
    } else {
      console.error("Canvas not found");
    }
  }, []);

  // Redimensionner le canevas pour remplir son élément parent
  function resizeCanvas(canvas: HTMLCanvasElement) {
    const { width, height } = canvas.getBoundingClientRect();
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }
  }

  return (
    // Provider Redux : enveloppe toute l'application pour donner accès au store
    <Provider store={store}>
      <div id="main-div">
        <ModeProvider>
          <Toolbar />
          <Canvas canvasRef={canvasRef} ctxRef={ctxRef} />
        </ModeProvider>
      </div>
    </Provider>
  );
}

export default App;