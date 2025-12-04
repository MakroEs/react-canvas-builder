export type ElementType =
  | "header"
  | "footer"
  | "card"
  | "text-content"
  | "slider";

export interface Position {
  x: number;
  y: number;
  width: number | string;
  height: number | string;
  zIndex: number;
}

export interface HeaderContent {
  text: string;
}

export interface FooterContent {
  copyright: string;
}

export interface CardContent {
  title: string;
  description: string;
  image: string | null;
}

export interface TextContent {
  text: string;
}

export interface SliderContent {
  images: string[];
}

export interface CanvasElement {
  id: string;
  type: ElementType;
  content:
    | HeaderContent
    | FooterContent
    | CardContent
    | TextContent
    | SliderContent;
  position: Position;
}

export interface Project {
  name: string;
  version: string;
  created: string;
  lastModified: string;
}

export interface CanvasSettings {
  width: number;
  height: number;
  gridSize: number;
  showGrid: boolean;
  snapToGrid: boolean;
}
