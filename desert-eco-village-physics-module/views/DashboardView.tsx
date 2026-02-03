import React from 'react';
import { Target, Users, AlertTriangle, ArrowRight } from 'lucide-react';
import { ViewState } from '../types';

interface DashboardViewProps {
  onChangeView: (view: ViewState) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({ onChangeView }) => {
  return (
    <div className="space-y-8 animate-fade-in pb-12">
      <div className="bg-gradient-to-r from-sand-600 to-sand-800 text-white rounded-2xl p-8 shadow-xl relative overflow-hidden">
        {/* Decorative background element */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-10 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
        
        <h1 className="text-3xl font-bold mb-4 relative z-10">Desert Eco-Village Physics Proposal</h1>
        <p className="text-sand-100 max-w-3xl text-lg leading-relaxed relative z-10">
          Technical feasibility study and physics modeling for a sustainable, self-sufficient desert habitat. 
          This module addresses the core physical challenges: thermal regulation, energy storage density, and thermodynamic efficiency of water cycles.
        </p>
      </div>

      {/* Core Challenges */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div 
          className="bg-white/80 backdrop-blur-sm p-6 rounded-xl border-l-4 border-blue-500 shadow-sm hover:shadow-lg transition-all cursor-pointer group"
          onClick={() => onChangeView(ViewState.WATER)}
        >
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 bg-blue-50 rounded-full text-blue-600">
              <AlertTriangle size={24} />
            </div>
            <ArrowRight className="text-gray-300 group-hover:text-blue-500 transition transform group-hover:translate-x-1" />
          </div>
          <h3 className="text-xl font-bold text-gray-800 mb-2">Water Scarcity</h3>
          <p className="text-gray-600 text-sm">
            Low precipitation &amp; high evaporation. Requires closed-loop optimization and thermodynamic analysis of desalination.
          </p>
        </div>

        <div 
          className="bg-white/80 backdrop-blur-sm p-6 rounded-xl border-l-4 border-yellow-500 shadow-sm hover:shadow-lg transition-all cursor-pointer group"
          onClick={() => onChangeView(ViewState.ENERGY)}
        >
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 bg-yellow-50 rounded-full text-yellow-600">
              <AlertTriangle size={24} />
            </div>
            <ArrowRight className="text-gray-300 group-hover:text-yellow-500 transition transform group-hover:translate-x-1" />
          </div>
          <h3 className="text-xl font-bold text-gray-800 mb-2">Energy Intermittency</h3>
          <p className="text-gray-600 text-sm">
            Solar flux is high but discontinuous. Needs physics-based selection of thermal vs. electrochemical storage buffers.
          </p>
        </div>

        <div 
          className="bg-white/80 backdrop-blur-sm p-6 rounded-xl border-l-4 border-red-500 shadow-sm hover:shadow-lg transition-all cursor-pointer group"
          onClick={() => onChangeView(ViewState.ENVIRONMENT)}
        >
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 bg-red-50 rounded-full text-red-600">
              <AlertTriangle size={24} />
            </div>
            <ArrowRight className="text-gray-300 group-hover:text-red-500 transition transform group-hover:translate-x-1" />
          </div>
          <h3 className="text-xl font-bold text-gray-800 mb-2">Extreme Heat</h3>
          <p className="text-gray-600 text-sm">
            Modeling heat transfer ($Q$) for passive cooling and material selection to ensure human survival limits.
          </p>
        </div>
      </div>

      {/* Role & Context */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white/90 backdrop-blur rounded-xl border border-sand-200 shadow-sm">
          <h3 className="flex items-center text-lg font-bold text-sand-800 mb-4 p-6 border-b border-sand-100">
            <Users className="mr-2" size={20} />
            Interdisciplinary Collaboration
          </h3>
          <div className="p-6 space-y-4">
            <div className="flex items-start p-3 bg-sand-50 rounded-lg">
              <span className="font-bold text-sand-900 w-24 shrink-0">Physics</span>
              <p className="text-sm text-sand-700">Lead on storage tech stability, environmental modeling, and fluid dynamics of water systems.</p>
            </div>
            <div className="flex items-start p-3 bg-gray-50 rounded-lg opacity-75">
              <span className="font-bold text-gray-700 w-24 shrink-0">CS</span>
              <p className="text-sm text-gray-600">Smart dispatch systems, digital twin integration (Data Consumer).</p>
            </div>
            <div className="flex items-start p-3 bg-gray-50 rounded-lg opacity-75">
              <span className="font-bold text-gray-700 w-24 shrink-0">Photoelectric</span>
              <p className="text-sm text-gray-600">PV efficiency optimization and grid layout (Energy Source).</p>
            </div>
          </div>
        </div>

        <div className="bg-white/90 backdrop-blur rounded-xl border border-sand-200 shadow-sm">
          <h3 className="flex items-center text-lg font-bold text-sand-800 mb-4 p-6 border-b border-sand-100">
            <Target className="mr-2" size={20} />
            Immediate Action Items
          </h3>
          <ul className="p-6 pt-0 list-disc list-inside space-y-3 text-gray-700 text-sm">
            <li>Define the <strong>Heat Transfer Model</strong> for shelter insulation (Completed in Environment module).</li>
            <li>Calculate <strong>Specific Heat Capacity ($C_p$)</strong> requirements for Molten Salt storage (See Energy module).</li>
            <li>Establish <strong>Osmotic Pressure</strong> baselines for RO desalination efficiency (See Water module).</li>
            <li>Analyze <strong>Wind Profiles</strong> to determine optimal structure height and ventilation.</li>
          </ul>
        </div>
      </div>

      <footer className="text-center text-sand-800/60 mt-16 pt-8 border-t border-sand-200/50 font-mono text-sm">
        Made by lby
      </footer>
    </div>
  );
};