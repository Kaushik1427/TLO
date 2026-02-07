
import { OrderItem, PackedItem, TruckPreset, Fragility, LoadSummary } from '../types';

export class PackerService {
  static pack(truck: TruckPreset, items: OrderItem[]): { packed: PackedItem[], summary: LoadSummary } {
    // 1. Assign Stop IDs based on Delivery Date (Earlier date = Stop 1, Tail)
    const uniqueDates = Array.from(new Set(items.map(i => i.deliveryDate))).sort();
    
    const preparedItems = items.map(item => ({
      ...item,
      // Mapping: Earliest Date -> Stop 1 (Tail), Latest Date -> Stop N (Nose)
      stopId: uniqueDates.indexOf(item.deliveryDate) + 1
    }));

    // 2. Pre-sort for LIFO
    // Items for LATER stops (higher stopId) must be at the Front (X=0)
    const sortedItems = [...preparedItems].sort((a, b) => {
      // First sort by Stop ID descending (Furthest stop loaded first)
      if (a.stopId !== b.stopId) return b.stopId - a.stopId;
      
      // Then by fragility (Low fragility on bottom)
      if (a.fragility !== b.fragility) {
        const priority = { [Fragility.LOW]: 0, [Fragility.MED]: 1, [Fragility.HIGH]: 2 };
        return priority[a.fragility] - priority[b.fragility];
      }
      
      // Finally by size (Largest first)
      return (b.dimensions.length * b.dimensions.width * b.dimensions.height) - 
             (a.dimensions.length * a.dimensions.width * a.dimensions.height);
    });

    const packed: PackedItem[] = [];
    const unpacked: OrderItem[] = [];
    
    let currentX = 0;
    let currentY = 0;
    let currentZ = 0;
    let maxLayerHeight = 0;
    let maxRowWidth = 0;
    let totalWeight = 0;

    for (const item of sortedItems) {
      if (item.dimensions.length > truck.dimensions.length || 
          totalWeight + item.weight > truck.maxPayload) {
        unpacked.push(item);
        continue;
      }

      if (currentY + item.dimensions.width > truck.dimensions.width) {
        currentY = 0;
        currentX += maxRowWidth;
        maxRowWidth = 0;
      }

      if (currentX + item.dimensions.length > truck.dimensions.length) {
        currentX = 0;
        currentY = 0;
        currentZ += maxLayerHeight;
        maxLayerHeight = 0;
        
        if (currentZ + item.dimensions.height > truck.dimensions.height) {
          unpacked.push(item);
          continue;
        }
      }

      packed.push({
        ...item,
        position: { x: currentX, y: currentY, z: currentZ },
        actualDimensions: { ...item.dimensions },
        step: packed.length + 1
      });

      totalWeight += item.weight;
      currentY += item.dimensions.width;
      maxRowWidth = Math.max(maxRowWidth, item.dimensions.length);
      maxLayerHeight = Math.max(maxLayerHeight, item.dimensions.height);
    }

    const truckVolume = truck.dimensions.length * truck.dimensions.width * truck.dimensions.height;
    const usedVolume = packed.reduce((sum, item) => sum + (item.dimensions.length * item.dimensions.width * item.dimensions.height), 0);
    
    const centerOfGravityX = packed.reduce((sum, item) => sum + (item.weight * (item.position.x + item.dimensions.length/2)), 0) / totalWeight || 0;
    const rearRatio = centerOfGravityX / truck.dimensions.length;
    const frontRatio = 1 - rearRatio;

    return {
      packed,
      summary: {
        fillPercentage: (usedVolume / truckVolume) * 100,
        totalWeight,
        utilizationVolume: usedVolume,
        axleLoads: {
          front: totalWeight * frontRatio,
          rear: totalWeight * rearRatio
        },
        unpackedItems: unpacked
      }
    };
  }
}
