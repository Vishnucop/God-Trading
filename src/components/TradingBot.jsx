import { useState, useEffect } from 'react';

export default function TradingBot() {
  const [btcPrice, setBtcPrice] = useState(null);
  const [ethPrice, setEthPrice] = useState(null);
  const [advice, setAdvice] = useState('');
  const [loading, setLoading] = useState(true);
  const [chatOpen, setChatOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'bot', text: '¡Hola! Soy tu asistente de trading. ¿En qué puedo ayudarte hoy?' }
  ]);
  const [inputMessage, setInputMessage] = useState('');

  useEffect(() => {
    fetch('https://api.binance.com/api/v3/ticker/24hr')
      .then(res => res.json())
      .then(data => {
        const btc = data.find(d => d.symbol === 'BTCUSDT');
        const eth = data.find(d => d.symbol === 'ETHUSDT');
        
        if (btc) {
          setBtcPrice({
            price: parseFloat(btc.lastPrice),
            change: parseFloat(btc.priceChangePercent)
          });
        }
        if (eth) {
          setEthPrice({
            price: parseFloat(eth.lastPrice),
            change: parseFloat(eth.priceChangePercent)
          });
        }
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (btcPrice && ethPrice) {
      generateAdvice();
    }
  }, [btcPrice, ethPrice]);

  const generateAdvice = () => {
    const btcTrend = btcPrice.change > 2 ? 'alcista' : btcPrice.change < -2 ? 'bajista' : 'lateral';
    const ethTrend = ethPrice.change > 2 ? 'alcista' : ethPrice.change < -2 ? 'bajista' : 'lateral';
    
    let adviceText = '';
    
    if (btcPrice.change > 3 && ethPrice.change > 3) {
      adviceText = '🟢 MERCADO ALCISTA FUERTE\n\n' +
        '• Bitcoin y Ethereum suben con fuerza\n' +
        '• Considera operaciones LONG/CALL\n' +
        '• Activos recomendados: BTC, ETH, BNB\n' +
        '• Evita operar en contra de la tendencia\n' +
        '• Tiempo sugerido: 15min - 1h';
    } else if (btcPrice.change < -3 && ethPrice.change < -3) {
      adviceText = '🔴 MERCADO BAJISTA FUERTE\n\n' +
        '• Caída generalizada en el mercado\n' +
        '• Considera operaciones SHORT/PUT\n' +
        '• Activos recomendados: BTC, ETH\n' +
        '• Busca rebotes para entrar en corto\n' +
        '• Tiempo sugerido: 15min - 1h';
    } else if (Math.abs(btcPrice.change) < 2 && Math.abs(ethPrice.change) < 2) {
      adviceText = '🟡 MERCADO LATERAL\n\n' +
        '• Poco volumen, mercado consolidando\n' +
        '• Espera ruptura de rango\n' +
        '• Opera en soportes/resistencias\n' +
        '• Mejor esperar confirmación\n' +
        '• Tiempo sugerido: Scalping 5min';
    } else {
      adviceText = '⚡ MERCADO MIXTO\n\n' +
        `• BTC: ${btcTrend} (${btcPrice.change >= 0 ? '+' : ''}${btcPrice.change}%)\n` +
        `• ETH: ${ethTrend} (${ethPrice.change >= 0 ? '+' : ''}${ethPrice.change}%)\n` +
        '• Diversifica tus operaciones\n' +
        '• Usa stop loss estricto\n' +
        '• Tiempo sugerido: 15min';
    }
    
    setAdvice(adviceText);
  };

  const handleSendMessage = () => {
    if (!inputMessage.trim()) return;

    const userMessage = inputMessage.trim().toLowerCase();
    const newMessages = [...messages, { role: 'user', text: inputMessage }];
    
    let botResponse = '';

    // Respuestas del bot basadas en palabras clave
    if (userMessage.includes('bitcoin') || userMessage.includes('btc')) {
      botResponse = `📊 Bitcoin (BTC):\n` +
        `Precio actual: $${btcPrice?.price.toLocaleString()}\n` +
        `Variación 24h: ${btcPrice?.change >= 0 ? '+' : ''}${btcPrice?.change}%\n` +
        `Tendencia: ${btcPrice.change > 2 ? '🟢 Alcista' : btcPrice.change < -2 ? '🔴 Bajista' : '🟡 Lateral'}\n\n` +
        `Recomendación: ${btcPrice.change > 3 ? 'Considera LONG/CALL' : btcPrice.change < -3 ? 'Considera SHORT/PUT' : 'Espera confirmación'}`;
    } else if (userMessage.includes('ethereum') || userMessage.includes('eth')) {
      botResponse = `📊 Ethereum (ETH):\n` +
        `Precio actual: $${ethPrice?.price.toLocaleString()}\n` +
        `Variación 24h: ${ethPrice?.change >= 0 ? '+' : ''}${ethPrice?.change}%\n` +
        `Tendencia: ${ethPrice.change > 2 ? '🟢 Alcista' : ethPrice.change < -2 ? '🔴 Bajista' : '🟡 Lateral'}`;
    } else if (userMessage.includes('comprar') || userMessage.includes('long') || userMessage.includes('call')) {
      botResponse = `🟢 Recomendación de COMPRA:\n\n` +
        `• BTC: ${btcPrice.change > 0 ? '✅ Buen momento' : '⚠️ Espera mejor precio'}\n` +
        `• ETH: ${ethPrice.change > 0 ? '✅ Buen momento' : '⚠️ Espera mejor precio'}\n\n` +
        `💡 Consejo: Siempre usa stop loss y no arriesgues más del 2% por operación`;
    } else if (userMessage.includes('vender') || userMessage.includes('short') || userMessage.includes('put')) {
      botResponse = `🔴 Recomendación de VENTA:\n\n` +
        `• BTC: ${btcPrice.change < 0 ? '✅ Buen momento' : '⚠️ Espera confirmación'}\n` +
        `• ETH: ${ethPrice.change < 0 ? '✅ Buen momento' : '⚠️ Espera confirmación'}\n\n` +
        `💡 Consejo: En tendencias bajistas, opera con tiempos cortos (5-15min)`;
    } else if (userMessage.includes('binance')) {
      botResponse = `📊 Binance - Recomendaciones:\n\n` +
        `✅ Ventajas:\n` +
        `• Mayor liquidez del mercado\n` +
        `• Bajas comisiones (0.1%)\n` +
        `• Múltiples pares disponibles\n` +
        `• Futures con apalancamiento\n\n` +
        `💡 Ideal para: Trading serio y volumen alto`;
    } else if (userMessage.includes('quotex')) {
      botResponse = `📊 Quotex - Recomendaciones:\n\n` +
        `✅ Ventajas:\n` +
        `• Interfaz simple\n` +
        `• Operaciones rápidas (30seg - 5min)\n` +
        `• Depósitos bajos\n\n` +
        `⚠️ Consideraciones:\n` +
        `• Menor regulación\n` +
        `• Alto riesgo en opciones binarias\n\n` +
        `💡 Ideal para: Scalping rápido`;
    } else if (userMessage.includes('riesgo') || userMessage.includes('gestión')) {
      botResponse = `🛡️ Gestión de Riesgo:\n\n` +
        `1️⃣ Nunca arriesgues más del 1-2% por operación\n` +
        `2️⃣ Usa siempre Stop Loss\n` +
        `3️⃣ No operes sin análisis\n` +
        `4️⃣ Evita el overtrading (máx 3-5 ops/día)\n` +
        `5️⃣ No operes bajo emociones fuertes\n\n` +
        `💰 Ejemplo: Si tienes $1000, arriesga máx $10-20 por operación`;
    } else if (userMessage.includes('hola') || userMessage.includes('buenas')) {
      botResponse = '¡Hola! 👋 ¿En qué puedo ayudarte?\n\nPuedes preguntarme sobre:\n• Bitcoin o Ethereum\n• Comprar o vender\n• Binance o Quotex\n• Gestión de riesgo\n• Análisis del mercado';
    } else if (userMessage.includes('gracias')) {
      botResponse = '¡De nada! 🚀 ¡Mucho éxito en tus operaciones!';
    } else {
      botResponse = `🤔 Entiendo tu consulta.\n\n` +
        `Te recomiendo:\n` +
        `• Revisa el análisis del mercado arriba\n` +
        `• Verifica el gráfico antes de operar\n` +
        `• Usa la calculadora de riesgo\n\n` +
        `💡 Pregúntame sobre: BTC, ETH, comprar, vender, Binance, Quotex, o gestión de riesgo`;
    }

    newMessages.push({ role: 'bot', text: botResponse });
    setMessages(newMessages);
    setInputMessage('');
  };

  if (loading) {
    return (
      <div className="p-6">
        <h2 className="text-2xl font-bold text-accent flex items-center gap-2 mb-6">
          🤖 Bot de Trading
        </h2>
        <p className="text-slate-400 text-center">Analizando mercado...</p>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-accent flex items-center gap-2">
          🤖 Bot de Consejos
        </h2>
        <button 
          onClick={() => setChatOpen(!chatOpen)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-bold transition"
        >
          💬 {chatOpen ? 'Cerrar Chat' : 'Abrir Chat'}
        </button>
      </div>

      {/* Chat */}
      {chatOpen && (
        <div className="bg-card border border-slate-700 rounded-xl overflow-hidden">
          <div className="bg-blue-900/30 p-3 border-b border-slate-700">
            <h3 className="font-bold text-blue-400">💬 Chat con el Bot</h3>
          </div>
          <div className="h-64 overflow-y-auto p-4 space-y-3">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] p-3 rounded-lg ${
                  msg.role === 'user' 
                    ? 'bg-blue-600 text-white' 
                    : 'bg-slate-700 text-slate-200'
                }`}>
                  <pre className="whitespace-pre-wrap text-sm font-sans">{msg.text}</pre>
                </div>
              </div>
            ))}
          </div>
          <div className="p-3 border-t border-slate-700 flex gap-2">
            <input 
              type="text" 
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder="Ej: ¿Qué opinas de Bitcoin?"
              className="flex-1 bg-dark border border-slate-700 rounded-lg px-3 py-2 text-white text-sm"
            />
            <button 
              onClick={handleSendMessage}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition"
            >
              Enviar
            </button>
          </div>
        </div>
      )}

      {/* Precios en vivo */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-card p-4 rounded-xl border border-slate-700">
          <p className="text-xs text-slate-400 mb-1">Bitcoin (BTC)</p>
          <p className="text-xl font-bold text-white">${btcPrice?.price.toLocaleString()}</p>
          <p className={`text-sm ${btcPrice?.change >= 0 ? 'text-accent' : 'text-red-400'}`}>
            {btcPrice?.change >= 0 ? '📈' : '📉'} {btcPrice?.change >= 0 ? '+' : ''}{btcPrice?.change}%
          </p>
        </div>
        <div className="bg-card p-4 rounded-xl border border-slate-700">
          <p className="text-xs text-slate-400 mb-1">Ethereum (ETH)</p>
          <p className="text-xl font-bold text-white">${ethPrice?.price.toLocaleString()}</p>
          <p className={`text-sm ${ethPrice?.change >= 0 ? 'text-accent' : 'text-red-400'}`}>
            {ethPrice?.change >= 0 ? '📈' : '📉'} {ethPrice?.change >= 0 ? '+' : ''}{ethPrice?.change}%
          </p>
        </div>
      </div>

      {/* Consejo del bot */}
      <div className="bg-gradient-to-br from-accent/20 to-blue-600/20 border border-accent/30 p-6 rounded-xl">
        <h3 className="text-lg font-bold text-accent mb-3 flex items-center gap-2">
          💡 Análisis del Mercado
        </h3>
        <pre className="text-slate-200 whitespace-pre-wrap font-sans text-sm leading-relaxed">
          {advice}
        </pre>
      </div>

      {/* Plataformas */}
      <div className="bg-card p-4 rounded-xl border border-slate-700">
        <h3 className="font-bold text-white mb-3">📊 Plataformas Recomendadas</h3>
        <div className="space-y-2 text-sm">
          <div className="flex items-center gap-2 text-slate-300">
            <span className="text-accent">✓</span>
            <span><strong>Binance:</strong> Futures, Spot, Mayor liquidez</span>
          </div>
          <div className="flex items-center gap-2 text-slate-300">
            <span className="text-accent">✓</span>
            <span><strong>Quotex:</strong> Opciones binarias, Rápido</span>
          </div>
        </div>
      </div>

      <div className="bg-yellow-900/20 border border-yellow-600/30 p-4 rounded-xl">
        <p className="text-yellow-400 text-sm text-center">
          ⚠️ Esto es solo análisis técnico. Opera con responsabilidad.
        </p>
      </div>
    </div>
  );
}