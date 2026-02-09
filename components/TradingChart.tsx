
import React, { useEffect, useRef, useState } from 'react';
import { createChart, IChartApi, ISeriesApi, ColorType, CandlestickSeries } from 'lightweight-charts';
import { priceService } from '../priceService';

interface TradingChartProps {
  isTrading: boolean;
  direction: 'UP' | 'DOWN' | null;
  entryValue: number | null;
  onFinish: (isWin: boolean) => void;
}

const TradingChart: React.FC<TradingChartProps> = ({ isTrading, direction, entryValue, onFinish }) => {
  const chartContainerRef = useRef<HTMLDivElement>(null);
  const chartRef = useRef<IChartApi | null>(null);
  const seriesRef = useRef<ISeriesApi<'Candlestick'> | null>(null);
  const priceLineRef = useRef<any>(null);
  const tradeTimerRef = useRef<any>(null);
  const [currentPrice, setCurrentPrice] = useState(priceService.getCurrentPrice());

  useEffect(() => {
    if (!chartContainerRef.current) return;

    const chart = createChart(chartContainerRef.current, {
      layout: {
        background: { type: ColorType.Solid, color: '#0d1117' },
        textColor: '#8b949e',
      },
      grid: {
        vertLines: { color: '#1e2329', style: 1 },
        horzLines: { color: '#1e2329', style: 1 },
      },
      crosshair: {
        mode: 0,
        vertLine: { color: '#2563eb', width: 1, labelBackgroundColor: '#2563eb' },
        horzLine: { color: '#2563eb', width: 1, labelBackgroundColor: '#2563eb' },
      },
      rightPriceScale: {
        borderColor: '#30363d',
        autoScale: true,
      },
      timeScale: {
        borderColor: '#30363d',
        timeVisible: true,
        secondsVisible: false,
      },
      width: chartContainerRef.current.clientWidth,
      height: chartContainerRef.current.clientHeight,
    });

    const series = chart.addSeries(CandlestickSeries, {
      upColor: '#26a69a',
      downColor: '#ef5350',
      borderVisible: false,
      wickUpColor: '#26a69a',
      wickDownColor: '#ef5350',
    });

    const history = priceService.getHistory().map(d => ({
      time: d.time as any,
      open: d.open,
      high: d.high,
      low: d.low,
      close: d.close,
    }));
    series.setData(history);

    const activeCandle = priceService.getCurrentCandle();
    series.update(activeCandle as any);

    seriesRef.current = series;
    chartRef.current = chart;

    const handleResize = () => {
      if (chartContainerRef.current && chartRef.current) {
        chartRef.current.applyOptions({ width: chartContainerRef.current.clientWidth });
      }
    };

    window.addEventListener('resize', handleResize);

    const unsubPrice = priceService.onPriceUpdate((price) => {
      if (!isTrading) setCurrentPrice(price);
      if (seriesRef.current && !isTrading) {
        const candle = priceService.getCurrentCandle();
        seriesRef.current.update(candle as any);
      }
    });

    const unsubCandle = priceService.onCandleUpdate((newCandle) => {
      if (seriesRef.current && !isTrading) {
        seriesRef.current.update(newCandle as any);
      }
    });

    return () => {
      window.removeEventListener('resize', handleResize);
      chart.remove();
      unsubPrice();
      unsubCandle();
    };
  }, [isTrading]);

  useEffect(() => {
    if (entryValue && seriesRef.current) {
      priceLineRef.current = seriesRef.current.createPriceLine({
        price: entryValue,
        color: '#fbbf24',
        lineWidth: 2,
        lineStyle: 2,
        axisLabelVisible: true,
        title: 'ENTRY',
      });
    } else if (!entryValue && priceLineRef.current && seriesRef.current) {
      seriesRef.current.removePriceLine(priceLineRef.current);
      priceLineRef.current = null;
    }
  }, [entryValue]);

  // Simulation logic for trade (Updated to 3 seconds)
  useEffect(() => {
    if (isTrading && direction && entryValue) {
      const tradeDuration = 3000; // 3 Seconds simulation
      const startTime = Date.now();
      
      tradeTimerRef.current = setInterval(() => {
        const elapsed = Date.now() - startTime;
        
        // Dynamic price manipulation for dramatic effect
        const progress = elapsed / tradeDuration;
        const volatility = 0.00015 * (1 - progress); 
        const drift = direction === 'UP' ? 0.0003 * progress : -0.0003 * progress;
        
        const fakePrice = entryValue + drift + (Math.random() - 0.5) * volatility;
        setCurrentPrice(fakePrice);

        if (seriesRef.current) {
          const activeCandle = priceService.getCurrentCandle();
          activeCandle.close = fakePrice;
          activeCandle.high = Math.max(activeCandle.high, fakePrice);
          activeCandle.low = Math.min(activeCandle.low, fakePrice);
          seriesRef.current.update(activeCandle as any);
        }

        if (elapsed >= tradeDuration) {
          clearInterval(tradeTimerRef.current);
          onFinish(true); // User always wins for marketing purposes
        }
      }, 30); 
      
      return () => clearInterval(tradeTimerRef.current);
    }
  }, [isTrading, direction, entryValue, onFinish]);

  return (
    <div className="w-full h-80 md:h-[500px] relative bg-[#0d1117] rounded-2xl overflow-hidden border border-[#30363d] shadow-2xl group">
      <div className="absolute top-4 left-4 z-20 flex flex-col gap-2 pointer-events-none">
        <div className="flex items-center gap-3 bg-[#161b22]/90 backdrop-blur-xl px-4 py-2 rounded-xl border border-[#30363d] shadow-lg">
          <div className="flex -space-x-2">
            <div className="w-6 h-6 rounded-full border-2 border-[#161b22] bg-blue-600 flex items-center justify-center text-[8px] font-bold">€</div>
            <div className="w-6 h-6 rounded-full border-2 border-[#161b22] bg-green-600 flex items-center justify-center text-[8px] font-bold">$</div>
          </div>
          <span className="text-sm font-black text-white tracking-wide">EUR / USD</span>
          <div className="h-4 w-[1px] bg-[#30363d]"></div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-[#26a69a] rounded-full animate-pulse"></div>
            <span className="text-[10px] text-[#26a69a] font-black tracking-widest uppercase">Live Market</span>
          </div>
        </div>
      </div>

      <div className="absolute right-0 top-1/2 -translate-y-1/2 z-30 pointer-events-none">
        <div className={`bg-blue-600 text-white text-[11px] font-black px-3 py-1.5 rounded-l-md shadow-xl border-y border-l border-blue-400/30 flex items-center gap-2 transition-transform ${isTrading ? 'scale-110 ring-2 ring-yellow-400' : ''}`}>
           {currentPrice.toFixed(5)}
           <i className={`fa-solid ${currentPrice > 1.0845 ? 'fa-caret-up' : 'fa-caret-down'}`}></i>
        </div>
      </div>

      <div ref={chartContainerRef} className="w-full h-full" />

      {isTrading && (
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-40 bg-blue-600/20 backdrop-blur-sm border border-blue-500/50 px-6 py-3 rounded-full animate-pulse">
          <span className="text-white font-black text-lg flex items-center gap-3">
            <i className="fa-solid fa-spinner fa-spin"></i>
            جاري معالجة الصفقة...
          </span>
        </div>
      )}

      <div className="absolute inset-0 flex items-center justify-center opacity-[0.02] pointer-events-none select-none">
        <h1 className="text-[10rem] font-black rotate-[-20deg] tracking-tighter uppercase">EXPERT</h1>
      </div>
    </div>
  );
};

export default TradingChart;
