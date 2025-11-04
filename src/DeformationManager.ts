import type { CanvasItem } from "./canvas/CanvasItem";

export interface BoundingBox {
    x: number;
    y: number;
    width: number;
    height: number;
}

export interface Handle {
    x: number;
    y: number;
    position: 'nw' | 'n' | 'ne' | 'e' | 'se' | 's' | 'sw' | 'w';
}

export class DeformationManager {
    private static readonly HANDLE_SIZE = 8;
    private static readonly HANDLE_COLOR = "#0066ff";
    private static readonly SELECTION_COLOR = "#0066ff";

    static drawSelectionBox(ctx: CanvasRenderingContext2D, bounds: BoundingBox): void {
        ctx.save();
        ctx.strokeStyle = this.SELECTION_COLOR;
        ctx.lineWidth = 2;
        ctx.setLineDash([5, 5]);
        ctx.strokeRect(bounds.x, bounds.y, bounds.width, bounds.height);
        ctx.setLineDash([]);
        ctx.restore();
    }

    static getHandles(bounds: BoundingBox): Handle[] {
        const { x, y, width, height } = bounds;
        const cx = x + width / 2;
        const cy = y + height / 2;

        return [
            { x: x, y: y, position: 'nw' },           // Top-left
            { x: cx, y: y, position: 'n' },           // Top-center
            { x: x + width, y: y, position: 'ne' },   // Top-right
            { x: x + width, y: cy, position: 'e' },   // Middle-right
            { x: x + width, y: y + height, position: 'se' }, // Bottom-right
            { x: cx, y: y + height, position: 's' },  // Bottom-center
            { x: x, y: y + height, position: 'sw' },  // Bottom-left
            { x: x, y: cy, position: 'w' }            // Middle-left
        ];
    }

    static drawHandles(ctx: CanvasRenderingContext2D, bounds: BoundingBox): void {
        const handles = this.getHandles(bounds);
        
        ctx.save();
        ctx.fillStyle = this.HANDLE_COLOR;
        ctx.strokeStyle = "white";
        ctx.lineWidth = 1;

        for (const handle of handles) {
            ctx.fillRect(
                handle.x - this.HANDLE_SIZE / 2,
                handle.y - this.HANDLE_SIZE / 2,
                this.HANDLE_SIZE,
                this.HANDLE_SIZE
            );
            ctx.strokeRect(
                handle.x - this.HANDLE_SIZE / 2,
                handle.y - this.HANDLE_SIZE / 2,
                this.HANDLE_SIZE,
                this.HANDLE_SIZE
            );
        }
        ctx.restore();
    }

    static findHandleAt(bounds: BoundingBox, x: number, y: number): Handle | null {
        const handles = this.getHandles(bounds);
        
        for (const handle of handles) {
            const distance = Math.sqrt(
                Math.pow(x - handle.x, 2) + Math.pow(y - handle.y, 2)
            );
            if (distance <= this.HANDLE_SIZE) {
                return handle;
            }
        }
        return null;
    }

    static getCursor(handle: Handle | null): string {
        if (!handle) return 'default';
        
        const cursorMap: Record<string, string> = {
            'nw': 'nw-resize',
            'n': 'n-resize',
            'ne': 'ne-resize',
            'e': 'e-resize',
            'se': 'se-resize',
            's': 's-resize',
            'sw': 'sw-resize',
            'w': 'w-resize'
        };
        
        return cursorMap[handle.position] || 'default';
    }
}

// Helper functions to compute bounding boxes for different shape types
export class BoundingBoxCalculator {
    static forRectangle(item: any): BoundingBox {
        const x = Math.min(item.firstPoint.x, item.firstPoint.x + item.wh.x);
        const y = Math.min(item.firstPoint.y, item.firstPoint.y + item.wh.y);
        const width = Math.abs(item.wh.x);
        const height = Math.abs(item.wh.y);
        return { x, y, width, height };
    }

    static forEllipse(item: any): BoundingBox {
        const x = Math.min(item.firstPoint.x, item.firstPoint.x + item.wh.x);
        const y = Math.min(item.firstPoint.y, item.firstPoint.y + item.wh.y);
        const width = Math.abs(item.wh.x);
        const height = Math.abs(item.wh.y);
        return { x, y, width, height };
    }

    static forLine(item: any): BoundingBox {
        const x = Math.min(item.start.x, item.end.x);
        const y = Math.min(item.start.y, item.end.y);
        const width = Math.abs(item.end.x - item.start.x);
        const height = Math.abs(item.end.y - item.start.y);
        // Add some padding for easier selection
        return { 
            x: x - 5, 
            y: y - 5, 
            width: width + 10, 
            height: height + 10 
        };
    }

    static forPencil(item: any): BoundingBox {
        if (!item.points || item.points.length === 0) {
            return { x: 0, y: 0, width: 0, height: 0 };
        }

        let minX = Infinity;
        let minY = Infinity;
        let maxX = -Infinity;
        let maxY = -Infinity;

        for (const point of item.points) {
            minX = Math.min(minX, point.x);
            minY = Math.min(minY, point.y);
            maxX = Math.max(maxX, point.x);
            maxY = Math.max(maxY, point.y);
        }

        return {
            x: minX - 5,
            y: minY - 5,
            width: maxX - minX + 10,
            height: maxY - minY + 10
        };
    }

    static getBoundingBox(item: CanvasItem): BoundingBox | null {
        const itemType = item.constructor.name;
        
        switch (itemType) {
            case 'RectangleItem':
                return this.forRectangle(item);
            case 'EllipseItem':
                return this.forEllipse(item);
            case 'LineItem':
                return this.forLine(item);
            case 'PencilItem':
                return this.forPencil(item);
            default:
                return null;
        }
    }
}