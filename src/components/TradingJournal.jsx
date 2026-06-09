import { useState, useEffect } from 'react';

export default function TradingJournal() {
  const [trades, setTrades] = useState([]);
  const [form, setForm] = useState({ asset: '', type: 'Long', result: '', emotion: '😐' });

  useEffect(() => {
    const saved = localStorage.getItem('godtrading_journal');
    if (saved) setTrades(JSON.parse(saved));
  }, []);

  const saveTrade = () => {
    if (!form.asset || !form.result) return;
    const newTrade = { ...form, id: Date.now(), date: new Date().toLocaleDateString() };
    const updated = [newTrade, ...trades];
    setTrades(updated);
    localStorage.setItem('godtrading_journal', JSON.stringify(updated));
    setForm({ asset: '', type: 'Long', result: '', emotion: '😐' });
  };

  const deleteTrade = (id) => {
    const updated = trades.filter(t => t.id !== id);
    setTrades(updated);
    localStorage.setItem('godtrading_journal', JSON.stringify(updated));
  };

  const wins = trades.filter(t => parseFloat(t.result) > 0).length;
  const winRate = trades.length > 0 ? ((wins / trades.length) * 100).toFixed(1) : 0;
  const totalProfit = trades.reduce((acc, t) => acc + parseFloat(t.result || 0), 0);

  return (
    <div className="p-6 space-y-6">
      <h2 className="text-2xl font-bold text-accent flex items-center gap-2">
        📓 Diario de Trading
      </h2>

      <div className="grid grid-cols-3 gap-3 mb-4">
        <div className="bg-card p-3 rounded-xl border border-slate-700 text-center">
          <p className="text-xs text-slate-400">Win Rate</p>
          <p className="text-2xl font-bold text-accent">{winRate}%</p>
        </div>
        <div className="bg-card p-3 rounded-xl border border-slate-700 text-center">
          <p className="text-xs text-slate-400">Operaciones</p>
          <p className="text-2xl font-bold text-white">{trades.length}</p>
        </div>
        <div className="bg-card p-3 rounded-xl border border-slate-700 text-center">
          <p className="text-xs text-slate-400">P/L Total</p>
          <p className={`text-2xl font-bold ${totalProfit >= 0 ? 'text-accent' : 'text-red-400'}`}>
            ${totalProfit.toFixed(2)}
          </p>
        </div>
      </div>

      <div className="bg-card p-4 rounded-xl border border-slate-700 space-y-3">
        <input 
          placeholder="Activo (ej: BTC, EURUSD)" 
          value={form.asset} 
          onChange={e => setForm({...form, asset: e.target.value})}
          className="w-full bg-dark border border-slate-700 rounded-lg p-2 text-white" 
        />
        <div className="flex gap-2">
          <select 
            value={form.type} 
            onChange={e => setForm({...form, type: e.target.value})}
            className="flex-1 bg-dark border border-slate-700 rounded-lg p-2 text-white"
          >
            <option value="Call/Long">Call/Long 🟢</option>
            <option value="Put/Short">Put/Short 🔴</option>
          </select>
          <input 
            type="number" 
            placeholder="Resultado ($)" 
            value={form.result} 
            onChange={e => setForm({...form, result: e.target.value})}
            className="flex-1 bg-dark border border-slate-700 rounded-lg p-2 text-white" 
          />
        </div>
        <div className="flex justify-around py-2">
          {['😎', '😐', '😡'].map(emo => (
            <button 
              key={emo} 
              onClick={() => setForm({...form, emotion: emo})}
              className={`text-2xl p-2 rounded-lg transition ${
                form.emotion === emo ? 'bg-accent/20 scale-125' : 'opacity-50'
              }`}
            >
              {emo}
            </button>
          ))}
        </div>
        <button 
          onClick={saveTrade} 
          className="w-full bg-accent text-dark font-bold py-2 rounded-lg"
        >
          ➕ Guardar Operación
        </button>
      </div>

      <div className="space-y-2">
        {trades.map(trade => (
          <div key={trade.id} className="bg-card p-3 rounded-lg border border-slate-700 flex justify-between items-center">
            <div>
              <p className="font-bold text-white">
                {trade.asset} 
                <span className={`text-xs px-2 py-0.5 rounded ml-2 ${
                  trade.type.includes('Call') || trade.type.includes('Long') 
                    ? 'bg-accent/20 text-accent' 
                    : 'bg-red-900/30 text-red-400'
                }`}>
                  {trade.type}
                </span>
              </p>
              <p className="text-xs text-slate-400">{trade.date} | Emoción: {trade.emotion}</p>
            </div>
            <div className="flex items-center gap-3">
              <span className={`font-bold ${parseFloat(trade.result) >= 0 ? 'text-accent' : 'text-red-400'}`}>
                {parseFloat(trade.result) >= 0 ? '+' : ''}{trade.result}$
              </span>
              <button 
                onClick={() => deleteTrade(trade.id)} 
                className="text-slate-500 hover:text-red-400"
              >
                🗑️
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}