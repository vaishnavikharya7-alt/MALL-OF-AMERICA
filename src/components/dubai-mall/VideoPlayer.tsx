'use client';

import { useRef, useState } from 'react';
import { useInView } from 'framer-motion';

interface VideoPlayerProps {
  videoId: string;
  className?: string;
  autoplay?: boolean;
  muted?: boolean;
  loop?: boolean;
  showControls?: boolean;
  isBackground?: boolean;
}

export default function VideoPlayer({
  videoId,
  className = '',
  autoplay = true,
  muted = true,
  loop = true,
  showControls = false,
  isBackground = false,
}: VideoPlayerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: '200px' });
  const [isLoaded, setIsLoaded] = useState(false);

  const params = new URLSearchParams({
    autoplay: autoplay ? '1' : '0',
    muted: muted ? '1' : '0',
    loop: loop ? '1' : '0',
    controls: showControls ? '1' : '0',
    modestbranding: '1',
    rel: '0',
    playlist: loop ? videoId : '',
    playsinline: '1',
    enablejsapi: '1',
    origin: typeof window !== 'undefined' ? window.location.origin : '',
  });

  const embedUrl = `https://www.youtube.com/embed/${videoId}?${params.toString()}`;

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden ${isBackground ? 'absolute inset-0' : ''} ${className}`}
    >
      {isInView && (
        <>
          {!isLoaded && (
            <div className="absolute inset-0 bg-dubai-dark animate-pulse" />
          )}
          <iframe
            src={embedUrl}
            className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ${
              isLoaded ? 'opacity-100' : 'opacity-0'
            }`}
            allow="autoplay; encrypted-media; fullscreen"
            allowFullScreen
            title="YouTube video"
            onLoad={() => setIsLoaded(true)}
            style={{ border: 0 }}
          />
        </>
      )}
    </div>
  );
}
