'use client';

import { useEffect, useRef, useState } from 'react';

interface NativeBannerProps {
  id: string;
  src: string;
  className?: string;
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

export default function NativeBanner({ id, src, className }: NativeBannerProps) {
  const [visible, setVisible] = useState(false);
  const scriptRef = useRef<HTMLScriptElement | null>(null);

  useEffect(() => {
    // Не вантажимо рекламу на локальному сервері
    if (isLocalHost()) return;

    setVisible(true);

    const script = document.createElement('script');
    script.src = src;
    script.async = true;
    script.fetchPriority = 'high';
    script.setAttribute('data-cfasync', 'false');
    document.body.appendChild(script);
    scriptRef.current = script;

    return () => {
      script.remove();
      scriptRef.current = null;
    };
  }, [src]);

  if (!visible) return null;

  return (
    <div className={`native-ad ${className ?? ''}`}>
      <p className="native-ad__label">Advertisement</p>
      <div id={id} className="native-ad__slot" />
    </div>
  );
}