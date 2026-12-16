
'use client';

import { useEffect, useRef } from 'react';

type AdType = 'leaderboard' | 'mobile' | 'skyscraper';

interface AdBannerProps {
  type: AdType;
}

const ads = {
  leaderboard: {
    key: '0b55c78a708fbfd8efba799c9e37472a',
    width: 728,
    height: 90,
  },
  mobile: {
    key: 'cd6e20800234af21946c7a23f7c1a420',
    width: 320,
    height: 50,
  },
  skyscraper: {
    key: '09dd4de52af83a82275e8ce47c243833',
    width: 160,
    height: 600,
  },
};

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

export default function AdBanner({ type }: AdBannerProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const ad = ads[type];
    let cancelled = false;

    container.replaceChildren();

    const loadAd = async () => {
      window.adQueue = window.adQueue || Promise.resolve();

      window.adQueue = window.adQueue.then(async () => {
        if (cancelled || !container.isConnected) return;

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

        await new Promise<void>((resolve) => {
          script.onload = () => resolve();
          script.onerror = () => resolve();

          container.appendChild(script);
        });
      });
    };

    loadAd();

    return () => {
      cancelled = true;
      container.replaceChildren();
    };
  }, [type]);

  return (
    <div className="site-ads">
      <div ref={containerRef} />
    </div>
  );
}
