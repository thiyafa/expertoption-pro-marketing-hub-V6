
import React, { useState, useLayoutEffect } from 'react';
import { TRADING_IMAGES } from '../assets/tradingImages';

interface PlayStorePageProps {
  onInstallRequest: () => Promise<boolean>;
  onComplete: () => void;
}

const PlayStorePage: React.FC<PlayStorePageProps> = ({ onInstallRequest, onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [isInstalling, setIsInstalling] = useState(false);
  const [statusText, setStatusText] = useState("انتظار...");

  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const tradingImages = [
    TRADING_IMAGES.img1,
    TRADING_IMAGES.img2,
    TRADING_IMAGES.img3
  ];

  const handleInstallClick = async () => {
    await onInstallRequest();
    setIsInstalling(true);
    
    let p = 0;
    const interval = setInterval(() => {
      // سرعة التحميل تحاكي الواقع
      const increment = p < 30 ? Math.random() * 5 : p < 80 ? Math.random() * 2 : Math.random() * 1;
      p += increment;
      
      if (p >= 100) {
        p = 100;
        setProgress(100);
        clearInterval(interval);
        setStatusText("اكتمل التثبيت...");
        setTimeout(onComplete, 1200);
      } else {
        setProgress(p);
        if (p > 90) setStatusText("جاري التثبيت...");
        else if (p > 5) setStatusText(`${Math.floor(p)}% من 14.50 م.ب`);
        else setStatusText("جاري التحقق...");
      }
    }, 150);
  };

  return (
    <div className="min-h-screen bg-white text-[#202124] rtl font-sans animate-in fade-in duration-500 overflow-x-hidden select-none">
      {/* Play Store Top Bar */}
      <div className="flex items-center justify-between p-4 sticky top-0 bg-white z-20">
        <div className="flex items-center gap-6">
          <i className="fa-solid fa-arrow-right text-[#5f6368] text-lg cursor-pointer"></i>
          <div className="flex items-center gap-3">
             <div className="w-9 h-9 bg-blue-600 rounded-lg flex items-center justify-center shadow-md">
                <i className="fa-solid fa-chart-line text-white text-sm"></i>
             </div>
             <div>
                <h1 className="text-sm font-medium text-[#202124] leading-tight">Expert Elite Pro</h1>
                <p className="text-[11px] text-[#5f6368]">Expert Global Solutions</p>
             </div>
          </div>
        </div>
        <div className="flex gap-5 text-[#5f6368]">
          <i className="fa-solid fa-magnifying-glass"></i>
          <i className="fa-solid fa-ellipsis-vertical"></i>
        </div>
      </div>

      <div className="px-6 pb-12 max-w-lg mx-auto">
        {/* App Info Section */}
        <div className="flex gap-5 mb-6 mt-2">
          <div className="w-18 h-18 md:w-24 md:h-24 bg-blue-600 rounded-[20%] flex items-center justify-center shadow-lg shrink-0">
             <i className="fa-solid fa-chart-line text-white text-4xl"></i>
          </div>
          <div className="flex flex-col justify-center">
            <h1 className="text-[22px] font-medium text-[#202124] leading-tight mb-1">Expert Elite Pro</h1>
            <p className="text-[#01875f] font-medium text-sm">التداول الذكي</p>
            <p className="text-[#5f6368] text-xs">يحتوي على إعلانات</p>
          </div>
        </div>

        {/* Play Store Stats Grid */}
        <div className="flex overflow-x-auto no-scrollbar gap-8 mb-6 py-2">
          <div className="flex flex-col items-center shrink-0">
            <div className="flex items-center gap-1 text-[#202124] font-medium text-sm">
              <span>4.9</span>
              <i className="fa-solid fa-star text-[10px]"></i>
            </div>
            <span className="text-[11px] text-[#5f6368]">2M مراجعة</span>
          </div>
          <div className="w-[1px] h-6 bg-gray-200 self-center"></div>
          <div className="flex flex-col items-center shrink-0">
            <i className="fa-solid fa-download text-xs mb-1 text-[#5f6368]"></i>
            <div className="text-[#202124] font-medium text-sm">50M+</div>
            <span className="text-[11px] text-[#5f6368]">عملية تنزيل</span>
          </div>
          <div className="w-[1px] h-6 bg-gray-200 self-center"></div>
          <div className="flex flex-col items-center shrink-0">
            <div className="px-1 py-0.5 border border-[#5f6368] rounded-[3px] text-[9px] font-bold leading-none mb-1">18+</div>
            <span className="text-[11px] text-[#5f6368]">مقّيم بأنه لـ 18+</span>
          </div>
        </div>

        {/* Real Play Store Install Button Area */}
        <div className="mb-8">
          {isInstalling ? (
            <div className="flex items-center gap-4">
               <div className="flex-1">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs font-medium text-[#5f6368]">{statusText}</span>
                  </div>
                  <div className="w-full bg-[#e8f0fe] rounded-full h-[3px] overflow-hidden">
                    <div 
                      className="bg-[#01875f] h-full transition-all duration-300 ease-out" 
                      style={{ width: `${progress}%` }}
                    ></div>
                  </div>
               </div>
               <button className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-[#5f6368]">
                  <i className="fa-solid fa-xmark text-xs"></i>
               </button>
            </div>
          ) : (
            <div className="flex gap-2">
               <button 
                 onClick={handleInstallClick}
                 className="flex-1 bg-[#01875f] text-white font-medium py-2 rounded-lg hover:bg-[#01704f] active:bg-[#045d44] transition-colors text-sm shadow-sm"
               >
                 تثبيت
               </button>
               <button className="px-4 py-2 border border-gray-300 rounded-lg text-[#01875f] font-medium text-sm">
                  مشاركة
               </button>
            </div>
          )}
          <div className="flex items-center justify-center gap-2 mt-4 text-[11px] text-[#5f6368] font-medium">
             <i className="fa-solid fa-shield-check text-[#01875f]"></i>
             تم التحقق منه بواسطة Play Protect
          </div>
        </div>

        {/* App Screenshots */}
        <div className="flex gap-3 overflow-x-auto no-scrollbar mb-8 -mx-1">
          {tradingImages.map((src, i) => (
            <div 
              key={i} 
              className="flex-shrink-0 w-44 rounded-xl overflow-hidden shadow-sm border border-gray-100 aspect-[9/16]"
            >
              <img 
                src={src} 
                className="w-full h-full object-cover"
                loading="lazy"
                alt={`Screenshot ${i+1}`}
              />
            </div>
          ))}
        </div>

        {/* Section: About */}
        <div className="mb-8 group cursor-pointer">
          <div className="flex justify-between items-center mb-2">
            <h2 className="text-base font-medium text-[#202124]">لمحة عن هذا التطبيق</h2>
            <i className="fa-solid fa-arrow-left text-[#5f6368] text-xs"></i>
          </div>
          <p className="text-[#5f6368] text-sm leading-relaxed line-clamp-3">
            منصة Expert Elite Pro توفر لك تجربة تداول فريدة من نوعها. استمتع بأدوات تحليلية متقدمة، وتنفيذ فوري للصفقات في بيئة آمنة تماماً. انضم لأكثر من 50 مليون مستخدم حول العالم.
          </p>
        </div>

        {/* Ratings Section */}
        <div className="mb-8">
           <div className="flex justify-between items-center mb-4">
             <h2 className="text-base font-medium text-[#202124]">التقييمات والمراجعات</h2>
             <i className="fa-solid fa-arrow-left text-[#5f6368] text-xs"></i>
           </div>
           
           <div className="flex gap-6 mb-6">
              <div className="flex flex-col">
                 <span className="text-5xl font-medium text-[#202124]">4.9</span>
                 <div className="flex text-[#01875f] text-[10px] gap-0.5 mt-1">
                    {[1,2,3,4,5].map(s => <i key={s} className="fa-solid fa-star"></i>)}
                 </div>
              </div>
              <div className="flex-1 space-y-1">
                 {[5,4,3,2,1].map((n) => (
                   <div key={n} className="flex items-center gap-3">
                      <span className="text-[10px] text-[#5f6368] w-2">{n}</span>
                      <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                         <div 
                           className="bg-[#01875f] h-full" 
                           style={{ width: `${n === 5 ? '92' : n === 4 ? '5' : '1'}%` }}
                         ></div>
                      </div>
                   </div>
                 ))}
              </div>
           </div>

           <div className="space-y-6">
              <div className="bg-white">
                 <div className="flex items-center gap-3 mb-2">
                    <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center text-white text-xs font-bold">M</div>
                    <span className="text-xs font-medium">Mohamed Amine</span>
                 </div>
                 <div className="flex items-center gap-3 mb-1">
                    <div className="flex text-[#01875f] text-[8px] gap-0.5">
                       {[1,2,3,4,5].map(s => <i key={s} className="fa-solid fa-star"></i>)}
                    </div>
                    <span className="text-[10px] text-[#5f6368]">14/06/2024</span>
                 </div>
                 <p className="text-sm text-[#5f6368] leading-relaxed">
                    تطبيق رائع جداً، واجهة سهلة وبسيطة وسرعة في تنفيذ الأوامر. أنصح به بشدة لكل من يريد البدء في التداول.
                 </p>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default PlayStorePage;
