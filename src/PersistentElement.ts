import type { CanvasItem } from "./canvas/CanvasItem";
import { DeformationManager, BoundingBoxCalculator } from "./DeformationManager";

export class PersistentElements {
    public canvas: HTMLCanvasElement;
    public ctx: CanvasRenderingContext2D;
    public items: CanvasItem[];

    public selectedItem: CanvasItem | null = null;
    public fillStyle: string ;
    public strokeStyle: string ;
    public lineWidth: number ;

    constructor(canvas:HTMLCanvasElement, 
                ctx: CanvasRenderingContext2D, fillStyle: string, strokeStyle: string, lineWidth: number) {
        this.canvas = canvas;
        this.ctx = ctx;
        this.items = [];
        this.fillStyle = fillStyle;
        this.strokeStyle = strokeStyle;
        this.lineWidth = lineWidth;
    }

    // add item to the canvas
    addItem(item: CanvasItem) {
        /*** TODO: add the item to the items array and set it as the selectedItem ***/
        this.items.push(item);
        this.selectedItem = item;

    }

    // remove selected item from the canvas
    removeSelectedItem() {
        /*** TODO: remove the selectedItem from the items array and redraw the canvas ***/
        if (this.selectedItem) {
            const index = this.items.indexOf(this.selectedItem);
            this.items.splice(index, 1);
            this.selectedItem = null;
            this.redraw();
        }
    }

    // duplicate selected item
    duplicateSelectedItem() {
        /*** TODO: duplicate the selectedItem, add it to the items array and redraw the canvas ***/
    }

    // get items under the given coordinates
    getItemAt(x: number, y: number): CanvasItem | null {
        /*** TODO: return the topmost item that contains the point (x,y) or null if none ***/
        for (let i = this.items.length - 1; i >= 0; i--) {
            if (this.items[i].contains(x, y)) {
                return this.items[i];
            }
        }
        return null;
    }

    // get mouse position relative to the canvas
    getMousePos(x: number, y: number) {
        const rect = this.canvas.getBoundingClientRect();
        return {
            x: x - rect.left,
            y: y - rect.top
        };
    }

    // redraw all items
    redraw() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        this.items.forEach(item => item.draw());

        /*if (this.selectedItem) {
            const bounds = BoundingBoxCalculator.getBoundingBox(this.selectedItem);
            if (bounds) {
                DeformationManager.drawSelectionBox(this.ctx, bounds);
                DeformationManager.drawHandles(this.ctx, bounds);
            }
        }*/
    }

    setFillStyle(fillStyle: string) {
        this.fillStyle = fillStyle;
        if (this.selectedItem) {
            this.selectedItem.fillStyle = fillStyle;
        }
    }

    setStrokeStyle(strokeStyle: string) {
        this.strokeStyle = strokeStyle;
        if (this.selectedItem) {
            this.selectedItem.strokeStyle = strokeStyle;
        }
    }

    setLineWidth(lineWidth: number) {
        this.lineWidth = lineWidth;
        if (this.selectedItem) {
            this.selectedItem.lineWidth = lineWidth;
        }
    }

    updateToolbarInputs() {
    if (!this.selectedItem) return;

    // on met à jour les valeurs locales
    this.fillStyle = this.selectedItem.fillStyle;
    this.strokeStyle = this.selectedItem.strokeStyle;
    this.lineWidth = this.selectedItem.lineWidth;

    // et on met à jour les éléments de la Toolbar s’ils existent dans le DOM
    const fillInput = document.getElementById("background-color") as HTMLInputElement | null;
    const strokeInput = document.getElementById("foreground-color") as HTMLInputElement | null;
    const widthInput = document.getElementById("line-width") as HTMLInputElement | null;

    if (fillInput) fillInput.value = this.fillStyle;
    if (strokeInput) strokeInput.value = this.strokeStyle;
    if (widthInput) widthInput.value = this.lineWidth.toString();
  }

    bringForward() {
        if (!this.selectedItem) return;
        
        const index = this.items.indexOf(this.selectedItem);
        if (index < this.items.length - 1) {
            // swap with the next item
            [this.items[index], this.items[index + 1]] = [this.items[index + 1], this.items[index]];
            this.redraw();
        }
    }

    sendBackward() {
        if (!this.selectedItem) return;
        
        const index = this.items.indexOf(this.selectedItem);
        if (index > 0) {
            // swap with the previous item
            [this.items[index], this.items[index - 1]] = [this.items[index - 1], this.items[index]];
            this.redraw();
        }
    }


}