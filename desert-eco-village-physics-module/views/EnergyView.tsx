import React from 'react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { FormulaCard } from '../components/FormulaCard';
import { Battery, Zap, Sun, Thermometer } from 'lucide-react';

const EnergyView: React.FC = () => {
  // 1. Comparison Data
  const comparisonData = [
    { name: 'Li-Ion Battery', density: 150, efficiency: 90, cost: 130, life: 10 },
    { name: 'Molten Salt (TES)', density: 80, efficiency: 70, cost: 35, life: 30 },
  ];

  // 2. PV Efficiency vs Temp Data
  const generatePVData = () => {
    const data = [];
    const T_ref = 25; // Reference Temp
    const beta = 0.004; // 0.4% per degree C
    const Efficiency_Ref = 20; // 20% base efficiency

    for (let T = 20; T <= 80; T+=5) {
      // P = P_ref * [1 - beta * (T - T_ref)]
      const degradation = 1 - beta * (T - T_ref);
      const efficiency = Efficiency_Ref * degradation;
      data.push({
        temp: T,
        efficiency: parseFloat(efficiency.toFixed(1)),
        loss: parseFloat(((1 - degradation) * 100).toFixed(1))
      });
    }
    return data;
  };

  const pvData = generatePVData();

  return (
    <div className="space-y-8 animate-fade-in">
       <header className="bg-white/50 backdrop-blur-sm p-4 rounded-xl border border-sand-200">
          <h2 className="text-2xl font-bold text-sand-900">Energy Storage & Generation</h2>
          <p className="text-sand-600">PV Temperature Coefficients & Electrochemical vs. Thermal Storage</p>
        </header>

        {/* PV Model Section */}
        <section className="bg-white/90 backdrop-blur p-6 rounded-xl border border-sand-200 shadow-sm">
           <h3 className="text-xl font-bold text-sand-800 mb-6 border-b border-sand-100 pb-2">1. Photovoltaic Power Model</h3>
           <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={pvData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="temp" label={{ value: 'Cell Temp (°C)', position: 'insideBottom', offset: -5 }} />
                    <YAxis label={{ value: 'Efficiency (%)', angle: -90, position: 'insideLeft' }} domain={[10, 25]} />
                    <Tooltip contentStyle={{ backgroundColor: '#fff', borderRadius: '8px' }} />
                    <Legend />
                    <Line type="monotone" dataKey="efficiency" stroke="#eab308" strokeWidth={3} name="PV Efficiency" />
                  </LineChart>
                </ResponsiveContainer>
              </div>
              <div className="space-y-4">
                 <FormulaCard 
                    title="PV Power Output"
                    formula={<span>P<sub>pv</sub> = &eta;AG[1 - &beta;(T<sub>c</sub> - T<sub>ref</sub>)]</span>}
                    description="Solar panels lose efficiency in the heat. For every degree above 25°C, output drops by coefficient β (approx 0.4%)."
                    variables={[
                      { symbol: 'G', meaning: 'Irradiance', unit: 'W/m²' },
                      { symbol: 'β', meaning: 'Temp Coeff', unit: '1/°C' },
                      { symbol: 'Tc', meaning: 'Cell Temp', unit: '°C' },
                    ]}
                  />
                  <div className="text-sm text-gray-600 bg-sand-50 p-3 rounded">
                    <strong>Implication:</strong> At 65°C (common in desert), a 20% efficient panel operates at only ~16.8% efficiency. Active cooling is recommended.
                  </div>
              </div>
           </div>
        </section>

        {/* Storage Comparison */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white/90 backdrop-blur p-6 rounded-xl border border-sand-200 shadow-sm">
            <h3 className="text-lg font-semibold mb-4 text-gray-800">2. Storage Physics Comparison</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={comparisonData} layout="vertical" margin={{ left: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                  <XAxis type="number" />
                  <YAxis dataKey="name" type="category" width={110} fontSize={12} />
                  <Tooltip cursor={{fill: 'transparent'}} contentStyle={{ borderRadius: '8px' }} />
                  <Legend />
                  <Bar dataKey="density" name="Energy Density (Wh/kg)" fill="#d99d5b" radius={[0, 4, 4, 0]} barSize={20} />
                  <Bar dataKey="life" name="Cycle Life (Years)" fill="#0d9488" radius={[0, 4, 4, 0]} barSize={20} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="space-y-6">
             <FormulaCard 
                title="Battery Thermal Model (Bernardi)"
                formula={<span>q = I<sup>2</sup>R<sub>int</sub> + IT(dE/dT)</span>}
                description="Heat generation inside a battery is the sum of Joule heating (irreversible) and Entropy change (reversible)."
                variables={[
                  { symbol: 'q', meaning: 'Heat Gen', unit: 'W' },
                  { symbol: 'I', meaning: 'Current', unit: 'A' },
                  { symbol: 'dE/dT', meaning: 'Entropy Coeff', unit: 'V/K' },
                ]}
              />
              <FormulaCard 
                title="PCM Phase Change (Stefan)"
                formula={<span>&rho;L(dX/dt) = k(&Delta;T/&Delta;x)</span>}
                description="Describes the moving boundary position (X) during melting/freezing of Phase Change Materials."
                variables={[
                  { symbol: 'L', meaning: 'Latent Heat', unit: 'J/kg' },
                  { symbol: 'X', meaning: 'Interface Pos', unit: 'm' },
                  { symbol: 'k', meaning: 'Thermal Cond', unit: 'W/mK' },
                ]}
              />
          </div>
        </section>
    </div>
  );
};

export default EnergyView;