
import React from 'react';

export const ArchitectureView: React.FC = () => {
  const layers = [
    {
      title: "Client Layer (Frontend)",
      tech: ["React 19", "Three.js", "Tailwind CSS", "React-Three-Fiber"],
      desc: "Handles real-time 3D rendering, drag-and-drop overrides, and user interaction logic."
    },
    {
      title: "API Gateway & Load Balancer",
      tech: ["NGINX", "AWS ELB"],
      desc: "Routes requests to specific microservices and handles SSL termination."
    },
    {
      title: "Logistics Microservices (Backend)",
      tech: ["Python / FastAPI", "NumPy / SciPy", "Node.js (Orchestrator)"],
      desc: "The 3D Bin Packing Solver (3D-BPP) runs here as a high-performance compute job."
    },
    {
      title: "Data & Caching Layer",
      tech: ["PostgreSQL (Relational Data)", "Redis (Simulation State)", "MongoDB (Logs)"],
      desc: "Postgres stores orders and master truck data. Redis caches active packing sessions for low latency."
    }
  ];

  return (
    <div className="p-8 max-w-5xl mx-auto space-y-12 overflow-y-auto h-full pb-32">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-white mb-2">System Architecture</h2>
        <p className="text-slate-400">High-performance 3-Tier Enterprise Logistics Stack</p>
      </div>

      <div className="grid gap-6">
        {layers.map((layer, i) => (
          <div key={i} className="bg-slate-900 border border-slate-800 p-6 rounded-2xl flex gap-6 items-start hover:border-indigo-500/50 transition-all group">
            <div className="w-12 h-12 rounded-full bg-indigo-600/20 text-indigo-400 flex items-center justify-center shrink-0 border border-indigo-500/20">
              {i + 1}
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-100 mb-2">{layer.title}</h3>
              <p className="text-slate-400 text-sm mb-4 leading-relaxed">{layer.desc}</p>
              <div className="flex flex-wrap gap-2">
                {layer.tech.map(t => (
                  <span key={t} className="px-3 py-1 bg-slate-800 text-slate-300 text-[10px] font-bold uppercase tracking-wider rounded-md border border-slate-700 group-hover:bg-slate-700">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-indigo-900/10 border border-indigo-500/20 p-8 rounded-3xl">
        <h4 className="text-indigo-400 font-bold mb-4 uppercase text-xs tracking-widest">Physics Logic Flow</h4>
        <div className="flex items-center justify-between text-center gap-4">
          <div className="flex-1 p-4 bg-slate-900 rounded-xl border border-slate-800">
            <span className="block text-white font-bold mb-1">Input</span>
            <span className="text-[10px] text-slate-500 italic">JSON Manifest + Truck Specs</span>
          </div>
          <i className="fas fa-arrow-right text-slate-700"></i>
          <div className="flex-1 p-4 bg-indigo-600 rounded-xl border border-indigo-500 shadow-lg shadow-indigo-500/20">
            <span className="block text-white font-bold mb-1">Packer Core</span>
            <span className="text-[10px] text-indigo-100 italic">Multi-Objective Heuristic (LIFO + CoG)</span>
          </div>
          <i className="fas fa-arrow-right text-slate-700"></i>
          <div className="flex-1 p-4 bg-slate-900 rounded-xl border border-slate-800">
            <span className="block text-white font-bold mb-1">3D Mesh</span>
            <span className="text-[10px] text-slate-500 italic">Three.js BufferGeometry Instancing</span>
          </div>
        </div>
      </div>
    </div>
  );
};
