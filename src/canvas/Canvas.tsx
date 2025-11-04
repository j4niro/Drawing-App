import './Canvas.css';
import { useMode } from '../mode/Mode';
import { useAppDispatch, useAppSelector } from '../redux/hooks';
import { bringForward, sendBackward } from '../redux/canvasSlice';
import { useEffect } from 'react';

function Canvas({
  canvasRef,
  ctxRef
}: {
  canvasRef: React.RefObject<HTMLCanvasElement | null>;
  ctxRef: React.RefObject<CanvasRenderingContext2D | null>;
}) {
  const { mode, modeName } = useMode();
  const dispatch = useAppDispatch();
  
  // Récupérer l'état depuis Redux
  const { items, selectedItemIndex, updateCounter } = useAppSelector((state) => state.canvas);
  
  console.log(`Current mode: ${modeName}, mode object: ${mode}`);

  // Redessiner le canvas à chaque changement d'état
  useEffect(() => {
    const ctx = ctxRef.current;
    const canvas = canvasRef.current;
    if (!ctx || !canvas) return;

    // Effacer le canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Redessiner tous les éléments
    items.forEach((item) => {
      if (item && item.draw) {
        item.draw();
      }
    });
  }, [items, updateCounter, canvasRef, ctxRef]); // updateCounter force le re-render

  function handleMouseDown(event: React.MouseEvent<HTMLCanvasElement, MouseEvent>) {
    if (mode && ctxRef.current) {
      mode.onMouseDown(event, ctxRef.current);
    }
  }

  function handleMouseMove(event: React.MouseEvent<HTMLCanvasElement, MouseEvent>) {
    if (mode && ctxRef.current) {
      mode.onMouseMove(event, ctxRef.current);
    }
  }

  function handleMouseUp(event: React.MouseEvent<HTMLCanvasElement, MouseEvent>) {
    if (mode && ctxRef.current) {
      mode.onMouseUp(event, ctxRef.current);
    }
  }

  // Gérer la molette pour changer l'ordre des éléments
  function handleWheel(event: React.WheelEvent<HTMLCanvasElement>) {
    if (selectedItemIndex === null) return;

    event.preventDefault();

    if (event.deltaY < 0) {
      // Molette vers le haut : amener vers l'avant
      dispatch(bringForward());
    } else {
      // Molette vers le bas : envoyer vers l'arrière
      dispatch(sendBackward());
    }
  }

  return (
    <div id="div-canvas">
      <canvas
        id="canvas"
        ref={canvasRef}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onWheel={handleWheel}
      />
    </div>
  );
}

export default Canvas;