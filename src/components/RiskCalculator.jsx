import { useState } from 'react';

export default function RiskCalculator() {
  const [balance, setBalance] = useState(10000);
  const [riskPercent, setRiskPercent] = useState(1);
  const [entry, setEntry] = useState(50000);
  const [stopLoss, setStopLoss] = useState(49000);

  const riskAmount = balance * (riskPercent / 100);
  const priceDifference = Math.abs(entry - stopLoss);
  const positionSize = priceDifference > 0 ? riskAmount / priceDifference : 0;
  const isLong = entry > stopLoss;

  return (
    <div className="p-6 space-y-6">
      <h2 className="text-2xl font-bold text-accent flex items-center gap-2">
        🧮 Calculadora de Riesgo
      </h2>

      <div className="space-y-4">
        <div>
          <label className="text-xs text-slate-400 uppercase font-bold">Capital Total ($)</label>
          <input 
            type="number" 
            value={balance} 
            onChange={(e) => setBalance(Number(e.target.value))}
            className="w-full bg-card border border-slate-700 rounded-lg p-3 text-white mt-1 focus:ring-2 focus:ring-accent outline-none" 
          />
        </div>

        <div>
          <label className="text-xs text-slate-400 uppercase font-bold">Riesgo (%)</label>
          <div className="flex gap-2 mt-1">
            {[0.5, 1, 2, 3].map((pct) => (
              <button 
                key={pct} 
                onClick={() => setRiskPercent(pct)}
                className={`flex-1 py-2 rounded-lg text-sm font-bold transition ${
                  riskPercent === pct ? 'bg-accent text-dark' : 'bg-card text-slate-400 border border-slate-700'
                }`}
              >
                {pct}%
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-xs text-slate-400 uppercase font-bold">Entrada</label>
            <input 
              type="number" 
              value={entry} 
              onChange={(e) => setEntry(Number(e.target.value))}
              className="w-full bg-card border border-slate-700 rounded-lg p-3 text-white mt-1 focus:ring-2 focus:ring-blue-500 outline-none" 
            />
          </div>
          <div>
            <label className="text-xs text-slate-400 uppercase font-bold">Stop Loss</label>
            <input 
              type="number" 
              value={stopLoss} 
              onChange={(e) => setStopLoss(Number(e.target.value))}
              className="w-full bg-card border border-red-900/50 rounded-lg p-3 text-red-400 mt-1 focus:ring-2 focus:ring-red-500 outline-none" 
            />
          </div>
        </div>

        <div className="mt-6 bg-card border border-slate-700 rounded-xl p-5 space-y-3 shadow-lg">
          <div className="flex justify-between items-center">
            <span className="text-slate-400">Dinero en Riesgo:</span>
            <span className="text-red-400 font-bold text-xl">-${riskAmount.toFixed(2)}</span>
          </div>
          <div className="flex justify-between items-center border-t border-slate-700 pt-3">
            <span className="text-slate-400">Tamaño de Posición:</span>
            <span className="text-accent font-bold text-2xl">{positionSize.toFixed(4)}</span>
          </div>
          <div className="flex items-center justify-center gap-2 mt-2 text-sm text-slate-500 bg-dark p-2 rounded">
            {isLong ? '📈' : '📉'}
            Operación {isLong ? 'LONG (Compra)' : 'SHORT (Venta)'}
          </div>
        </div>
      </div>
    </div>
  );
}