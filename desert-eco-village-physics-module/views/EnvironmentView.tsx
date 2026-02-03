import React, { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, AreaChart, Area } from 'recharts';
import { FormulaCard } from '../components/FormulaCard';
import { Settings, ThermometerSun, Wind } from 'lucide-react';

const EnvironmentView: React.FC = () => {
  const [insulationK, setInsulationK] = useState(0.04);
  const [roughnessZ0, setRoughnessZ0] = useState(0.01); // 0.0001 (smooth) to 0.1 (rough)

  // 1. Diurnal Temp Data
  const generateTempData = () => {
    const data = [];
    for (let i = 0; i <= 24; i++) {
      const ambient = 35 + 15 * Math.sin(((i - 9) * Math.PI) / 12);
      const lagFactor = 1 / (insulationK * 50);
      const internal = 24 + (ambient - 24) * 0.3 * (insulationK * 10); 
      data.push({
        time: `${i}:00`,
        Ambient: parseFloat(ambient.toFixed(1)),
        Internal: parseFloat(internal.toFixed(1)),
        SolarFlux: i > 6 && i < 18 ? Math.max(0, 1000 * Math.sin(((i - 6) * Math.PI) / 12)) : 0
      });
    }
    return data;
  };

  // 2. Wind Profile Data (Log Law)
  // u(z) = (u* / k) * ln(z / z0)
  const generateWindData = () => {
    const data = [];
    const u_star = 0.5; // friction velocity m/s
    const k = 0.41; // Von Karman constant
    
    // Compare current Z0 setting with a fixed reference
    for (let z = 1; z <= 50; z+=2) {
      const u_current = (u_star / k) * Math.log(z / roughnessZ0);
      const u_smooth = (u_star / k) * Math.log(z / 0.0001); // Smooth sand
      data.push({
        height: z,
        SpeedCurrent: Math.max(0, parseFloat(u_current.toFixed(1))),
        SpeedSmooth: Math.max(0, parseFloat(u_smooth.toFixed(1))),
      });
    }
    return data;
  };

  const tempData = generateTempData();
  const windData = generateWindData();

  return (
    <div className="space-y-8 animate-fade-in">
      <header className="flex justify-between items-center bg-white/50 backdrop-blur-sm p-4 rounded-xl border border-sand-200">
        <div>
          <h2 className="text-2xl font-bold text-sand-900">Environment Modeling</h2>
          <p className="text-sand-600">Thermal dynamics, Radiation Balance & Boundary Layers</p>
        </div>
        <div className="flex gap-4">
          <div className="bg-white p-2 rounded-lg border border-sand-200 flex flex-col items-end shadow-sm">
             <div className="flex items-center text-xs text-sand-500 mb-1">
                <Settings size={14} className="mr-1" /> Insulation ($k$)
             </div>
             <input 
              type="range" min="0.01" max="0.2" step="0.01" 
              value={insulationK} 
              onChange={(e) => setInsulationK(parseFloat(e.target.value))}
              className="w-24 accent-sand-600 h-2"
            />
          </div>
        </div>
      </header>

      {/* Surface Energy Balance Section */}
      <section className="bg-white/90 backdrop-blur p-6 rounded-xl border border-sand-200 shadow-sm">
        <h3 className="text-xl font-bold text-sand-800 mb-4 border-b border-sand-100 pb-2">1. Surface Energy Balance Model</h3>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
           <div className="lg:col-span-2 space-y-4">
              <p className="text-gray-700 leading-relaxed">
                The core of the desert thermal environment is the balance of fluxes at the surface. During the day, intense solar radiation ({'$Q_{abs}$'}) is partitioned into heating the air ({'$Q_{sen}$'}) and conducting heat into the soil ({'$Q_{cond}$'}).
              </p>
              <div className="bg-sand-50 p-4 rounded-lg font-mono text-sm text-sand-900 border border-sand-200">
                Q<sub>abs</sub> = Q<sub>rad</sub> + Q<sub>sen</sub> + Q<sub>lat</sub> + Q<sub>cond</sub> + Q<sub>stor</sub>
              </div>
              <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
                 <ul className="list-disc list-inside">
                    <li>{'$Q_{abs}$'}: Absorbed Solar Radiation</li>
                    <li>{'$Q_{rad}$'}: Longwave Radiation Loss</li>
                    <li>{'$Q_{lat}$'}: Latent Heat (Ignorable in desert)</li>
                 </ul>
                 <ul className="list-disc list-inside">
                    <li>{'$Q_{sen}$'}: Sensible Heat Flux</li>
                    <li>{'$Q_{cond}$'}: Soil Heat Conduction</li>
                    <li>{'$Q_{stor}$'}: Surface Heat Storage</li>
                 </ul>
              </div>
           </div>
           <div>
              <FormulaCard 
                title="Net Longwave Radiation"
                formula={<span>Q<sub>rad</sub> = &epsilon;&sigma;T<sub>s</sub><sup>4</sup> - &epsilon;<sub>a</sub>&sigma;T<sub>a</sub><sup>4</sup></span>}
                description="Radiative cooling at night depends on the temperature difference between the surface (Ts) and the atmosphere (Ta)."
                variables={[
                  { symbol: 'ε', meaning: 'Emissivity', unit: '0.95' },
                  { symbol: 'σ', meaning: 'Stefan-Boltzmann', unit: '' },
                  { symbol: 'Ts', meaning: 'Surface Temp', unit: 'K' },
                ]}
              />
           </div>
        </div>
      </section>

      {/* Thermal & Solar Chart */}
      <div className="bg-white/90 backdrop-blur p-6 rounded-xl border border-sand-200 shadow-sm h-96">
        <h3 className="text-lg font-semibold mb-4 text-gray-800 flex items-center">
          <ThermometerSun className="mr-2 text-red-500" />
          Diurnal Temperature & Solar Flux
        </h3>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={tempData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e5e5" />
            <XAxis dataKey="time" stroke="#94a3b8" fontSize={12} tickMargin={10} />
            <YAxis yAxisId="left" stroke="#ef4444" fontSize={12} label={{ value: 'Temp (°C)', angle: -90, position: 'insideLeft' }} />
            <YAxis yAxisId="right" orientation="right" stroke="#eab308" fontSize={12} label={{ value: 'Flux (W/m²)', angle: 90, position: 'insideRight' }} />
            <Tooltip contentStyle={{ backgroundColor: '#fff', borderRadius: '8px' }} />
            <Legend verticalAlign="top" height={36}/>
            <Line yAxisId="left" type="monotone" dataKey="Ambient" stroke="#ef4444" strokeWidth={2} dot={false} />
            <Line yAxisId="left" type="monotone" dataKey="Internal" stroke="#3b82f6" strokeWidth={2} dot={false} name="Shelter (Simulated)" />
            <Line yAxisId="right" type="monotone" dataKey="SolarFlux" stroke="#eab308" strokeWidth={2} dot={false} strokeDasharray="5 5" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Wind Profile Section */}
      <section className="bg-white/90 backdrop-blur p-6 rounded-xl border border-sand-200 shadow-sm">
        <div className="flex justify-between items-center mb-6 border-b border-sand-100 pb-2">
            <h3 className="text-xl font-bold text-sand-800">2. Boundary Layer Wind Profile</h3>
            <div className="flex items-center text-sm">
              <span className="mr-2 text-gray-600">Roughness Length ($z_0$):</span>
              <input 
                type="range" min="0.0001" max="0.1" step="0.001" 
                value={roughnessZ0} 
                onChange={(e) => setRoughnessZ0(parseFloat(e.target.value))}
                className="w-32 accent-sand-600"
              />
              <span className="ml-2 w-12 font-mono">{roughnessZ0}m</span>
            </div>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
           <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={windData} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="number" stroke="#94a3b8" label={{ value: 'Wind Speed (m/s)', position: 'insideBottom', offset: -5 }} />
                  <YAxis dataKey="height" type="number" stroke="#64748b" label={{ value: 'Height z (m)', angle: -90, position: 'insideLeft' }} />
                  <Tooltip contentStyle={{ backgroundColor: '#fff', borderRadius: '8px' }} />
                  <Legend />
                  <Area dataKey="SpeedSmooth" name="Smooth Surface (z0=10⁻⁴)" type="monotone" stroke="#94a3b8" fill="#e2e8f0" fillOpacity={0.5} />
                  <Area dataKey="SpeedCurrent" name="Current Terrain" type="monotone" stroke="#3b82f6" fill="#bfdbfe" fillOpacity={0.6} />
                </AreaChart>
              </ResponsiveContainer>
           </div>
           <div className="space-y-6">
              <FormulaCard 
                title="Logarithmic Wind Law"
                formula={<span>u(z) = (u<sub>*</sub> / &kappa;) &cdot; ln(z / z<sub>0</sub>)</span>}
                description="Wind speed increases logarithmically with height. Rougher terrain (higher z0) slows wind near the ground, affecting ventilation and dust lift-off."
                variables={[
                  { symbol: 'u(z)', meaning: 'Wind Speed', unit: 'm/s' },
                  { symbol: 'u*', meaning: 'Friction Velocity', unit: 'm/s' },
                  { symbol: 'κ', meaning: 'Von Karman Const', unit: '0.41' },
                  { symbol: 'z0', meaning: 'Roughness Length', unit: 'm' },
                ]}
              />
              <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
                <h4 className="flex items-center font-bold text-yellow-800 mb-2">
                  <Wind size={16} className="mr-2"/> Dust Lift-off Threshold
                </h4>
                <p className="text-sm text-yellow-800">
                  Critical friction velocity for dust: {'$u_{*t} \\propto \\sqrt{(\\rho_p - \\rho_a)gd}$'}. 
                  Wind speed must exceed this threshold to initiate sand transport (saltation).
                </p>
              </div>
           </div>
        </div>
      </section>
    </div>
  );
};

export default EnvironmentView;