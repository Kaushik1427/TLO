
import React, { useState, useEffect, useRef } from 'react';
import { TruckPreset, OrderItem, PackedItem, LoadSummary, ItemType, Fragility, AppTab, Dimensions } from './types';
import { INDIAN_TRUCK_PRESETS } from './constants';
import { PackerService } from './services/packerService';
import { TruckCanvas } from './components/TruckCanvas';
import { ArchitectureView } from './components/ArchitectureView';
import { TruckDiscovery } from './components/TruckDiscovery';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<AppTab>('optimizer');
  const [trucks, setTrucks] = useState<TruckPreset[]>(INDIAN_TRUCK_PRESETS);
  const [selectedTruck, setSelectedTruck] = useState<TruckPreset>(INDIAN_TRUCK_PRESETS[4]); // Eicher Pro 3015 as default
  const [manifest, setManifest] = useState<OrderItem[]>([
    { id: '1', name: 'Raw Material Bales', dimensions: { length: 1.2, width: 1.0, height: 1.0 }, weight: 450, type: ItemType.PALLET, fragility: Fragility.LOW, stopId: 0, deliveryDate: '2025-07-01', canRotate: false },
    { id: '2', name: 'Industrial Components', dimensions: { length: 0.8, width: 0.8, height: 0.8 }, weight: 200, type: ItemType.CARTON, fragility: Fragility.MED, stopId: 0, deliveryDate: '2025-06-25', canRotate: true },
    { id: '3', name: 'Fragile Electronics', dimensions: { length: 0.6, width: 0.6, height: 0.4 }, weight: 40, type: ItemType.CARTON, fragility: Fragility.HIGH, stopId: 0, deliveryDate: '2025-06-20', canRotate: true },
  ]);

  const [packedResult, setPackedResult] = useState<{ packed: PackedItem[], summary: LoadSummary }>({
    packed: [],
    summary: { fillPercentage: 0, totalWeight: 0, utilizationVolume: 0, axleLoads: { front: 0, rear: 0 }, unpackedItems: [] }
  });

  const [loadingStep, setLoadingStep] = useState(0);
  const [isCalculating, setIsCalculating] = useState(false);
  const [showTruckForm, setShowTruckForm] = useState(false);
  const playIntervalRef = useRef<number | null>(null);

  const runOptimizer = () => {
    setIsCalculating(true);
    if (playIntervalRef.current) window.clearInterval(playIntervalRef.current);
    
    setTimeout(() => {
      const result = PackerService.pack(selectedTruck, manifest);
      setPackedResult(result);
      
      setLoadingStep(0);
      let step = 0;
      const totalSteps = result.packed.length;
      
      if (totalSteps === 0) {
        setIsCalculating(false);
        return;
      }

      const interval = window.setInterval(() => {
        if (step >= totalSteps) {
          window.clearInterval(interval);
          setIsCalculating(false);
          return;
        }
        step++;
        setLoadingStep(step);
      }, 300);
      
      playIntervalRef.current = interval;
    }, 800);
  };

  const handleAddCustomTruck = () => {
    const id = `custom-${Date.now()}`;
    const newTruck: TruckPreset = {
      id,
      name: 'Custom Fleet Vehicle',
      dimensions: { length: 4.0, width: 2.0, height: 2.0 },
      maxPayload: 5000,
      maxFrontAxle: 2000,
      maxRearAxle: 3000,
      manufacturer: 'Custom'
    };
    setTrucks([newTruck, ...trucks]);
    setSelectedTruck(newTruck);
    setShowTruckForm(true); // Open "edit" mode conceptually
  };

  const updateTruck = (id: string, field: keyof TruckPreset, value: any) => {
    const updated = trucks.map(t => t.id === id ? { ...t, [field]: value } : t);
    setTrucks(updated);
    setSelectedTruck(updated.find(t => t.id === id)!);
  };

  const updateTruckDimensions = (id: string, dimField: keyof Dimensions, value: number) => {
    const updated = trucks.map(t => t.id === id ? { ...t, dimensions: { ...t.dimensions, [dimField]: value } } : t);
    setTrucks(updated);
    setSelectedTruck(updated.find(t => t.id === id)!);
  };

  const addNewItem = () => {
    const id = Math.random().toString(36).substr(2, 9);
    const newItem: OrderItem = {
      id,
      name: `New Shipment #${manifest.length + 1}`,
      dimensions: { length: 0.6, width: 0.6, height: 0.6 },
      weight: 60,
      type: ItemType.CARTON,
      fragility: Fragility.MED,
      stopId: 0,
      deliveryDate: '2025-06-30',
      canRotate: true
    };
    setManifest([...manifest, newItem]);
  };

  const removeItem = (id: string) => {
    setManifest(manifest.filter(m => m.id !== id));
  };

  const updateItem = (id: string, field: keyof OrderItem, value: any) => {
    setManifest(manifest.map(m => m.id === id ? { ...m, [field]: value } : m));
  };

  const updateItemDimensions = (id: string, dimField: keyof Dimensions, value: number) => {
    setManifest(manifest.map(m => m.id === id ? { ...m, dimensions: { ...m.dimensions, [dimField]: value } } : m));
  };

  const NavButton: React.FC<{ tab: AppTab, icon: string, label: string }> = ({ tab, icon, label }) => (
    <button 
      onClick={() => setActiveTab(tab)}
      className={`px-5 py-2.5 rounded-2xl flex items-center gap-3 text-sm font-black transition-all ${
        activeTab === tab 
        ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-600/20' 
        : 'text-slate-500 hover:text-slate-200 hover:bg-slate-800'
      }`}
    >
      <i className={`fas ${icon}`}></i> {label}
    </button>
  );

  return (
    <div className="flex flex-col h-screen bg-slate-950 text-slate-200 overflow-hidden font-sans">
      <header className="h-20 flex items-center justify-between px-8 bg-slate-900 border-b border-slate-800 z-50">
        <div className="flex items-center gap-10">
          <div className="flex items-center gap-4">
            <div className="w-11 h-11 bg-indigo-600 rounded-2xl flex items-center justify-center text-white shadow-2xl rotate-3">
              <i className="fas fa-truck-fast text-xl"></i>
            </div>
            <div>
              <h1 className="text-xl font-black tracking-tighter italic">OPTILOAD <span className="text-indigo-500 text-xs align-top not-italic">PRO</span></h1>
              <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest">Enterprise Logistics AI</p>
            </div>
          </div>
          <nav className="flex gap-2">
            <NavButton tab="optimizer" icon="fa-cube" label="Optimizer" />
            <NavButton tab="truck-discovery" icon="fa-search" label="Truck Discovery" />
            <NavButton tab="architecture" icon="fa-network-wired" label="Architecture" />
          </nav>
        </div>

        <div className="flex gap-4">
          <button 
            onClick={runOptimizer}
            disabled={isCalculating || manifest.length === 0}
            className={`h-12 px-10 rounded-2xl text-sm font-black transition-all flex items-center gap-3 shadow-2xl ${
              isCalculating 
              ? 'bg-slate-800 text-slate-500 cursor-wait border border-slate-700' 
              : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-indigo-600/40'
            }`}
          >
            {isCalculating ? (
              <><i className="fas fa-cog animate-spin"></i> CALCULATING...</>
            ) : (
              <><i className="fas fa-play"></i> RUN OPTIMIZER</>
            )}
          </button>
        </div>
      </header>

      <main className="flex-1 flex overflow-hidden">
        {activeTab === 'optimizer' ? (
          <>
            {/* Sidebar with Truck and Item Management */}
            <aside className="w-[480px] flex flex-col border-r border-slate-800 bg-slate-900/30 overflow-hidden">
              {/* Truck Selector & Editor */}
              <div className="p-8 border-b border-slate-800 space-y-4 bg-slate-900/40">
                <div className="flex items-center justify-between mb-2">
                  <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest block">1. Selected Truck</label>
                  <button onClick={handleAddCustomTruck} className="text-[10px] text-indigo-400 font-black hover:text-white transition-colors">+ NEW TRUCK</button>
                </div>
                <select 
                  className="w-full bg-slate-800 border-2 border-slate-700 rounded-2xl px-5 py-3.5 text-sm font-black focus:border-indigo-500 outline-none transition-all shadow-inner"
                  value={selectedTruck.id}
                  onChange={(e) => setSelectedTruck(trucks.find(t => t.id === e.target.value)!)}
                >
                  {trucks.map(t => (
                    <option key={t.id} value={t.id}>{t.name} ({t.manufacturer})</option>
                  ))}
                </select>
                
                {/* Truck Detail Toggles/Editors */}
                <div className="grid grid-cols-2 gap-3">
                   <div className="bg-slate-950/40 p-3 rounded-xl border border-slate-800">
                      <span className="block text-[8px] font-black text-slate-600 uppercase mb-1">Internal Length (m)</span>
                      <input type="number" step="0.1" className="bg-transparent w-full text-xs font-black text-indigo-300 outline-none" value={selectedTruck.dimensions.length} onChange={(e) => updateTruckDimensions(selectedTruck.id, 'length', Number(e.target.value))} />
                   </div>
                   <div className="bg-slate-950/40 p-3 rounded-xl border border-slate-800">
                      <span className="block text-[8px] font-black text-slate-600 uppercase mb-1">Max Payload (kg)</span>
                      <input type="number" step="50" className="bg-transparent w-full text-xs font-black text-indigo-300 outline-none" value={selectedTruck.maxPayload} onChange={(e) => updateTruck(selectedTruck.id, 'maxPayload', Number(e.target.value))} />
                   </div>
                </div>
              </div>

              {/* Cargo Manifest */}
              <div className="flex-1 flex flex-col min-h-0">
                <div className="px-8 py-6 flex items-center justify-between border-b border-slate-800/50">
                  <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-widest">2. Cargo Items ({manifest.length})</h3>
                  <button 
                    onClick={addNewItem}
                    className="text-[9px] bg-indigo-600 text-white px-3 py-1.5 rounded-lg font-black transition-all hover:bg-indigo-500 shadow-lg shadow-indigo-600/20"
                  >
                    + ADD ITEM
                  </button>
                </div>
                
                <div className="flex-1 overflow-y-auto px-8 py-6 space-y-4 scrollbar-hide">
                  {manifest.map((item) => (
                    <div key={item.id} className="p-4 bg-slate-900/60 border border-slate-800 rounded-3xl hover:border-slate-700 transition-all group shadow-sm">
                      <div className="flex justify-between items-center mb-3">
                        <input 
                          className="bg-transparent font-black text-sm text-white focus:outline-none w-full border-b border-transparent focus:border-indigo-500" 
                          value={item.name} 
                          onChange={(e) => updateItem(item.id, 'name', e.target.value)}
                        />
                        <button onClick={() => removeItem(item.id)} className="text-slate-700 hover:text-red-500 ml-3 transition-colors">
                          <i className="fas fa-trash text-[10px]"></i>
                        </button>
                      </div>
                      <div className="grid grid-cols-3 gap-2">
                        <div className="bg-slate-950/50 p-2 rounded-xl border border-slate-800/50 text-center">
                          <span className="block text-[7px] font-black text-slate-600 uppercase">L (m)</span>
                          <input type="number" step="0.1" className="bg-transparent w-full text-center text-[10px] font-bold text-indigo-400 outline-none" value={item.dimensions.length} onChange={(e) => updateItemDimensions(item.id, 'length', Number(e.target.value))} />
                        </div>
                        <div className="bg-slate-950/50 p-2 rounded-xl border border-slate-800/50 text-center">
                          <span className="block text-[7px] font-black text-slate-600 uppercase">W (m)</span>
                          <input type="number" step="0.1" className="bg-transparent w-full text-center text-[10px] font-bold text-indigo-400 outline-none" value={item.dimensions.width} onChange={(e) => updateItemDimensions(item.id, 'width', Number(e.target.value))} />
                        </div>
                        <div className="bg-slate-950/50 p-2 rounded-xl border border-slate-800/50 text-center">
                          <span className="block text-[7px] font-black text-slate-600 uppercase">H (m)</span>
                          <input type="number" step="0.1" className="bg-transparent w-full text-center text-[10px] font-bold text-indigo-400 outline-none" value={item.dimensions.height} onChange={(e) => updateItemDimensions(item.id, 'height', Number(e.target.value))} />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Status Board */}
              <div className="p-8 bg-slate-900 border-t border-slate-800">
                 <div className="grid grid-cols-2 gap-4 mb-4">
                    <div className="p-4 bg-indigo-600/10 border border-indigo-500/20 rounded-2xl">
                       <span className="text-[8px] font-black text-indigo-400 uppercase block mb-1">Vol Efficiency</span>
                       <span className="text-xl font-black text-white">{packedResult.summary.fillPercentage.toFixed(0)}%</span>
                    </div>
                    <div className="p-4 bg-slate-950/40 border border-slate-800 rounded-2xl">
                       <span className="text-[8px] font-black text-slate-500 uppercase block mb-1">Weight Ratio</span>
                       <span className={`text-xl font-black ${packedResult.summary.totalWeight > selectedTruck.maxPayload ? 'text-red-500' : 'text-white'}`}>
                          {Math.round((packedResult.summary.totalWeight / selectedTruck.maxPayload) * 100)}%
                       </span>
                    </div>
                 </div>
                 {packedResult.summary.unpackedItems.length > 0 && (
                   <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-xl">
                      <p className="text-[10px] font-black text-red-400 uppercase flex items-center gap-2">
                        <i className="fas fa-exclamation-triangle"></i> {packedResult.summary.unpackedItems.length} Items Skip (Too Big/Heavy)
                      </p>
                   </div>
                 )}
              </div>
            </aside>

            {/* Visualizer Area */}
            <section className="flex-1 p-8 bg-slate-950 flex flex-col gap-6 relative overflow-hidden">
              <div className="flex-1 min-h-0 relative">
                 <TruckCanvas 
                    truck={selectedTruck} 
                    items={packedResult.packed} 
                    loadingStep={loadingStep} 
                 />

                 {/* Step-by-Step Sequence Guide */}
                 <div className="absolute top-6 left-6 w-80 max-h-[85%] bg-slate-900/95 backdrop-blur-xl border border-slate-700 rounded-[32px] p-6 shadow-2xl flex flex-col pointer-events-auto">
                    <div className="mb-4 pb-4 border-b border-slate-800 flex items-center justify-between">
                       <div>
                         <h3 className="text-[11px] font-black text-white uppercase tracking-widest">3. Loading Plan</h3>
                         <p className="text-[9px] text-slate-500 font-bold mt-1">FOLLOW THIS SEQUENCE</p>
                       </div>
                       <div className="text-indigo-400 text-xs font-black bg-indigo-400/10 px-2 py-1 rounded">LIFO AI</div>
                    </div>
                    
                    <div className="flex-1 overflow-y-auto space-y-3 pr-2 scrollbar-hide">
                       {packedResult.packed.length > 0 ? packedResult.packed.map((item) => (
                         <div 
                          key={item.id}
                          onClick={() => setLoadingStep(item.step)}
                          className={`p-4 rounded-2xl border transition-all cursor-pointer ${
                            loadingStep === item.step 
                            ? 'bg-indigo-600 border-indigo-400 shadow-xl scale-[1.03]' 
                            : 'bg-slate-800/40 border-slate-700 hover:bg-slate-800 text-slate-400'
                          }`}
                         >
                            <div className="flex items-center gap-4">
                               <div className={`w-8 h-8 rounded-xl flex items-center justify-center text-[11px] font-black shrink-0 ${
                                 loadingStep === item.step ? 'bg-white text-indigo-600' : 'bg-slate-700 text-slate-500'
                               }`}>
                                 {item.step}
                               </div>
                               <div className="min-w-0">
                                  <h4 className={`text-[11px] font-black uppercase truncate ${loadingStep === item.step ? 'text-white' : 'text-slate-300'}`}>
                                    {item.name}
                                  </h4>
                                  <div className="flex gap-2 mt-1">
                                    <span className="text-[8px] font-bold opacity-70">{item.weight}kg</span>
                                    <span className={`text-[7px] px-1.5 rounded-full font-black ${item.fragility === Fragility.HIGH ? 'bg-pink-500/30 text-pink-300' : 'bg-slate-700 text-slate-500'}`}>
                                      {item.fragility}
                                    </span>
                                  </div>
                               </div>
                            </div>
                         </div>
                       )) : (
                         <div className="text-center py-20 opacity-30">
                            <i className="fas fa-layer-group text-3xl mb-4 block"></i>
                            <p className="text-[10px] font-black uppercase tracking-widest">Ready to Optimize</p>
                         </div>
                       )}
                    </div>
                 </div>
              </div>

              {/* Playback Controls */}
              <div className="h-32 bg-slate-900 border border-slate-800 rounded-[32px] px-10 flex items-center gap-12 shadow-2xl">
                <div className="flex items-center gap-5">
                  <button onClick={() => setLoadingStep(Math.max(0, loadingStep - 1))} className="w-14 h-14 rounded-2xl bg-slate-800 hover:bg-slate-700 transition-all text-slate-400"><i className="fas fa-step-backward"></i></button>
                  <button 
                    onClick={() => {
                      if (loadingStep >= packedResult.packed.length) setLoadingStep(0);
                      else {
                         let s = loadingStep;
                         const itv = window.setInterval(() => {
                           if (s >= packedResult.packed.length) { window.clearInterval(itv); return; }
                           s++; setLoadingStep(s);
                         }, 400);
                      }
                    }}
                    className="w-16 h-16 rounded-2xl bg-indigo-600 hover:bg-indigo-500 transition-all text-white shadow-xl shadow-indigo-600/30"
                  >
                    <i className={`fas ${loadingStep === packedResult.packed.length ? 'fa-redo' : 'fa-play'}`}></i>
                  </button>
                  <button onClick={() => setLoadingStep(Math.min(packedResult.packed.length, loadingStep + 1))} className="w-14 h-14 rounded-2xl bg-slate-800 hover:bg-slate-700 transition-all text-slate-400"><i className="fas fa-step-forward"></i></button>
                </div>

                <div className="flex-1 space-y-4">
                   <div className="flex justify-between items-center px-2">
                      <span className="text-[11px] font-black text-slate-500 uppercase tracking-widest">Load Order Progress</span>
                      <span className="text-xs font-black text-indigo-400">UNIT {loadingStep} / {packedResult.packed.length}</span>
                   </div>
                   <input type="range" min="0" max={packedResult.packed.length} value={loadingStep} onChange={(e) => setLoadingStep(Number(e.target.value))} className="w-full h-2.5 bg-slate-800 rounded-full appearance-none cursor-pointer accent-indigo-500" />
                </div>
              </div>
            </section>
          </>
        ) : activeTab === 'architecture' ? (
          <ArchitectureView />
        ) : (
          <TruckDiscovery onImport={(truck) => { setTrucks([truck, ...trucks]); setSelectedTruck(truck); setActiveTab('optimizer'); }} />
        )}
      </main>
    </div>
  );
};

export default App;
