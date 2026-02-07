
import React, { useMemo } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Grid, Text, Edges, ContactShadows, Float } from '@react-three/drei';
import * as THREE from 'three';
import { TruckPreset, PackedItem, Fragility } from '../types';
import { COLORS } from '../constants';

interface TruckCanvasProps {
  truck: TruckPreset;
  items: PackedItem[];
  loadingStep: number;
}

const ItemBox: React.FC<{ item: PackedItem; visible: boolean; isCurrent: boolean }> = ({ item, visible, isCurrent }) => {
  const color = useMemo(() => {
    if (item.fragility === Fragility.HIGH) return COLORS.FRAGILE;
    const stopColors = [COLORS.STOP_1, COLORS.STOP_2, COLORS.STOP_3, COLORS.STOP_4, COLORS.STOP_5];
    return stopColors[(item.stopId - 1) % stopColors.length] || COLORS.DEFAULT;
  }, [item]);

  if (!visible) return null;

  return (
    <group position={[
      item.position.x + item.actualDimensions.length / 2,
      item.position.z + item.actualDimensions.height / 2,
      item.position.y + item.actualDimensions.width / 2
    ]}>
      {/* Main Cargo Box */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[item.actualDimensions.length, item.actualDimensions.height, item.actualDimensions.width]} />
        <meshStandardMaterial 
          color={color} 
          roughness={0.2} 
          metalness={0.1}
          transparent={!isCurrent}
          opacity={isCurrent ? 1 : 0.85}
          emissive={isCurrent ? color : 'black'}
          emissiveIntensity={isCurrent ? 0.3 : 0}
        />
        <Edges 
          color={isCurrent ? "white" : "black"} 
          threshold={15} 
          opacity={isCurrent ? 1 : 0.3} 
          transparent 
        />
      </mesh>
      
      {/* Box Details Label - Floating above the box */}
      <group position={[0, item.actualDimensions.height / 2 + 0.1, 0]}>
        <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5}>
          <Text
            fontSize={0.08}
            color="white"
            anchorX="center"
            anchorY="bottom"
            outlineColor="black"
            outlineWidth={0.01}
            fontWeight="bold"
          >
            {`${item.step}. ${item.name}\n${item.weight}kg`}
          </Text>
        </Float>
      </group>

      {/* Side Label for Stop ID */}
      <Text
        position={[item.actualDimensions.length / 2 + 0.01, 0, 0]}
        rotation={[0, Math.PI / 2, 0]}
        fontSize={0.06}
        color="white"
        fontWeight="black"
      >
        {`S${item.stopId}`}
      </Text>
    </group>
  );
};

export const TruckCanvas: React.FC<TruckCanvasProps> = ({ truck, items, loadingStep }) => {
  return (
    <div className="w-full h-full bg-slate-950 rounded-2xl overflow-hidden shadow-2xl relative border border-slate-800">
      <Canvas shadows gl={{ antialias: true }}>
        <PerspectiveCamera makeDefault position={[truck.dimensions.length * 1.4, truck.dimensions.height * 1.8, truck.dimensions.width * 1.8]} />
        <OrbitControls enableDamping minDistance={1} maxDistance={40} makeDefault />
        
        <ambientLight intensity={0.7} />
        <pointLight position={[10, 10, 10]} intensity={1.5} castShadow />
        <spotLight position={[-10, 20, 10]} angle={0.15} penumbra={1} intensity={2} castShadow />
        
        {/* Truck Container Interior Shell */}
        <group position={[truck.dimensions.length / 2, truck.dimensions.height / 2, truck.dimensions.width / 2]}>
          {/* Outer Shell (Transparent) */}
          <mesh>
            <boxGeometry args={[truck.dimensions.length + 0.05, truck.dimensions.height + 0.05, truck.dimensions.width + 0.05]} />
            <meshPhysicalMaterial 
              color="#1e293b" 
              transparent 
              opacity={0.1} 
              transmission={0.3}
              side={THREE.BackSide}
            />
            <Edges color="#475569" threshold={15} />
          </mesh>
          
          {/* Floor Plate (Solid) */}
          <mesh position={[0, -truck.dimensions.height / 2, 0]}>
            <boxGeometry args={[truck.dimensions.length, 0.02, truck.dimensions.width]} />
            <meshStandardMaterial color="#0f172a" metalness={0.8} roughness={0.2} />
          </mesh>
        </group>

        {/* Real-time shadows on the floor */}
        <ContactShadows 
          position={[truck.dimensions.length/2, 0, truck.dimensions.width/2]} 
          opacity={0.7} 
          scale={25} 
          blur={1.5} 
          far={10} 
        />

        <Grid 
          infiniteGrid 
          fadeDistance={50} 
          sectionSize={1} 
          sectionThickness={1} 
          sectionColor="#334155" 
          gridSize={50} 
        />

        {/* Render Cargo Items */}
        {items.map((item) => (
          <ItemBox 
            key={item.id} 
            item={item} 
            visible={item.step <= loadingStep} 
            isCurrent={item.step === loadingStep}
          />
        ))}

        {/* Directional Navigation Markers */}
        <group position={[-1, 0, truck.dimensions.width / 2]}>
          <Text rotation={[-Math.PI / 2, 0, 0]} fontSize={0.3} color="#4ade80" fontWeight="black">NOSE / FRONT</Text>
        </group>
        <group position={[truck.dimensions.length + 1, 0, truck.dimensions.width / 2]}>
          <Text rotation={[-Math.PI / 2, 0, 0]} fontSize={0.3} color="#f87171" fontWeight="black">DOORS / REAR</Text>
        </group>
      </Canvas>
      
      {/* UI Overlay Legend */}
      <div className="absolute top-6 right-6 flex flex-col gap-3 pointer-events-none">
        <div className="bg-slate-900/95 backdrop-blur-lg p-5 rounded-2xl border border-slate-700 shadow-2xl ring-1 ring-white/10">
          <h3 className="font-black text-slate-400 uppercase tracking-widest text-[10px] mb-4 border-b border-slate-800 pb-2">Loading Key</h3>
          <div className="space-y-3">
             <div className="flex items-center gap-3">
               <div className="w-4 h-4 rounded-md shadow-lg" style={{backgroundColor: COLORS.FRAGILE}}></div>
               <span className="text-xs font-bold text-white">Fragile (Top Load)</span>
             </div>
             <div className="flex items-center gap-3">
               <div className="w-4 h-4 rounded-md shadow-lg bg-indigo-500"></div>
               <span className="text-xs font-bold text-white">Active Step</span>
             </div>
             <div className="flex items-center gap-3 opacity-60">
               <div className="w-4 h-4 rounded-md shadow-lg bg-slate-600"></div>
               <span className="text-xs font-bold text-slate-300">Base / Packed</span>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};
