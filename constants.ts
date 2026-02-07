
import { TruckPreset } from './types';

export const INDIAN_TRUCK_PRESETS: TruckPreset[] = [
  {
    id: 'tata-ace-gold',
    name: 'Tata Ace Gold (Chhota Haathi)',
    dimensions: { length: 2.1, width: 1.4, height: 1.5 },
    maxPayload: 750,
    maxFrontAxle: 400,
    maxRearAxle: 500,
    manufacturer: 'Tata Motors'
  },
  {
    id: 'tata-407-gold',
    name: 'Tata 407 Gold SFC',
    dimensions: { length: 3.6, width: 1.9, height: 1.8 },
    maxPayload: 2500,
    maxFrontAxle: 1200,
    maxRearAxle: 1800,
    manufacturer: 'Tata Motors'
  },
  {
    id: 'mahindra-bolero-pikup',
    name: 'Mahindra Bolero Pik-Up',
    dimensions: { length: 2.7, width: 1.7, height: 1.6 },
    maxPayload: 1700,
    maxFrontAxle: 800,
    maxRearAxle: 1200,
    manufacturer: 'Mahindra'
  },
  {
    id: 'eicher-pro-2045',
    name: 'Eicher Pro 2045 (10ft)',
    dimensions: { length: 3.1, width: 2.0, height: 1.9 },
    maxPayload: 4500,
    maxFrontAxle: 2000,
    maxRearAxle: 3000,
    manufacturer: 'Eicher'
  },
  {
    id: 'eicher-pro-3015',
    name: 'Eicher Pro 3015 (19ft)',
    dimensions: { length: 5.8, width: 2.2, height: 2.3 },
    maxPayload: 9500,
    maxFrontAxle: 4500,
    maxRearAxle: 6500,
    manufacturer: 'Eicher'
  },
  {
    id: 'bharatbenz-1217c',
    name: 'BharatBenz 1217C',
    dimensions: { length: 6.1, width: 2.3, height: 2.4 },
    maxPayload: 12000,
    maxFrontAxle: 5000,
    maxRearAxle: 8000,
    manufacturer: 'BharatBenz'
  },
  {
    id: 'ashok-leyland-dost',
    name: 'Ashok Leyland Dost+',
    dimensions: { length: 2.5, width: 1.6, height: 1.4 },
    maxPayload: 1500,
    maxFrontAxle: 700,
    maxRearAxle: 1100,
    manufacturer: 'Ashok Leyland'
  },
  {
    id: 'ashok-leyland-ecomet',
    name: 'Ashok Leyland Ecomet 1615',
    dimensions: { length: 6.7, width: 2.4, height: 2.4 },
    maxPayload: 16000,
    maxFrontAxle: 6000,
    maxRearAxle: 10000,
    manufacturer: 'Ashok Leyland'
  },
  {
    id: 'tata-signa-2823',
    name: 'Tata Signa 2823.K',
    dimensions: { length: 9.1, width: 2.5, height: 2.6 },
    maxPayload: 28000,
    maxFrontAxle: 10000,
    maxRearAxle: 18000,
    manufacturer: 'Tata Motors'
  },
  {
    id: 'container-20ft',
    name: '20ft High Cube Container',
    dimensions: { length: 5.9, width: 2.35, height: 2.7 },
    maxPayload: 24000,
    maxFrontAxle: 12000,
    maxRearAxle: 15000,
    manufacturer: 'Intermodal'
  },
  {
    id: 'container-40ft',
    name: '40ft Standard Container',
    dimensions: { length: 12.03, width: 2.35, height: 2.39 },
    maxPayload: 26500,
    maxFrontAxle: 12000,
    maxRearAxle: 18000,
    manufacturer: 'Intermodal'
  }
];

export const COLORS = {
  STOP_1: '#ef4444', // red
  STOP_2: '#f59e0b', // amber
  STOP_3: '#10b981', // emerald
  STOP_4: '#3b82f6', // blue
  STOP_5: '#8b5cf6', // violet
  FRAGILE: '#ec4899', // pink
  DEFAULT: '#64748b'  // slate
};
