import React from 'react';

interface FormulaCardProps {
  title: string;
  formula: React.ReactNode;
  description: string;
  variables: { symbol: string; meaning: string; unit?: string }[];
}

export const FormulaCard: React.FC<FormulaCardProps> = ({ title, formula, description, variables }) => {
  return (
    <div className="bg-white border border-sand-300 rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
      <h3 className="text-lg font-semibold text-sand-800 mb-3">{title}</h3>
      <div className="bg-slate-50 p-4 rounded border border-slate-200 font-mono text-center text-lg mb-4 text-slate-800 overflow-x-auto">
        {formula}
      </div>
      <p className="text-sm text-slate-600 mb-4 italic">{description}</p>
      <div className="text-xs text-slate-500 bg-sand-50 p-3 rounded">
        <strong className="block mb-2 text-sand-700 uppercase tracking-wider">Variables</strong>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {variables.map((v, idx) => (
            <div key={idx} className="flex items-baseline">
              <span className="font-mono font-bold w-12 text-slate-700">{v.symbol}</span>
              <span className="flex-1">{v.meaning} {v.unit && <span className="text-slate-400">[{v.unit}]</span>}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};