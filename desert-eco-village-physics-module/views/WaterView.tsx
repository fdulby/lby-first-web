import React, { useState } from 'react';
import { FormulaCard } from '../components/FormulaCard';
import { Droplets, Recycle, ArrowRightCircle, CloudRain } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const WaterView: React.FC = () => {

  // Osmotic Pressure vs Salinity Data
  const generateOsmoticData = () => {
    const data = [];
    // π = iMRT. R=0.0831, T=298K (25C). i=2 (NaCl)
    // 1 M NaCl approx 58.44 g/L = 58440 ppm
    // x axis: ppm. 
    for (let ppm = 5000; ppm <= 45000; ppm += 5000) {
      const M = ppm / 58440; 
      const pressure = 2 * M * 0.0831 * 298; // bar
      data.push({
        ppm: ppm,
        pressure: parseFloat(pressure.toFixed(1))
      });
    }
    return data;
  };

  const osmoticData = generateOsmoticData();

  return (
    <div className="space-y-8 animate-fade-in">
      <header className="bg-white/50 backdrop-blur-sm p-4 rounded-xl border border-sand-200">
        <h2 className="text-2xl font-bold text-sand-900">Water Cycle & Desalination</h2>
        <p className="text-sand-600">Thermodynamics of Reverse Osmosis (RO) & Harvesting</p>
      </header>

      {/* Process Diagram */}
      <div className="bg-white/90 backdrop-blur p-8 rounded-xl border border-sand-200 shadow-sm overflow-hidden relative">
        <h3 className="text-lg font-semibold mb-8 text-gray-800 text-center">Proposed Closed-Loop Water System</h3>
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 relative z-10">
          <div className="flex flex-col items-center text-center w-40">
            <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mb-3 shadow-md">
              <Droplets size={28} />
            </div>
            <h4 className="font-bold text-gray-800">Source</h4>
            <p className="text-xs text-gray-500">Saline Aquifer / Rain</p>
          </div>
          <ArrowRightCircle className="text-sand-300 hidden md:block" size={32} />
          <div className="flex flex-col items-center text-center w-40">
             <div className="w-16 h-16 bg-teal-100 text-teal-600 rounded-full flex items-center justify-center mb-3 shadow-md border-2 border-teal-500">
              <span className="font-bold font-mono">RO</span>
            </div>
            <h4 className="font-bold text-gray-800">Desalination</h4>
            <p className="text-xs text-gray-500">Reverse Osmosis</p>
          </div>
          <ArrowRightCircle className="text-sand-300 hidden md:block" size={32} />
           <div className="flex flex-col items-center text-center w-40">
             <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-3 shadow-md">
              <Recycle size={28} />
            </div>
            <h4 className="font-bold text-gray-800">Usage & Recovery</h4>
            <p className="text-xs text-gray-500">Agriculture / Potable</p>
          </div>
        </div>
        <div className="absolute top-1/2 left-10 right-10 h-1 bg-sand-100 -z-0 hidden md:block transform -translate-y-4"></div>
      </div>

      {/* Osmotic Physics Section */}
      <section className="bg-white/90 backdrop-blur p-6 rounded-xl border border-sand-200 shadow-sm">
         <h3 className="text-xl font-bold text-sand-800 mb-6 border-b border-sand-100 pb-2">1. Desalination Thermodynamics</h3>
         <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="h-64">
               <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={osmoticData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="ppm" label={{ value: 'Salinity (ppm)', position: 'insideBottom', offset: -5 }} />
                    <YAxis label={{ value: 'Osmotic Pressure (bar)', angle: -90, position: 'insideLeft' }} />
                    <Tooltip contentStyle={{ backgroundColor: '#fff', borderRadius: '8px' }} />
                    <Legend />
                    <Line type="monotone" dataKey="pressure" stroke="#0d9488" strokeWidth={3} name="Min. Pressure Required" />
                  </LineChart>
               </ResponsiveContainer>
               <p className="text-center text-xs text-gray-500 mt-2">Seawater (~35,000 ppm) requires >27 bar just to overcome osmosis.</p>
            </div>
            <div className="space-y-4">
               <FormulaCard 
                title="RO Transport Model"
                formula={<span>J<sub>w</sub> = A(&Delta;P - &Delta;&pi;)</span>}
                description="The rate of water flow (flux Jw) depends on how much the applied pressure (ΔP) exceeds the osmotic pressure (Δπ)."
                variables={[
                  { symbol: 'Jw', meaning: 'Water Flux', unit: 'm/s' },
                  { symbol: 'A', meaning: 'Permeability', unit: 'coeff' },
                  { symbol: 'ΔP', meaning: 'Pump Pressure', unit: 'Pa' },
                ]}
              />
               <FormulaCard 
                title="Osmotic Pressure"
                formula={<span>&pi; = iMRT</span>}
                description="Higher desert temperatures (T) increase osmotic pressure, requiring more energy to desalinate."
                variables={[
                  { symbol: 'i', meaning: 'Van \'t Hoff', unit: '~2' },
                  { symbol: 'M', meaning: 'Molarity', unit: 'mol/L' },
                  { symbol: 'T', meaning: 'Temp', unit: 'K' },
                ]}
              />
            </div>
         </div>
      </section>

      {/* Rainwater Section */}
      <section className="bg-white/90 backdrop-blur p-6 rounded-xl border border-sand-200 shadow-sm">
         <div className="flex items-center mb-4">
            <div className="bg-blue-100 p-2 rounded-lg mr-3 text-blue-600"><CloudRain size={24} /></div>
            <h3 className="text-xl font-bold text-sand-800">2. Rainwater Harvesting Physics</h3>
         </div>
         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FormulaCard 
                title="Collection Potential"
                formula={<span>Q = A &cdot; P &cdot; &eta;</span>}
                description="Even with low desert precipitation (P < 250mm), a large surface area (A) can yield significant water for backup."
                variables={[
                  { symbol: 'Q', meaning: 'Volume', unit: 'm³/yr' },
                  { symbol: 'A', meaning: 'Roof Area', unit: 'm²' },
                  { symbol: 'P', meaning: 'Precipitation', unit: 'm' },
                  { symbol: 'η', meaning: 'Efficiency', unit: '0.8-0.9' },
                ]}
              />
            <div className="bg-sand-50 p-4 rounded-lg border border-sand-100 text-sm text-gray-700">
               <h4 className="font-bold mb-2">Design Constraints:</h4>
               <ul className="list-disc list-inside space-y-2">
                  <li><strong>First Flush:</strong> Must divert initial 1-2mm of rain due to heavy dust accumulation on desert surfaces.</li>
                  <li><strong>Evaporation:</strong> Storage must be underground to prevent losses from {'$E_{vap} \\approx 3000mm/yr$'}.</li>
               </ul>
            </div>
         </div>
      </section>
    </div>
  );
};

export default WaterView;