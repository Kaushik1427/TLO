
export enum Fragility {
  LOW = 'LOW',
  MED = 'MED',
  HIGH = 'HIGH'
}

export enum ItemType {
  CARTON = 'CARTON',
  PALLET = 'PALLET',
  CYLINDER = 'CYLINDER'
}

export interface Dimensions {
  length: number; // m
  width: number;  // m
  height: number; // m
}

export interface TruckPreset {
  id: string;
  name: string;
  dimensions: Dimensions;
  maxPayload: number; // kg
  maxFrontAxle: number; // kg
  maxRearAxle: number; // kg
  manufacturer?: string;
}

export interface OrderItem {
  id: string;
  name: string;
  dimensions: Dimensions;
  weight: number;
  type: ItemType;
  fragility: Fragility;
  stopId: number;
  deliveryDate: string;
  canRotate: boolean;
}

export interface PackedItem extends OrderItem {
  position: { x: number; y: number; z: number };
  actualDimensions: Dimensions; 
  step: number; 
}

export interface LoadSummary {
  fillPercentage: number;
  totalWeight: number;
  utilizationVolume: number;
  axleLoads: { front: number; rear: number };
  unpackedItems: OrderItem[];
}

export type AppTab = 'optimizer' | 'architecture' | 'truck-discovery';
