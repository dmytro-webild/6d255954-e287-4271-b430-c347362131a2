/* eslint-disable @typescript-eslint/no-explicit-any */
/// <reference types="vite/client" />

declare module "*.css";
declare module "*.svg";
declare module "*.png";

declare module "maplibre-gl" {
  const maplibre: any;
  export default maplibre;
  export const setWorkerUrl: any;
  export type Map = any;
  export const Map: any;
  export const Marker: any;
  export type StyleSpecification = any;
  export type MapLibreMap = any;
}

declare module "matter-js" {
  const matter: any;
  export default matter;
  export const Engine: any;
  export const World: any;
  export const Bodies: any;
  export const Body: any;
  export const Constraint: any;
  export const Runner: any;
  export const Render: any;
  export const Composite: any;
  export const Sleeping: any;
}

namespace Matter {
  type Body = any;
  type Constraint = any;
}

interface Window {
  __getVisualEditScript?: () => string;
  __webildEditorInitialized?: boolean;
}
