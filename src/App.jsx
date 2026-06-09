import { useState } from 'react';
import TradingBot from './components/TradingBot';
import RiskCalculator from './components/RiskCalculator';
import TradingJournal from './components/TradingJournal';
import MarketChart from './components/MarketChart';
import NewsFeed from './components/NewsFeed';

export default function App() {
  const [activeTab, setActiveTab] = useState('bot');

  const tabs = [
    { id: 'bot', label: 'Bot', icon: '🤖' },
    { id: 'calc', label: 'Riesgo', icon: '🧮' },
    { id: 'journal', label: 'Diario', icon: '📓' },
    { id: 'chart', label: 'Mercado', icon: '📊' },
    { id: 'news', label: 'Noticias', icon: '📰' },
  ];

  const renderContent = () => {
    switch(activeTab) {
      case 'bot': return <TradingBot />;
      case 'calc': return <RiskCalculator />;
      case 'journal': return <TradingJournal />;
      case 'chart': return <MarketChart />;
      case 'news': return <NewsFeed />;
      default: return <TradingBot />;
    }
  };

  return (
    // Fondo con imagen
    <div className="min-h-screen w-full flex items-center justify-center p-4" style={{
      backgroundImage: 'url(/background.jpg)',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat',
      backgroundAttachment: 'fixed'
    }}>
      {/* Contenedor principal con transparencia */}
      <div className="flex flex-col h-screen w-full max-w-md bg-black/85 backdrop-blur-md border border-slate-700/50 shadow-2xl rounded-2xl overflow-hidden">
        
        {/* Header */}
        <header className="p-4 border-b border-slate-700/50 flex items-center gap-3 bg-black/40">
          <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-lg flex items-center justify-center text-dark font-bold text-xl shadow-lg">
            GT
          </div>
          <div>
            <h1 className="text-xl font-bold text-yellow-400 tracking-wider">GOD TRADING</h1>
            <p className="text-xs text-slate-400">Binance + Quotex</p>
          </div>
        </header>

        {/* Contenido principal */}
        <main className="flex-1 overflow-y-auto pb-20">
          {renderContent()}
        </main>

        {/* Barra de navegación inferior */}
        <nav className="fixed bottom-0 w-full max-w-md bg-black/90 backdrop-blur-md border-t border-slate-700/50 flex justify-around py-3 pb-5 z-50">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex flex-col items-center gap-1 transition-all duration-200 ${
                  isActive ? 'text-yellow-400 scale-110' : 'text-slate-500 hover:text-slate-300'
                }`}
              >
                <span className="text-2xl">{tab.icon}</span>
                <span className="text-[10px] font-medium">{tab.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </div>
  );
}