'use client';

import { useEffect, useRef, useState } from 'react';

type AdType = 'leaderboard' | 'skyscraper';

interface AdBannerProps {
  type: AdType;
  className?: string;
}

const ads = {
  leaderboard: {
    desktop: { key: '0b55c78a708fbfd8efba799c9e37472a', width: 728, height: 90 },
    mobile: { key: 'cd6e20800234af21946c7a23f7c1a420', width: 320, height: 50 },
  },
  skyscraper: {
    desktop: { key: '09dd4de52af83a82275e8ce47c243833', width: 160, height: 600 },
    mobile: null,
  },
} as const;

declare global {
  interface Window {
    atOptions?: {
      key: string;
      format: string;
      height: number;
      width: number;
      params: Record<string, never>;
    };
    adQueue?: Promise<void>;
  }
}

const isLocalHost = () => {
  const h = window.location.hostname;
  return (
    h === 'localhost' ||
    h === '127.0.0.1' ||
    h.endsWith('.local') ||
    /^(192\.168\.|10\.|172\.(1[6-9]|2\d|3[01])\.)/.test(h)
  );
};

export default function AdBanner({ type, className }: AdBannerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);

  // Визначаємо мобільний вигляд після монтування, щоб уникнути розбіжності SSR
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 860px)');
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    container.replaceChildren();

    // На локальному сервері реклами не показуємо
    if (isLocalHost()) return;

    const config = ads[type];
    const ad = isMobile ? config.mobile ?? null : config.desktop;

    if (!ad) return;

    let cancelled = false;

    window.adQueue = window.adQueue ?? Promise.resolve();
    window.adQueue = window.adQueue.then(
      () =>
        new Promise<void>((resolve) => {
          if (cancelled || !container.isConnected) {
            resolve();
            return;
          }

          window.atOptions = {
            key: ad.key,
            format: 'iframe',
            height: ad.height,
            width: ad.width,
            params: {},
          };

          const script = document.createElement('script');
          script.src = `https://bauval.org/22/${ad.key}`;
          script.async = false;
          script.setAttribute('data-cfasync', 'false');
          script.onload = () => resolve();
          script.onerror = () => resolve();

          container.appendChild(script);
        })
    );

    return () => {
      cancelled = true;
      container.replaceChildren();
    };
  }, [type, isMobile]);

  const hidden = type === 'skyscraper' && isMobile;

  return (
    <div
      className={`site-ads site-ads--${type} ${className ?? ''}`}
      style={{ display: hidden ? 'none' : 'flex', justifyContent: 'center', margin: '1.5rem auto' }}
    >
      <div ref={containerRef} />
    </div>
  );
}