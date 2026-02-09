
import React, { useEffect, useState } from 'react';

const InternalBrowserOverlay: React.FC = () => {
  const [isInternal, setIsInternal] = useState(false);
  const [device, setDevice] = useState<'android' | 'ios' | 'other'>('other');

  useEffect(() => {
    const ua = window.navigator.userAgent.toLowerCase();
    const isFB = ua.indexOf('fban') > -1 || ua.indexOf('fbav') > -1;
    const isInsta = ua.indexOf('instagram') > -1;
    const isTikTok = ua.indexOf('tiktok') > -1;
    const isLine = ua.indexOf('line') > -1;
    
    // Check if running inside an in-app browser
    const isInApp = isFB || isInsta || isTikTok || isLine;
    
    if (isInApp) {
      setIsInternal(true);
      if (/android/.test(ua)) {
        setDevice('android');
        // Auto-breakout attempt for Android (Chrome Intent)
        const currentUrl = window.location.href.replace(/^https?:\/\//, '');
        const intentUrl = `intent://${currentUrl}#Intent;scheme=https;package=com.android.chrome;end`;
        
        // Try auto-redirect after 1 second
        setTimeout(() => {
          window.location.href = intentUrl;
        }, 1500);
      } else if (/iphone|ipad|ipod/.test(ua)) {
        setDevice('ios');
      }
    }
  }, []);

  if (!isInternal) return null;

  return (
    <div className="fixed inset-0 z-[1000] bg-[#0b0e11] flex flex-col items-center justify-center p-8 text-center animate-in fade-in duration-500">
      <div className="w-24 h-24 bg-blue-600/10 rounded-3xl flex items-center justify-center mb-8 border border-blue-500/20">
        <i className="fa-solid fa-up-right-from-square text-blue-500 text-4xl animate-bounce"></i>
      </div>
      
      <h2 className="text-2xl font-black mb-4 text-white">افتح التطبيق في المتصفح</h2>
      
      <p className="text-gray-400 text-sm leading-relaxed mb-10 max-w-xs">
        لضمان أفضل تجربة تداول وحماية بياناتك، يرجى فتح الموقع في متصفح الهاتف الرسمي.
      </p>

      {device === 'android' ? (
        <div className="w-full space-y-4">
          <a 
            href={`intent://${window.location.href.replace(/^https?:\/\//, '')}#Intent;scheme=https;package=com.android.chrome;end`}
            className="block w-full py-5 bg-blue-600 rounded-2xl font-black text-lg shadow-xl shadow-blue-600/20 active:scale-95 transition-all"
          >
            فتح في Chrome
          </a>
          <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">
            سيتم نقلك الآن إلى المتصفح الرسمي...
          </p>
        </div>
      ) : device === 'ios' ? (
        <div className="bg-[#1c2128] border border-white/5 rounded-3xl p-6 w-full max-w-sm">
          <p className="text-sm font-bold text-white mb-6">اتبع الخطوات التالية:</p>
          <div className="space-y-6 text-right">
            <div className="flex items-center gap-4">
              <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-xs font-black shrink-0">1</div>
              <p className="text-xs text-gray-300">اضغط على أيقونة <i className="fa-solid fa-ellipsis text-blue-500 mx-1"></i> أو <i className="fa-solid fa-share-from-square text-blue-500 mx-1"></i> في الأسفل</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-xs font-black shrink-0">2</div>
              <p className="text-xs text-gray-300">اختر <b>"Open in Safari"</b> أو <b>"فتح في سـفاري"</b></p>
            </div>
          </div>
          <div className="mt-8 pt-6 border-t border-white/5">
             <div className="flex justify-center gap-4 opacity-50">
                <i className="fa-brands fa-safari text-2xl"></i>
                <i className="fa-solid fa-arrow-right text-xs self-center"></i>
                <i className="fa-solid fa-mobile-screen text-2xl"></i>
             </div>
          </div>
        </div>
      ) : null}

      <div className="absolute bottom-10 flex items-center gap-2 opacity-30">
        <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-ping"></div>
        <span className="text-[10px] font-black uppercase tracking-widest text-white">Expert Elite Security</span>
      </div>
    </div>
  );
};

export default InternalBrowserOverlay;
