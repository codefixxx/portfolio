'use client';

import { useEffect, useRef, useState } from 'react';

interface AutoPlayVideoProps {
  webmSrc?: string;
  mp4Src?: string;
  poster?: string;
  alt: string;
  className?: string;
  eager?: boolean;
}

export function AutoPlayVideo({
  webmSrc,
  mp4Src,
  poster,
  alt,
  className,
  eager = false,
}: AutoPlayVideoProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [shouldLoad, setShouldLoad] = useState(eager);
  const hasLoadedRef = useRef(false);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;

    if (eager) {
      el.play().catch(() => {});
      return;
    }

    if (typeof IntersectionObserver === 'undefined') {
      setShouldLoad(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setShouldLoad(true);
            if (hasLoadedRef.current) {
              el.play().catch(() => {});
            }
          } else if (hasLoadedRef.current) {
            el.pause();
          }
        }
      },
      { rootMargin: '250px 0px', threshold: 0.01 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [eager]);

  useEffect(() => {
    const el = videoRef.current;
    if (!el || !shouldLoad || hasLoadedRef.current) return;

    hasLoadedRef.current = true;
    el.load();
    el.play().catch(() => {});
  }, [shouldLoad]);

  return (
    <video
      ref={videoRef}
      className={className}
      poster={poster}
      autoPlay={eager}
      muted
      loop
      playsInline
      preload={eager ? 'auto' : 'none'}
      aria-label={alt}
    >
      {shouldLoad && mp4Src && <source src={mp4Src} type="video/mp4" />}
      {shouldLoad && webmSrc && <source src={webmSrc} type="video/webm" />}
    </video>
  );
}
