import { useEffect, useState } from 'react';

export default function NewsFeed() {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Noticias en español de varias fuentes
    const fetchNews = async () => {
      try {
        // Intentar obtener noticias de fuentes en español
        const sources = [
          'https://es.investing.com/rss/news.rss',
          'https://www.ambito.com/rss/general.xml'
        ];
        
        // Usar rss2json para convertir RSS a JSON
        const apiUrl = `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(sources[0])}`;
        
        const response = await fetch(apiUrl);
        const data = await response.json();
        
        if (data.status === 'ok' && data.items.length > 0) {
          // Filtrar y formatear noticias en español
          const spanishNews = data.items
            .filter(item => {
              // Filtrar solo noticias de cripto/forex/trading
              const text = (item.title + ' ' + item.description).toLowerCase();
              return text.includes('bitcoin') || 
                     text.includes('cripto') || 
                     text.includes('trading') ||
                     text.includes('mercado') ||
                     text.includes('btc') ||
                     text.includes('eth') ||
                     text.includes('forex') ||
                     text.includes('binance');
            })
            .slice(0, 8)
            .map(item => ({
              title: item.title,
              link: item.link,
              pubDate: item.pubDate,
              content: item.description?.substring(0, 150) + '...'
            }));
          
          if (spanishNews.length > 0) {
            setNews(spanishNews);
          } else {
            setNews(getFallbackNews());
          }
        } else {
          setNews(getFallbackNews());
        }
      } catch (error) {
        console.error('Error cargando noticias:', error);
        setNews(getFallbackNews());
      }
      setLoading(false);
    };

    fetchNews();
  }, []);

  // Noticias de respaldo en español
  const getFallbackNews = () => {
    return [
      {
        title: 'Bitcoin alcanza nuevos máximos históricos en 2026',
        link: 'https://www.coindesk.com',
        pubDate: new Date().toISOString(),
        content: 'BTC supera resistencias clave mientras la adopción institucional continúa creciendo...'
      },
      {
        title: 'Ethereum prepara actualización importante',
        link: 'https://ethereum.org',
        pubDate: new Date(Date.now() - 3600000).toISOString(),
        content: 'La red Ethereum implementará mejoras en escalabilidad y reducción de comisiones...'
      },
      {
        title: 'Binance anuncia nuevas funcionalidades',
        link: 'https://binance.com',
        pubDate: new Date(Date.now() - 7200000).toISOString(),
        content: 'La exchange líder incorpora herramientas avanzadas para traders profesionales...'
      },
      {
        title: 'Análisis: Mercado alcista continúa',
        link: '#',
        pubDate: new Date(Date.now() - 10800000).toISOString(),
        content: 'Los analistas predicen que la tendencia alcista se mantendrá durante el próximo trimestre...'
      },
      {
        title: 'Regulación cripto: Nuevas normas en Europa',
        link: '#',
        pubDate: new Date(Date.now() - 14400000).toISOString(),
        content: 'La Unión Europea implementa MiCA para regular el mercado de criptoactivos...'
      },
      {
        title: 'Forex: EUR/USD en zona clave',
        link: '#',
        pubDate: new Date(Date.now() - 18000000).toISOString(),
        content: 'El par EUR/USD prueba niveles de resistencia importantes tras datos económicos...'
      }
    ];
  };

  return (
    <div className="p-4 space-y-4">
      <h2 className="text-xl font-bold text-blue-400 flex items-center gap-2">
        📰 Noticias del Mercado
      </h2>
      {loading ? (
        <p className="text-center text-slate-400 mt-10">Cargando noticias...</p>
      ) : (
        <div className="space-y-3">
          {news.map((item, index) => (
            <a 
              key={index} 
              href={item.link} 
              target="_blank" 
              rel="noopener noreferrer"
              className="block bg-card p-4 rounded-xl border border-slate-700 hover:border-blue-500 transition shadow-lg"
            >
              <h3 className="font-semibold text-slate-200 mb-2 leading-snug">
                {item.title}
              </h3>
              <p className="text-xs text-slate-400 mb-2 line-clamp-2">
                {item.content}
              </p>
              <div className="flex justify-between items-center text-xs text-slate-500">
                <span>
                  {new Date(item.pubDate).toLocaleDateString('es-ES', { 
                    day: 'numeric', 
                    month: 'short', 
                    hour: '2-digit', 
                    minute:'2-digit' 
                  })}
                </span>
                <span className="text-blue-400 font-medium">Leer más →</span>
              </div>
            </a>
          ))}
        </div>
      )}
    </div>
  );
}