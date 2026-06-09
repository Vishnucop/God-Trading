import { useEffect, useRef, useState } from 'react';

export default function MarketChart() {
  const chartContainerRef = useRef(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [priceData, setPriceData] = useState(null);
  const [selectedCoin, setSelectedCoin] = useState('BTCUSDT');
  const [coinInfo, setCoinInfo] = useState({ price: 0, change: 0 });

  const coins = [
    { symbol: 'BTCUSDT', name: 'Bitcoin', icon: '₿' },
    { symbol: 'ETHUSDT', name: 'Ethereum', icon: 'Ξ' },
    { symbol: 'BNBUSDT', name: 'BNB', icon: 'B' },
    { symbol: 'SOLUSDT', name: 'Solana', icon: 'S' },
    { symbol: 'XRPUSDT', name: 'XRP', icon: 'X' },
    { symbol: 'ADAUSDT', name: 'Cardano', icon: 'A' },
    { symbol: 'DOGEUSDT', name: 'Dogecoin', icon: 'D' },
    { symbol: 'DOTUSDT', name: 'Polkadot', icon: '●' },
  ];

  useEffect(() => {
    fetchData();
  }, [selectedCoin]);

  const fetchData = async () => {
    setLoading(true);
    setError(false);
    
    try {
      const klinesResponse = await fetch(
        `https://api.binance.com/api/v3/klines?symbol=${selectedCoin}&interval=1h&limit=100`
      );
      const klinesData = await klinesResponse.json();
      
      const tickerResponse = await fetch(
        `https://api.binance.com/api/v3/ticker/24hr?symbol=${selectedCoin}`
      );
      const tickerData = await tickerResponse.json();

      const formattedData = klinesData.map(d => ({
        time: new Date(d[0]).getTime(),
        open: parseFloat(d[1]), 
        high: parseFloat(d[2]), 
        low: parseFloat(d[3]), 
        close: parseFloat(d[4]),
      }));
      
      setPriceData(formattedData);
      setCoinInfo({
        price: parseFloat(tickerData.lastPrice),
        change: parseFloat(tickerData.priceChangePercent)
      });
      
      setLoading(false);
      
      if (chartContainerRef.current && formattedData.length > 0) {
        setTimeout(() => createSimpleChart(formattedData), 100);
      }
    } catch (err) {
      console.error('Error cargando datos:', err);
      setError(true);
      setLoading(false);
    }
  };

  const createSimpleChart = (data) => {
    const canvas = document.createElement('canvas');
    canvas.width = chartContainerRef.current.clientWidth || 400;
    canvas.height = 400;
    canvas.className = 'w-full h-full';
    
    const ctx = canvas.getContext('2d');
    const container = chartContainerRef.current;
    container.innerHTML = '';
    container.appendChild(canvas);

    const prices = data.map(d => d.close);
    const maxPrice = Math.max(...prices);
    const minPrice = Math.min(...prices);
    const priceRange = maxPrice - minPrice;

    ctx.fillStyle = '#1e293b';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 1;
    for (let i = 0; i < 5; i++) {
      const y = (canvas.height / 5) * i;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(canvas.width, y);
      ctx.stroke();
    }

    const isPositive = data[data.length - 1].close >= data[0].close;
    ctx.strokeStyle = isPositive ? '#10b981' : '#ef4444';
    ctx.lineWidth = 2;
    ctx.beginPath();

    data.forEach((candle, i) => {
      const x = (i / (data.length - 1)) * canvas.width;
      const y = canvas.height - ((candle.close - minPrice) / priceRange) * (canvas.height - 40) - 20;
      
      if (i === 0) {
        ctx.moveTo(x, y);
      } else {
        ctx.lineTo(x, y);
      }
    });
    ctx.stroke();

    ctx.lineTo(canvas.width, canvas.height);
    ctx.lineTo(0, canvas.height);
    ctx.closePath();
    ctx.fillStyle = isPositive ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)';
    ctx.fill();

    const currentPrice = data[data.length - 1].close;
    const prevPrice = data[data.length - 2].close;
    const change = ((currentPrice - prevPrice) / prevPrice * 100).toFixed(2);
    
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 14px Arial';
    ctx.fillText(`${selectedCoin.replace('USDT', '')}`, 10, 25);
    ctx.fillStyle = '#10b981';
    ctx.fillText(`$${currentPrice.toLocaleString()}`, 10, 45);
    ctx.fillStyle = change >= 0 ? '#10b981' : '#ef4444';
    ctx.fillText(`${change >= 0 ? '+' : ''}${change}%`, 10, 65);
  };

  const handleCoinChange = (symbol) => {
    setSelectedCoin(symbol);
  };

  const currentCoin = coins.find(c => c.symbol === selectedCoin);

  return (
    <div className="p-4 space-y-4">
      <div className="flex flex-col gap-3">
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-bold text-emerald-400 flex items-center gap-2">
            📊 Gráfico en Vivo
          </h2>
          <div className="flex items-center gap-2">
            <span className="text-xs bg-emerald-900 text-emerald-300 px-2 py-1 rounded-full animate-pulse">
              ● En vivo
            </span>
            <button
              onClick={() => window.open(`https://www.tradingview.com/chart/?symbol=BINANCE:${selectedCoin}`, '_blank')}
              className="bg-blue-600 hover:bg-blue-700 text-white text-xs px-3 py-1.5 rounded-lg font-bold flex items-center gap-1 transition shadow-lg"
            >
              📈 TradingView
            </button>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-2">
          {coins.map((coin) => (
            <button
              key={coin.symbol}
              onClick={() => handleCoinChange(coin.symbol)}
              className={`p-3 rounded-lg border transition-all ${
                selectedCoin === coin.symbol
                  ? 'bg-accent text-dark border-accent font-bold'
                  : 'bg-card text-slate-300 border-slate-700 hover:border-accent/50'
              }`}
            >
              <div className="text-lg mb-1">{coin.icon}</div>
              <div className="text-xs">{coin.name}</div>
            </button>
          ))}
        </div>

        <div className="bg-card p-4 rounded-xl border border-slate-700">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-2xl font-bold text-white">
                {currentCoin?.icon} {currentCoin?.name} ({selectedCoin.replace('USDT', '')})
              </p>
              <p className="text-slate-400 text-sm">Gráfico 1H - Últimas 100 velas</p>
            </div>
            <div className="text-right">
              <p className="text-3xl font-bold text-white">
                ${coinInfo.price.toLocaleString()}
              </p>
              <p className={`text-lg font-bold ${coinInfo.change >= 0 ? 'text-accent' : 'text-red-400'}`}>
                {coinInfo.change >= 0 ? '📈' : '📉'} {coinInfo.change >= 0 ? '+' : ''}{coinInfo.change}%
              </p>
            </div>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="h-[400px] flex items-center justify-center bg-slate-800 rounded-xl">
          <p className="text-slate-400">Actualizando gráfico...</p>
        </div>
      ) : (
        <div 
          ref={chartContainerRef} 
          className="w-full h-[400px] rounded-xl overflow-hidden border border-slate-700 shadow-2xl"
        />
      )}

      <div className="bg-slate-800/50 p-3 rounded-lg border border-slate-700">
        <p className="text-xs text-slate-400 text-center">
          💡 Datos en tiempo real de Binance • Intervalo: 1 hora • Haz clic en una moneda para cambiar
        </p>
      </div>
    </div>
  );
}