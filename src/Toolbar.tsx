import './Toolbar.css';
import { RectangleMode } from './canvas/RectangleMode';
import { SelectMove } from './canvas/SelectMove';
import { useMode } from './mode/Mode';
import { EllipseMode } from './canvas/EllipseMode';
import { PencilMode } from './canvas/PencilMode';
import { LineMode } from './canvas/LineMode';
import { useAppDispatch, useAppSelector } from './redux/hooks';
import { 
  removeSelectedItem, 
  duplicateSelectedItem, 
  setFillStyle, 
  setStrokeStyle, 
  setLineWidth 
} from './redux/canvasSlice';

function Toolbar() {
  const { mode, setMode, setModeName } = useMode();
  
  // Accès à l'état Redux
  const dispatch = useAppDispatch();
  const { items, selectedItemIndex, fillStyle, strokeStyle, lineWidth } = useAppSelector(
    (state) => state.canvas
  );
  
  // L'élément sélectionné (peut être null)
  const selectedItem = selectedItemIndex !== null ? items[selectedItemIndex] : null;

  // Changement de mode Rectangle
  function handleModeChange() {
    setModeName("rectangle");
    const rectMode = new RectangleMode(dispatch);
    setMode(rectMode);
  }

  // Changement de mode Déplacement/Sélection
  function handleMoveMode() {
    setModeName("move");
    const moveMode = new SelectMove(dispatch);
    setMode(moveMode);
  }

  // Changement de mode Ellipse
  const handleEllipseMode = () => {
    setModeName("ellipse");
    const ellipseMode = new EllipseMode(dispatch);
    setMode(ellipseMode);
  };

  // Changement de mode Crayon
  function handlePencilMode() {
    setModeName("pencil");
    const pencilMode = new PencilMode(dispatch);
    setMode(pencilMode);
  }

  // Changement de mode Ligne
  function handleLineMode() {
    setModeName("line");
    const lineMode = new LineMode(dispatch);
    setMode(lineMode);
  }

  // Supprimer l'élément sélectionné
  function handleDelete() {
    dispatch(removeSelectedItem());
  }

  // Cloner l'élément sélectionné
  function handleClone() {
    if (selectedItem) {
      const clonedItem = selectedItem.duplicate();
      dispatch(duplicateSelectedItem(clonedItem));
    }
  }

  return (
    <div id="toolbar">
      <fieldset>
        <legend>Tools</legend>
        <div>
          <input 
            type="radio" 
            id="move" 
            name="tool" 
            value="move" 
            defaultChecked 
            onClick={handleMoveMode} 
          />
          <label htmlFor="move">Select&Move</label>
        </div>
        <div>
          <input 
            type="radio" 
            id="pencil" 
            name="tool" 
            value="pencil" 
            onClick={handlePencilMode} 
          />
          <label htmlFor="pencil">Pencil</label>
        </div>
        <div>
          <input 
            type="radio" 
            id="line" 
            name="tool" 
            value="line" 
            onClick={handleLineMode} 
          />
          <label htmlFor="line">Line</label>
        </div>
        <div>
          <input 
            type="radio" 
            id="rectangle" 
            name="tool" 
            value="rectangle" 
            onClick={handleModeChange} 
          />
          <label htmlFor="rectangle">Rectangle</label>
        </div>
        <div>
          <input 
            type="radio" 
            id="ellipse" 
            name="tool" 
            value="ellipse" 
            onClick={handleEllipseMode} 
          />
          <label htmlFor="ellipse">Ellipse</label>
        </div>
      </fieldset>
      
      <fieldset>
        <legend>Style</legend>
        <table>
          <tbody>
            <tr>
              <td>
                <label htmlFor="background-color">Fill color:</label>
              </td>
              <td>
                <input 
                  className='input-color' 
                  type="color" 
                  id="background-color"
                  value={selectedItem?.fillStyle || fillStyle}
                  onChange={(e) => dispatch(setFillStyle(e.target.value))}
                />
              </td>
            </tr>
            <tr>
              <td>
                <label htmlFor="foreground-color">Outline:</label>
              </td>
              <td>
                <input 
                  className='input-color' 
                  type="color" 
                  id="foreground-color"
                  value={selectedItem?.strokeStyle || strokeStyle}
                  onChange={(e) => dispatch(setStrokeStyle(e.target.value))}
                />
              </td>
            </tr>
            <tr>
              <td>
                <label htmlFor="line-width">Line width:</label>
              </td>
              <td>
                <input 
                  className='input-width' 
                  type="number" 
                  id="line-width" 
                  min="0" 
                  max="10"
                  value={selectedItem?.lineWidth || lineWidth}
                  onChange={(e) => dispatch(setLineWidth(parseInt(e.target.value)))}
                />
              </td>
            </tr>
          </tbody>
        </table>
      </fieldset>
      
      <fieldset className='actions-fieldset'>
        <legend>Actions</legend>
        <button id="delete-button" onClick={handleDelete}>Delete</button>
        <button id="clone-button" onClick={handleClone}>Clone</button>
      </fieldset>
    </div>
  );
}

export default Toolbar;