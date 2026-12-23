export interface Image {
  id: number;
  name: string;
  width: number;
  height: number;
  x: number;
  y: number;
  data: string;
}

export interface CanvasImage {
  x: number;
  y: number;
  element: HTMLImageElement;
}
